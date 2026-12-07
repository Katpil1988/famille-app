/* Stockage et synchronisation.
   - Mode "cloud" : Supabase (connexion par code mail, famille partagée, temps réel).
   - Mode "démo" : si config.js n'est pas rempli, tout reste sur le téléphone. */
(function () {
  const CFG = window.APP_CONFIG || {};
  const LS = 'famille-cache-v2';
  const COLS = { event: 'events', task: 'tasks', friend: 'friends', rec: 'recs', feed: 'feeds' };
  const cloud = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase);
  const sb = cloud ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } }) : null;

  let me = null;          // { userId, member, role, family: {id,name,join_code} }
  let synced = new Map(); // id -> JSON déjà enregistré dans le cloud
  let timer = null, pending = null, onRemote = () => {}, onStatus = () => {}, channel = null;

  const empty = () => ({ settings: { budget: 20, rsvp: 15 }, events: [], tasks: [], friends: [], recs: [], feeds: [] });
  const cacheGet = () => { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } };
  const cacheSet = (S) => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };

  function flatten(S) {
    const m = new Map();
    for (const [kind, col] of Object.entries(COLS)) for (const x of S[col] || []) m.set(x.id, { kind, data: x });
    m.set('settings', { kind: 'settings', data: S.settings });
    return m;
  }

  async function loadAll(fid) {
    const S = empty(); let from = 0; const step = 1000;
    for (;;) {
      const { data, error } = await sb.from('items').select('id,kind,data').eq('family_id', fid).eq('deleted', false).range(from, from + step - 1);
      if (error) throw error;
      for (const r of data) { if (r.kind === 'settings') S.settings = Object.assign(S.settings, r.data); else S[COLS[r.kind]].push(r.data); }
      if (data.length < step) break; from += step;
    }
    synced = new Map([...flatten(S)].map(([id, v]) => [id, JSON.stringify(v.data)]));
    return S;
  }

  async function flush() {
    timer = null; const S = pending; if (!S || !me) return;
    const cur = flatten(S), now = new Date().toISOString(), rows = [];
    for (const [id, v] of cur) { const j = JSON.stringify(v.data); if (synced.get(id) !== j) rows.push({ id, family_id: me.family.id, kind: v.kind, data: v.data, deleted: false, updated_at: now, updated_by: me.userId }); }
    for (const [id] of synced) if (!cur.has(id)) rows.push({ id, family_id: me.family.id, kind: 'task', data: {}, deleted: true, updated_at: now, updated_by: me.userId });
    if (!rows.length) { onStatus('ok'); return; }
    onStatus('saving');
    for (let i = 0; i < rows.length; i += 500) {
      const part = rows.slice(i, i + 500);
      const { error } = await sb.from('items').upsert(part, { onConflict: 'family_id,id' });
      if (error) { onStatus('error'); timer = setTimeout(flush, 5000); return; }
      for (const r of part) { if (r.deleted) synced.delete(r.id); else synced.set(r.id, JSON.stringify(r.data)); }
    }
    onStatus('ok');
  }

  function listen(S0) {
    if (channel) sb.removeChannel(channel);
    channel = sb.channel('items-' + me.family.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'items', filter: 'family_id=eq.' + me.family.id }, (p) => {
        const r = p.new; if (!r || r.updated_by === me.userId) return;
        onRemote(r);
        if (r.deleted) synced.delete(r.id); else synced.set(r.id, JSON.stringify(r.data));
      }).subscribe();
  }

  window.Store = {
    cloud, empty, COLS,
    get me() { return me; },
    onRemote(cb) { onRemote = cb; },
    onStatus(cb) { onStatus = cb; },
    cached: cacheGet,

    async session() {
      if (!cloud) return null;
      const { data } = await sb.auth.getSession();
      return data.session;
    },
    async sendCode(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
      if (error) throw error;
    },
    async passLogin(email, password) {
      const r = await sb.auth.signInWithPassword({ email, password });
      if (!r.error) return;
      if (!/invalid login|invalid credentials/i.test(r.error.message)) throw r.error;
      const s = await sb.auth.signUp({ email, password });
      if (s.error) throw (/already|registered|exists/i.test(s.error.message) ? new Error('Mot de passe incorrect.') : s.error);
      if (!s.data.session) throw new Error('Compte créé : confirme ton adresse via le mail reçu, puis reconnecte-toi.');
    },
    async verifyCode(email, token) {
      const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' });
      if (error) throw error;
    },
    async membership() {
      const { data: u } = await sb.auth.getUser();
      if (!u.user) return null;
      const { data, error } = await sb.from('members').select('member,role,family:families(id,name,join_code)').eq('user_id', u.user.id).limit(1);
      if (error) throw error;
      if (!data.length) return { userId: u.user.id, email: u.user.email, none: true };
      me = { userId: u.user.id, email: u.user.email, member: data[0].member, role: data[0].role, family: data[0].family };
      return me;
    },
    async createFamily(name, member) {
      const { error } = await sb.rpc('create_family', { p_name: name, p_member: member });
      if (error) throw error;
      return this.membership();
    },
    async joinFamily(code, member) {
      const { error } = await sb.rpc('join_family', { p_code: code, p_member: member });
      if (error) throw error;
      return this.membership();
    },
    async load() {
      if (!cloud) return cacheGet();
      const S = await loadAll(me.family.id);
      cacheSet(S); listen(S);
      return S;
    },
    save(S) {
      cacheSet(S);
      if (!cloud || !me) return;
      pending = S; onStatus('saving');
      clearTimeout(timer); timer = setTimeout(flush, 800);
    },
    async flushNow() { if (timer) { clearTimeout(timer); await flush(); } },
    async signOut() { if (cloud) await sb.auth.signOut(); try { localStorage.removeItem(LS); } catch (e) {} location.reload(); },
    async token() { if (!cloud) return null; const { data } = await sb.auth.getSession(); return data.session && data.session.access_token; },

    async enablePush() {
      if (!cloud) throw new Error('Notifications disponibles une fois l’app en ligne.');
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) throw new Error('Sur iPhone : ajoute d’abord l’app à l’écran d’accueil (Partager > Sur l’écran d’accueil), puis ouvre-la depuis l’icône.');
      if (!CFG.vapidPublicKey) throw new Error('Clé de notification manquante dans config.js.');
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error('Notifications refusées dans les réglages du téléphone.');
      const reg = await navigator.serviceWorker.ready;
      const key = Uint8Array.from(atob(CFG.vapidPublicKey.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - CFG.vapidPublicKey.length % 4) % 4)), c => c.charCodeAt(0));
      const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }));
      const j = sub.toJSON();
      const { error } = await sb.from('push_subs').upsert({ endpoint: j.endpoint, user_id: me.userId, family_id: me.family.id, member: me.member, sub: j });
      if (error) throw error;
    }
  };
})();
