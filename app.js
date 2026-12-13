/* Organisation famille — application */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  moon: ic('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'), cal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  list: ic('<path d="M10 6h10M10 12h10M10 18h10M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>'), bars: ic('<path d="M5 20v-9M12 20V5M19 20v-6M3 20h18"/>'),
  book: ic('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>'),
  ball: ic('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6c3 2.6 3 10.2 0 12.8M18.4 5.6c-3 2.6-3 10.2 0 12.8"/>'),
  brief: ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>'),
  health: ic('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/>'),
  scis: ic('<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5 20 18M8.5 15.5 20 6"/>'),
  gift: ic('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/>'),
  home: ic('<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-5h4v5"/>'),
  pen: ic('<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>'),
  calc: ic('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>'),
  chat: ic('<path d="M4 5h16v11H9l-5 4z"/>'),
  flask: ic('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7 15h10"/>'),
  globe: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  bolt: ic('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  more: ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
  ppl: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5.5"/>'),
  gear: ic('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'), mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  chk: ic('<path d="M5 12l5 5 9-10"/>'), car: ic('<path d="M5 16V11l2-5h10l2 5v5M3 16h18v2H3zM7 11h10"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="16.5" cy="18.5" r="1.5"/>'), sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'), phone: ic('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>')
};
const PEOPLE = { Katia: { c: 'var(--katia)', i: 'K' }, Virg: { c: 'var(--virg)', i: 'V' }, Liam: { c: 'var(--liam)', i: 'L' }, Tim: { c: 'var(--tim)', i: 'T' }, Famille: { c: 'var(--fam)', i: 'F' } };
const ADULTS = ['Katia', 'Virg'], KIDS = ['Liam', 'Tim'], MEMBERS = ['Katia', 'Virg', 'Liam', 'Tim'];
const CATS = { boulot: { l: 'Boulot', d: 60 }, sportA: { l: 'Sport adulte', d: 90 }, sportE: { l: 'Sport enfant', d: 90 }, ecole: { l: 'École', d: 0 }, medical: { l: 'RDV médical', d: 45 }, coiffeur: { l: 'Coiffeur', d: 45 }, amis: { l: 'Invitation amis', d: 180 }, annivF: { l: 'Anniv famille', d: 180 }, annivC: { l: 'Anniv copain', d: 150 } };
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const pISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addD = (s, n) => { const d = pISO(s); d.setDate(d.getDate() + n); return iso(d); };
const diffD = (a, b) => Math.round((pISO(b) - pISO(a)) / 864e5);
let TODAY = iso(new Date());
const monOf = s => addD(s, -((pISO(s).getDay() + 6) % 7));
const toMin = t => t ? (+t.slice(0, 2)) * 60 + (+t.slice(3, 5)) : null;
const fromMin = m => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
const fmtT = t => t ? t.replace(':', 'h') : '';
const fmtD = s => pISO(s).toLocaleDateString('fr-BE', { weekday: 'short', day: 'numeric', month: 'short' });
const fmtDL = s => pISO(s).toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' });
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3);
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const byT = (a, b) => (a.date + (a.time || '00:00')) < (b.date + (b.time || '00:00')) ? -1 : 1;
const durOf = e => e.dur || CATS[e.cat].d || 60;

let S = null, ME = null, AUTH = { step: 'email', email: '', err: '' };

/* ---------- Tâches générées ---------- */
function genTasks(e) {
  const T = [], kid = KIDS.includes(e.who), s = toMin(e.time), end = s != null ? s + durOf(e) : null;
  const add = (label, due, o = {}) => T.push({ id: uid(), ev: e.id, label, due, who: o.who || null, done: false, kind: o.kind || 'task', sub: o.sub || '', t1: o.t1, t2: o.t2 });
  const traj = (la, lr) => { if (s == null || !kid) return; add(la + ' ' + e.who + ' ' + fmtT(fromMin(s - 20)), e.date, { kind: 'trajet', sub: 'aller', t1: s - 25, t2: s }); if (lr) add(lr + ' ' + e.who + ' ' + fmtT(fromMin(end)), e.date, { kind: 'trajet', sub: 'retour', t1: end, t2: end + 25 }); };
  const x = (e.raw || e.title).toLowerCase();
  switch (e.cat) {
    case 'annivC': add('Répondre à l’invitation', addD(e.date, -S.settings.rsvp)); add('Acheter le cadeau · budget ' + S.settings.budget + ' €', addD(e.date, -2)); traj('Déposer', 'Reprendre'); break;
    case 'sportE': add('Préparer le sac de sport de ' + e.who, addD(e.date, -1), { who: e.who === 'Liam' ? 'Liam' : null }); traj('Conduire', 'Reprendre'); break;
    case 'medical': add(kid ? 'Carte d’identité + carnet de santé de ' + e.who : 'Carte d’identité + vignette mutuelle', addD(e.date, -1), { who: kid ? null : e.who }); if (kid && s != null) add('Accompagner ' + e.who + ' ' + fmtT(e.time), e.date, { kind: 'trajet', sub: 'accomp', t1: s - 25, t2: end + 25 }); break;
    case 'ecole': { let n = 0; if (/pay|€|euro|argent/.test(x)) { add('Payer l’école', addD(e.date, -1)); n++; } if (/apport|fournir|prévoir|prevoir|amener|tenue|pique/.test(x)) { add('Préparer l’objet à fournir', addD(e.date, -1)); n++; } if (/sign|autoris/.test(x)) { add('Signer le document', addD(e.date, -2)); n++; } if (!n && !e.feed) add('Vérifier : paiement, objet, signature ?', addD(e.date, -1)); break; }
    case 'coiffeur': traj('Conduire', null); break;
    case 'annivF': add('Cadeau : ' + e.title, addD(e.date, -3)); break;
    case 'amis': add('Confirmer la présence', addD(e.date, -3)); add('Prévoir quelque chose à apporter', e.date); break;
  }
  T.forEach(t => { if (t.due < TODAY) t.due = TODAY; });
  return T;
}
function busy(who, t) {
  for (const e of S.events) { if ((e.who !== who && e.who !== 'Famille') || e.date !== t.due || !e.time) continue; const s = toMin(e.time), en = s + durOf(e); if (s < t.t2 && t.t1 < en) return e.title + ' ' + fmtT(e.time); }
  for (const o of S.tasks) { if (o.id === t.id || o.kind !== 'trajet' || o.who !== who || o.due !== t.due || o.done) continue; if (o.t1 < t.t2 && t.t1 < o.t2) return o.label; }
  return null;
}
function trWarn(t) { if (t.kind !== 'trajet' || t.done) return ''; if (!t.who) return 'Personne n’est assigné'; const b = busy(t.who, t); return b ? t.who + ' est déjà pris·e : ' + b : ''; }
const alerts = () => S.tasks.filter(t => t.kind === 'trajet' && !t.done && t.due >= TODAY && diffD(TODAY, t.due) <= 14 && trWarn(t)).sort((a, b) => a.due < b.due ? -1 : 1);

function updateEvent(e, f) {
  const nd = f.date || e.date, nt = f.time ?? e.time, delta = diffD(e.date, nd);
  Object.assign(e, f, { date: nd, time: nt });
  const s = toMin(nt), end = s != null ? s + durOf(e) : null;
  S.tasks.filter(t => t.ev === e.id).forEach(t => {
    t.due = t.kind === 'trajet' ? nd : addD(t.due, delta);
    if (t.kind === 'trajet' && s != null) {
      if (t.sub === 'aller') { t.t1 = s - 25; t.t2 = s; t.label = t.label.replace(/\d{2}h\d{2}/, fmtT(fromMin(s - 20))); }
      else if (t.sub === 'retour') { t.t1 = end; t.t2 = end + 25; t.label = t.label.replace(/\d{2}h\d{2}/, fmtT(fromMin(end))); }
      else { t.t1 = s - 25; t.t2 = end + 25; t.label = t.label.replace(/\d{2}h\d{2}/, fmtT(nt)); }
    }
  });
}
function removeEvent(id) { S.events = S.events.filter(e => e.id !== id); S.tasks = S.tasks.filter(t => t.ev !== id); }

/* ---------- Données d'exemple ---------- */
function seed() {
  S = Store.empty();
  const M = monOf(TODAY);
  const mk = (who, cat, title, off, time, place, dur) => { const e = { id: uid(), title, date: addD(M, off), time: time || '', place: place || '', who, cat, raw: title, dur: dur || CATS[cat].d }; S.events.push(e); S.tasks.push(...genTasks(e)); return e; };
  for (let w = 0; w < 6; w++) {
    const o = w * 7;
    mk('Katia', 'sportA', 'Basket', o, '20:30', 'Hall omnisports, Nivelles');
    mk('Liam', 'sportE', 'Basket entraînement', o + 1, '18:00', 'Hall omnisports, Nivelles');
    mk('Tim', 'sportE', 'Natation', o + 2, '14:00', 'Piscine de Nivelles');
    mk('Liam', 'sportE', 'Basket entraînement', o + 3, '18:00', 'Hall omnisports, Nivelles');
    mk('Virg', 'sportA', 'Padel', o + 3, '19:00', 'Padel Club Nivelles');
    mk('Tim', 'sportE', 'Judo', o + 4, '17:30', 'Dojo de Nivelles', 60);
    mk('Liam', 'sportE', 'Match de basket', o + 5, '10:30', 'Braine-l’Alleud');
  }
  mk('Katia', 'boulot', 'Réunion client', 1, '17:30', 'Louvain-la-Neuve', 90);
  mk('Virg', 'boulot', 'Déplacement Anvers', 3, '08:00', 'Anvers', 600);
  mk('Tim', 'ecole', 'Excursion au Musée des sciences — payer 8 € et signer l’autorisation', 4, '', 'École communale');
  const noah = mk('Tim', 'annivC', 'Anniv de Noah', 5, '14:00', 'Wavre');
  mk('Famille', 'amis', 'Souper chez Julie et Marc', 5, '19:30', 'Ittre');
  mk('Famille', 'annivF', 'Anniversaire de Mamie (80 ans)', 6, '12:00', 'Genappe');
  mk('Liam', 'ecole', 'Réunion de parents', 8, '19:00', 'Collège de Nivelles');
  const dt = mk('Tim', 'medical', 'Dentiste', 10, '16:15', 'Cabinet dentaire, Nivelles');
  mk('Katia', 'medical', 'Ophtalmo', 11, '09:00', 'Clinique de Braine-l’Alleud');
  mk('Liam', 'medical', 'Orthodontiste', 15, '16:30', 'Waterloo');
  const hugo = mk('Liam', 'annivC', 'Anniv de Hugo', 19, '15:00', 'Bowling de Nivelles');
  S.tasks.forEach((t, i) => { if (t.who) return; const w = Math.max(0, Math.floor(diffD(M, t.due) / 7));
    let p = t.kind === 'trajet' ? ((i + w) % 2 === 0 ? 'Virg' : 'Katia') : (i % 3 === 0 ? 'Virg' : 'Katia');
    if (t.kind === 'trajet' && busy(p, t)) { const o = p === 'Katia' ? 'Virg' : 'Katia'; if (!busy(o, t)) p = o; } t.who = p; });
  const ev = id => S.events.find(e => e.id === id);
  const trOf = (off, title, sub) => S.tasks.find(t => t.kind === 'trajet' && t.sub === sub && ev(t.ev).date === addD(M, off) && ev(t.ev).title === title);
  const a = trOf(1, 'Basket entraînement', 'aller'); if (a) a.who = 'Katia';
  const b = trOf(3, 'Basket entraînement', 'retour'); if (b) b.who = 'Virg';
  const c = trOf(3, 'Basket entraînement', 'aller'); if (c) c.who = 'Katia';
  const d = trOf(4, 'Judo', 'retour'); if (d) d.who = null;
  S.tasks.forEach(t => { if (t.due < TODAY) t.done = true; });
  S.friends = [
    { id: uid(), name: 'Noah', child: 'Tim', bday: noah.date.slice(5), approx: true, parents: 'Sophie et Karim', ideas: ['Lego Technic', 'BD Mortelle Adèle'], gifts: [{ y: 2025, g: 'Jeu Dobble' }] },
    { id: uid(), name: 'Lina', child: 'Tim', bday: '03-14', parents: 'Anne-Sophie', ideas: ['Kit de bracelets'], gifts: [] },
    { id: uid(), name: 'Hugo', child: 'Liam', bday: hugo.date.slice(5), approx: true, parents: 'Céline et Thomas', ideas: ['Ballon de basket Molten', 'Carte cadeau Fnac'], gifts: [{ y: 2025, g: 'Maillot des Spirou Charleroi' }] },
    { id: uid(), name: 'Mathis', child: 'Liam', bday: '02-08', parents: 'Valérie', ideas: [], gifts: [{ y: 2026, g: 'Jeu Switch' }] }];
  S.recs = defaultRecs();
  const r = S.recs.find(r => r.who === 'Tim' && r.key === 'dentiste'); if (r) r.last = dt.date;
}
function defaultRecs() {
  return [
    { id: uid(), label: 'Coiffeur', key: 'coiff', cat: 'coiffeur', who: 'Katia', weeks: 6, last: addD(TODAY, -38) },
    { id: uid(), label: 'Coiffeur', key: 'coiff', cat: 'coiffeur', who: 'Liam', weeks: 8, last: addD(TODAY, -60) },
    { id: uid(), label: 'Coiffeur', key: 'coiff', cat: 'coiffeur', who: 'Tim', weeks: 8, last: addD(TODAY, -34) },
    { id: uid(), label: 'Dentiste (contrôle)', key: 'dentiste', cat: 'medical', who: 'Liam', weeks: 26, last: addD(TODAY, -170) },
    { id: uid(), label: 'Dentiste (contrôle)', key: 'dentiste', cat: 'medical', who: 'Tim', weeks: 26, last: addD(TODAY, -100) },
    { id: uid(), label: 'Dentiste (contrôle)', key: 'dentiste', cat: 'medical', who: 'Katia', weeks: 26, last: addD(TODAY, -100) },
    { id: uid(), label: 'Pédiatre (bilan annuel)', key: 'pédiatre', cat: 'medical', who: 'Tim', weeks: 52, last: addD(TODAY, -350) }];
}

/* ---------- Analyse du texte libre ---------- */
const WD = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const TASKV = /^(préparer|preparer|acheter|payer|signer|appeler|téléphoner|telephoner|réserver|reserver|ranger|faire|rappeler|envoyer|apporter|prendre|commander|imprimer|remplir|récupérer|recuperer|nettoyer|laver|sortir|réviser|reviser|étudier|etudier|répondre|repondre|inscrire|vérifier|verifier|mettre|trouver|chercher|donner|rendre|organiser|demander|écrire|ecrire|lire|apprendre|vider|changer|réparer|reparer|emballer)\b/i;
const FAMW = /mamie|mamy|papy|papi|grand|maman|papa|tante|oncle|cousin|cousine|parrain|marraine|beau-|belle-|soeur|sœur|frère|frere|virg|katia/i;
function parse(txt) {
  let t = ' ' + txt.trim() + ' '; const r = { raw: txt.trim(), date: null, time: '', place: '', who: null, cat: null, weekly: false, friend: null };
  const cut = m => { t = t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length); };
  if (/chaque semaine|toutes les semaines|tous les (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s/i.test(t)) { r.weekly = true; t = t.replace(/chaque semaine|toutes les semaines/ig, ' '); }
  let m = t.match(/(?:\s(?:à|a|vers))?\s(\d{1,2})\s?[h:]\s?(\d{2})?(?=[\s,.])/i);
  if (m && +m[1] < 24 && (!m[2] || +m[2] < 60)) { r.time = pad(+m[1]) + ':' + pad(+(m[2] || 0)); t = t.replace(m[0], ' '); }
  const low = () => t.toLowerCase();
  if ((m = low().match(/\sdans\s(\d{1,2})\sjours?/))) { r.date = addD(TODAY, +m[1]); cut(m); }
  else if ((m = low().match(/\s(aujourd['’]hui|ce soir|ce midi|ce matin|cet après-midi)(?=\s)/))) { r.date = TODAY; cut(m); }
  else if ((m = low().match(/\s(après-demain|apres-demain|après demain)(?=\s)/))) { r.date = addD(TODAY, 2); cut(m); }
  else if ((m = low().match(/\sdemain(?:\s(?:soir|matin|midi))?(?=\s)/))) { r.date = addD(TODAY, 1); cut(m); }
  else if ((m = low().match(/\s(?:le\s)?(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?(?=\s)/))) { const y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : +TODAY.slice(0, 4); let d = y + '-' + pad(+m[2]) + '-' + pad(+m[1]); if (!m[3] && d < TODAY) d = (y + 1) + d.slice(4); r.date = d; cut(m); }
  else if ((m = low().match(new RegExp('\\s(?:le\\s)?(\\d{1,2})(?:er)?\\s(' + MO.join('|') + '|fevrier|aout|decembre)(?:\\s(\\d{4}))?(?=\\s)')))) { let mi = MO.indexOf(m[2]); if (mi < 0) mi = { fevrier: 1, aout: 7, decembre: 11 }[m[2]]; const y = m[3] ? +m[3] : +TODAY.slice(0, 4); let d = y + '-' + pad(mi + 1) + '-' + pad(+m[1]); if (!m[3] && d < TODAY) d = (y + 1) + d.slice(4); r.date = d; cut(m); }
  else if ((m = low().match(/\s(?:le\s|ce\s|tous les\s)?(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)s?(?:\sprochain)?(?=\s)/))) { const n = (WD.indexOf(m[1]) - pISO(TODAY).getDay() + 7) % 7; r.date = addD(TODAY, n); cut(m); }
  for (const p of MEMBERS) { const mm = t.match(new RegExp('(\\s(?:pour|avec|de)\\s)?\\s' + p + '(?=[\\s,.])', 'i')); if (mm && !r.who) { r.who = p; t = t.replace(mm[0], ' '); } }
  if (!r.who && /\s(toute la famille|en famille|famille|nous|on)\s/i.test(t)) r.who = 'Famille';
  const fm = r.raw.match(/anniv(?:ersaire)?\s+(?:de\s+|d['’]\s*)?([A-ZÀ-Ý][\wÀ-ÿ-]+)/);
  m = t.match(/\s(à|au|aux|chez|a)\s+((?:[A-ZÀ-Ý][\wÀ-ÿ'’-]*)(?:\s(?:[A-ZÀ-Ý][\wÀ-ÿ'’-]*|de|du|la|le|des|et))*)/);
  if (!m) m = t.match(/\s(à la|au|à l['’])\s*(piscine|hall|club|école|ecole|salle|bureau|stade|dojo|bowling|cinéma|cinema)(?=\s)/i);
  if (m && !(fm && m[2] === fm[1])) { r.place = (m[1].toLowerCase() === 'chez' ? 'chez ' : '') + m[2].replace(/\s(de|du|la|le|des|et)$/, ''); if (/^(piscine|hall|club|école|ecole|salle|bureau|stade|dojo|bowling|cinéma|cinema)$/i.test(m[2])) r.place = m[2][0].toUpperCase() + m[2].slice(1); t = t.replace(m[0], ' '); }
  const L = r.raw.toLowerCase();
  if (/anniv/.test(L)) { r.cat = FAMW.test(L) ? 'annivF' : 'annivC'; if (r.cat === 'annivC' && fm) r.friend = fm[1]; }
  else if (/dentiste|orthodont|médecin|medecin|docteur|pédiatre|pediatre|ophtalmo|kiné|kine\b|vaccin|logopède|logopede|dermato|hôpital|hopital|prise de sang|gynéco|gyneco|radio\b|psy/.test(L)) r.cat = 'medical';
  else if (/coiff/.test(L)) r.cat = 'coiffeur';
  else if (/école|ecole|classe|excursion|réunion de parents|reunion de parents|bulletin|institut|journée pédagogique|cantine|photo de classe|devoir|contrôle|controle|examen/.test(L)) r.cat = 'ecole';
  else if (/basket|foot|natation|piscine|judo|tennis|padel|danse|gym|entraînement|entrainement|match|running|jogging|vélo|velo|hockey|rugby|karaté|karate|escalade|stage|tournoi|sport/.test(L)) r.cat = (r.who && ADULTS.includes(r.who)) ? 'sportA' : 'sportE';
  else if (/souper|dîner|diner|apéro|apero|resto|barbecue|bbq|brunch|invit|chez\s|fête|fete|soirée|soiree|copains/.test(L)) r.cat = 'amis';
  else if (/réunion|reunion|client|bureau|boulot|travail|call|formation|séminaire|seminaire|visio|rdv pro|comptable/.test(L)) r.cat = 'boulot';
  if (!r.who) {
    if (r.cat === 'annivC') { const f = r.friend && S.friends.find(f => f.name.toLowerCase() === r.friend.toLowerCase()); r.who = f ? f.child : 'Tim'; }
    else if (r.cat === 'sportE' || r.cat === 'ecole') r.who = 'Tim';
    else if (r.cat === 'amis' || r.cat === 'annivF') r.who = 'Famille';
    else r.who = (ME && ADULTS.includes(ME.member)) ? ME.member : 'Katia';
  }
  if (!r.cat) r.cat = KIDS.includes(r.who) ? 'ecole' : 'boulot';
  if (r.cat === 'sportA' && KIDS.includes(r.who)) r.cat = 'sportE';
  if (r.cat === 'sportE' && ADULTS.includes(r.who)) r.cat = 'sportA';
  if (!r.date) r.date = TODAY;
  let ti = t.replace(/\s+/g, ' ').trim();
  for (let k = 0; k < 3; k++) ti = ti.replace(/^(le|la|ce|à|a|au|pour|avec|de|rdv|chez|vers|et)\s+/i, '').replace(/\s+(le|la|ce|à|a|au|pour|avec|de|chez|vers|et|prochain)$/i, '').trim();
  if (r.cat === 'annivC' && r.friend) ti = 'Anniv de ' + r.friend;
  if (!ti || /^rdv$/i.test(ti)) ti = CATS[r.cat].l;
  r.title = ti[0].toUpperCase() + ti.slice(1);
  const bare = r.raw.replace(new RegExp('^(' + MEMBERS.join('|') + ')\\s*[:,-]?\\s*', 'i'), '').replace(/^(tâche|tache|à faire|penser à|penser a)\s*:?\s*/i, '');
  if (TASKV.test(bare) || /^(tâche|tache|à faire|penser à)/i.test(r.raw)) {
    r.isTask = true; r.cat = r.cat || 'boulot';
    if (!new RegExp('\\b(' + MEMBERS.join('|') + ')\\b', 'i').test(r.raw)) r.who = (ME && MEMBERS.includes(ME.member)) ? ME.member : moi();
    if (r.who === 'Famille') r.who = null;
    let tt = ti.replace(/^(tâche|tache|à faire|penser à|penser a)\s*:?\s*/i, '');
    if (r.place) tt += (r.place.startsWith('chez') ? ' ' : ' à ') + r.place;
    r.title = tt ? tt[0].toUpperCase() + tt.slice(1) : 'Tâche';
  }
  return r;
}

/* ---------- Enregistrement ---------- */
let STATUS = '';
function save() { Store.save(S); }
Store.onStatus(s => { STATUS = s; setSync(); });
function setSync() { const el = $('#sync'); if (!el) return; el.textContent = !Store.cloud ? 'version démo' : STATUS === 'saving' ? 'Enregistrement…' : STATUS === 'error' ? 'Hors ligne, nouvel essai…' : 'Synchronisé'; }
Store.onRemote(r => {
  if (!S) return;
  if (r.kind === 'settings') { if (!r.deleted) S.settings = Object.assign(S.settings, r.data); }
  else {
    for (const col of Object.values(Store.COLS)) S[col] = S[col].filter(x => x.id !== r.id);
    if (!r.deleted && Store.COLS[r.kind]) S[Store.COLS[r.kind]].push(r.data);
  }
  if (!$('#modal').classList.contains('open')) render();
});

/* ---------- Rendu ---------- */
const isKid = () => ME && ME.role === 'enfant';
const VIEWS2 = { jour: 'Aujourd’hui', agenda: 'Agenda', enfants: 'Enfants', plus: 'Plus', liam: 'Liam', tim: 'Tim' };
const OLD = { demain: 'jour', semaine: 'agenda', taches: 'jour', charge: 'plus', copains: 'plus', famille: 'enfants' };
const view = () => { if (isKid()) return ME.member.toLowerCase(); let h = location.hash.slice(1); h = OLD[h] || h; return VIEWS2[h] ? h : 'jour'; };
function moi() { if (ME && ADULTS.includes(ME.member)) return ME.member; try { return localStorage.getItem('famille-moi') || 'Katia'; } catch (e) { return 'Katia'; } }
const autre = p => p === 'Katia' ? 'Virg' : 'Katia';
let EV = {}, DAY = null, FIL = 'all', CH = 'week', CF = 'all', OV = {}, RESET = false, SHOWALL = false;

const av = (p, sz = '') => `<span class="dot${sz}" style="--pc:${(PEOPLE[p] || PEOPLE.Famille).c}">${(PEOPLE[p] || PEOPLE.Famille).i}</span>`;
const whoBtn = t => { const p = t.who; return `<button class="whob${p ? '' : ' none'}" style="--pc:${p ? PEOPLE[p].c : 'var(--mute)'}" data-a="cycle" data-id="${esc(t.id)}" aria-label="${p ? 'Assigné à ' + p + ', toucher pour changer' : 'Personne, toucher pour assigner'}">${p ? PEOPLE[p].i : '?'}</button>`; };
const whenTxt = t => t.due < TODAY ? 'en retard' : t.due === TODAY ? 'aujourd’hui' : t.due === addD(TODAY, 1) ? 'demain' : fmtD(t.due);
function taskRow(t, opt = {}) {
  const e = EV[t.ev], w = trWarn(t);
  return `<div class="task${t.done ? ' done' : ''}"><button class="chk" data-a="toggle" data-id="${esc(t.id)}" aria-label="${t.done ? 'Marquer à faire' : 'Marquer comme fait'}">${t.done ? I.chk : ''}</button><div class="tx"><b>${esc(t.label)}</b><small>${opt.noWhen ? '' : esc(whenTxt(t))}${e && !opt.noEv ? (opt.noWhen ? '' : ' · ') + esc(e.title) : ''}</small>${w ? `<small class="wtx">${esc(w)}</small>` : ''}</div>${opt.noWho ? '' : whoBtn(t)}</div>`;
}
function fixRow(t) {
  const me = moi(), w = trWarn(t), e = EV[t.ev];
  const lab = !t.who ? 'Je m’en charge' : (t.who === me ? 'Passer à ' + autre(me) : 'Je m’en charge');
  const to = !t.who ? me : (t.who === me ? autre(me) : me);
  return `<div class="fix"><div class="tx"><b>${esc(t.label)}</b><small>${esc(whenTxt(t))}${e ? ' · ' + esc(e.title) : ''}</small><small class="wtx">${esc(w)}</small></div><button class="sbtn pri" data-a="assignTo" data-id="${esc(t.id)}" data-p="${to}">${lab}</button></div>`;
}
function tlRow(e) {
  const tr = S.tasks.filter(t => t.ev === e.id && t.kind === 'trajet');
  const drv = tr.map(t => `<span class="${trWarn(t) ? 'wtx' : ''}">${t.sub === 'retour' ? 'retour' : t.sub === 'accomp' ? 'accompagne' : 'aller'} : ${t.who ? esc(t.who) : 'personne'}</span>`).join(' · ');
  return `<button class="tl" data-a="openEv" data-id="${esc(e.id)}" style="--pc:${(PEOPLE[e.who] || PEOPLE.Famille).c}"><span class="tlt">${e.time ? fmtT(e.time) : 'Journée'}</span><span class="tci">${catI(e.cat)}</span><span class="tlb"><b>${esc(e.title)}</b><small>${esc(e.who)}${e.place ? ' · ' + esc(e.place) : ''}</small>${drv ? `<small class="drv">${drv}</small>` : ''}</span></button>`;
}

function vJour() {
  const me = moi(), tm = addD(TODAY, 1), h0 = new Date().getHours();
  let h = '';
  const al = alerts().filter(t => diffD(TODAY, t.due) <= 7), da = devAlerts();
  if (al.length || da.length) h += `<section class="card alert slim">${al.length ? `<button class="arow" data-a="allFix"><span class="ico st">${J.car}</span><span class="tx"><b>${al.length} trajet${al.length > 1 ? 's' : ''} à caler</b><small>${esc(al[0].label)} · ${esc(whenTxt(al[0]))}</small></span><span class="chev">›</span></button>` : ''}${da.map(t => `<button class="arow" data-a="devDetail" data-id="${esc(t.id)}"><span class="ico st">${J.book}</span><span class="tx"><b>Contrôle de ${esc(t.subj.toLowerCase())} demain</b><small>${esc(t.who)} n’a encore rien coché</small></span><span class="chev">›</span></button>`).join('')}</section>`;
  const mine = S.tasks.filter(t => live(t) && !t.done && t.kind === 'task' && t.due <= TODAY && t.who === me);
  const free = S.tasks.filter(t => live(t) && !t.done && t.kind === 'task' && t.due <= TODAY && !t.who);
  const soon = S.tasks.filter(t => live(t) && !t.done && t.kind === 'task' && t.due > TODAY && diffD(TODAY, t.due) <= 7 && t.who === me).sort((a, b) => a.due < b.due ? -1 : 1);
  const more = Math.max(0, mine.length - 3) + soon.length;
  h += `<section class="card"><h3>${hi(J.user)}Pour toi ${h0 < 15 ? 'aujourd’hui' : 'ce soir'}</h3>${mine.length ? mine.slice(0, SHOWALL ? 99 : 3).map(t => taskRow(t, { noWho: true })).join('') : '<p class="empty">Rien pour toi. Profite.</p>'}
    ${SHOWALL && soon.length ? `<div class="lbl">Plus tard cette semaine</div>${soon.map(t => taskRow(t, { noWho: true })).join('')}` : ''}
    ${more ? `<button class="linkbtn" data-a="showAll">${SHOWALL ? 'Voir moins' : 'Voir la suite (' + more + ')'}</button>` : ''}
    ${free.length ? `<div class="lbl">Personne ne s’en occupe</div>${free.slice(0, 2).map(t => `<div class="task"><div class="tx"><b>${esc(t.label)}</b><small>${EV[t.ev] ? esc(EV[t.ev].title) : ''}</small></div><button class="sbtn" data-a="assignTo" data-id="${esc(t.id)}" data-p="${me}">Je prends</button></div>`).join('')}` : ''}</section>`;
  const d0 = h0 < 15 ? TODAY : tm, evs = S.events.filter(e => e.date === d0).sort(byT);
  h += `<section class="card"><h3>${hi(J.sun)}${h0 < 15 ? 'Aujourd’hui' : 'Demain'}</h3>${evs.length ? evs.map(tlRow).join('') : '<p class="empty">Rien de prévu.</p>'}</section>`;
  h += whoCard(h0 < 15 ? TODAY : tm, h0 < 15 ? 'aujourd’hui' : 'demain');
  if (!S.events.length) h += '<p class="note">Touche le bouton + pour ajouter ton premier événement, ou ajoute les calendriers SportEasy et Smartschool dans les réglages.</p>';
  return h;
}
function whoCard(d, lab) {
  const its = S.tasks.filter(t => live(t) && !t.done && !isDev(t) && !isMeta(t) && t.due === d);
  const rows = MEMBERS.map(m => [m, its.filter(t => t.who === m)]).filter(([, l]) => l.length), none = its.filter(t => !t.who);
  if (!rows.length && !none.length) return '';
  const HE = { Katia: '💖', Virg: '💙', Liam: '💚', Tim: '🧡' };
  const em = t => t.kind === 'trajet' ? '🚗' : /sac/i.test(t.label) ? '🎒' : /pay|€/i.test(t.label) ? '💶' : /sign/i.test(t.label) ? '✍️' : /cadeau|anniv/i.test(t.label) ? '🎁' : /r[ée]pond|invit/i.test(t.label) ? '💌' : /apport|achet|courses/i.test(t.label) ? '🛒' : '✅';
  const txt = `Hello la team ! 👋😄\nVoici le programme ${lab === 'demain' ? 'de demain' : 'd’aujourd’hui'} (${fmtD(d)}) 📅\n\n` + rows.map(([m, l]) => `${HE[m] || '⭐'} *${m}*\n${l.map(t => `   ${em(t)} ${t.label}`).join('\n')}`).join('\n\n') + (none.length ? `\n\n🆘 *Encore à caler* :\n${none.map(t => `   ${em(t)} ${t.label}`).join('\n')}\nQui s’en charge ? 🙋 Merci d’avance ! 🙏` : '\n\nTout est calé ✅') + `\n\nOn gère ! 💪✨`;
  return `<section class="card"><h3>${hi(J.ppl)}Qui fait quoi ${lab}</h3>${rows.map(([m, l]) => `<div class="wrow">${av(m)}<span class="tx"><b>${m}</b><small>${l.map(t => esc(t.label)).join(' · ')}</small></span></div>`).join('')}${none.length ? `<div class="wrow">${'<span class="dot" style="--pc:var(--alert)">?</span>'}<span class="tx"><b class="wtx">Personne</b><small>${none.map(t => esc(t.label)).join(' · ')}</small></span></div>` : ''}
  <div class="row"><a class="sbtn pri wa" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${I.chat}Prévenir la famille sur WhatsApp</a></div></section>`;
}
function vAgenda() {
  if (!DAY) DAY = TODAY;
  let strip = '<div class="strip" id="strip">';
  for (let i = -1; i < 28; i++) { const d = addD(TODAY, i), n = S.events.filter(e => e.date === d && (FIL === 'all' || e.who === FIL || e.who === 'Famille')).length, bad = S.tasks.some(t => t.due === d && t.kind === 'trajet' && trWarn(t));
    strip += `<button class="dc${d === DAY ? ' on' : ''}${d === TODAY ? ' today' : ''}" data-a="day" data-p="${d}"><small>${esc(pISO(d).toLocaleDateString('fr-BE', { weekday: 'short' }).replace('.', ''))}</small><b>${pISO(d).getDate()}</b><i class="${bad ? 'bad' : n ? 'has' : ''}"></i></button>`; }
  strip += '</div>';
  const people = `<div class="chips">${['all', ...MEMBERS].map(p => `<button class="chip${FIL === p ? ' on' : ''}" data-a="fil" data-p="${p}">${p === 'all' ? 'Tous' : av(p, ' sm') + p}</button>`).join('')}</div>`;
  const evs = S.events.filter(e => e.date === DAY && (FIL === 'all' || e.who === FIL || e.who === 'Famille')).sort(byT);
  return strip + people + `<section class="card"><h3 class="cap">${esc(fmtDL(DAY))}</h3>${evs.length ? evs.map(tlRow).join('') : '<p class="empty">Rien de prévu ce jour-là.</p>'}</section>`;
}
function vPlus() {
  let h = '';
  const rs = dueRecs();
  if (rs.length) h += `<section class="card"><h3>${hi(J.health)}À prendre rendez-vous</h3>${rs.map(r => { const n = diffD(TODAY, r.next); return `<div class="task">${av(r.who)}<div class="tx"><b>${esc(r.label)} · ${esc(r.who)}</b><small class="${n < 0 ? 'wtx' : ''}">${n < 0 ? 'En retard de ' + (-n) + ' jours' : 'Vers le ' + esc(fmtD(r.next))}</small></div><button class="sbtn pri" data-a="planRec" data-id="${esc(r.id)}">Planifier</button><button class="sbtn" data-a="doneRec" data-id="${esc(r.id)}" aria-label="Déjà fait">Fait</button></div>`; }).join('')}</section>`;
  const fs = S.friends.filter(f => CF === 'all' || f.child === CF).map(f => ({ ...f, nb: nextB(f.bday) })).sort((x, y) => x.nb < y.nb ? -1 : 1);
  h += `<section class="card"><div class="row2"><h3>${hi(J.gift)}Copains et anniversaires</h3><button class="sbtn" data-a="newFr">Ajouter</button></div><div class="chips">${['all', 'Liam', 'Tim'].map(p => `<button class="chip${CF === p ? ' on' : ''}" data-a="cf" data-p="${p}">${p === 'all' ? 'Tous' : 'Copains de ' + p}</button>`).join('')}</div>
    ${fs.map(f => { const n = diffD(TODAY, f.nb); return `<button class="frow" data-a="openFr" data-id="${esc(f.id)}">${av(f.child)}<span class="tx"><b>${esc(f.name)}</b><small>${esc(pISO(f.nb).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long' }))}${f.ideas.length ? ' · ' + f.ideas.length + ' idée' + (f.ideas.length > 1 ? 's' : '') + ' cadeau' : ''}</small></span><span class="when${n <= 14 ? ' soon' : ''}">${n === 0 ? 'aujourd’hui' : 'dans ' + n + ' j'}</span></button>`; }).join('') || '<p class="empty">Aucun copain enregistré.</p>'}</section>`;
  h += `<section class="card"><h3>${hi(J.gear)}Réglages</h3><p class="small">Calendriers SportEasy et Smartschool, rappel du soir, inviter la famille.</p><div class="row"><button class="sbtn" data-a="settings">Ouvrir les réglages</button></div></section>`;
  return h;
}


const live = t => !t.ev || !EV[t.ev] || EV[t.ev].date >= TODAY;
const hi = i => `<span class="hico st">${i}</span>`;
const CATI = { boulot: 'brief', sportA: 'ball', sportE: 'ball', ecole: 'book', medical: 'health', coiffeur: 'scis', amis: 'home', annivF: 'gift', annivC: 'gift' };
const catI = c => J[CATI[c] || 'cal'] || J.cal;
const SUBI = { Maths: 'calc', Français: 'sfr', Néerlandais: 'snl', Anglais: 'chat', Allemand: 'chat', Latin: 'chat', Sciences: 'flask', 'Histoire/Géo': 'globe', Religion: 'srel', 'Éduc. physique': 'ball' };
const subN = s => s === 'Histoire' || s === 'Géo' ? 'Histoire/Géo' : s;
const subI = s => J[SUBI[subN(s)] || 'pen'];

/* ---------- Icônes « stickers » en couleur ---------- */
const stk = (c, g) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="${c}"/>${g}</svg>`;
const W = 'fill="#fff"', SW = w => `fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const J = {
  sfr: stk('#EF476F', '<text x="20" y="27" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="19" fill="#fff">Aa</text>'),
  snl: stk('#FF8C1A', '<rect x="9" y="11" width="22" height="6" rx="1.5" fill="#C8102E"/><rect x="9" y="17" width="22" height="6" fill="#fff"/><rect x="9" y="23" width="22" height="6" rx="1.5" fill="#1E4FA8"/><text x="20" y="36.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="6.5" fill="#fff">NL</text>'),
  srel: stk('#9B5DE5', '<path d="M20 30s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" fill="#fff"/><path d="M20 8v5M17.5 10.5h5" stroke="#FFE066" stroke-width="2" stroke-linecap="round"/>'),
  ball: stk('#FF7A2F', '<circle cx="20" cy="20" r="11" fill="#FFD0A8" stroke="#8A3A00" stroke-width="1.8"/><path d="M9 20h22M20 9v22M12.5 12.5c4 3.5 4 11.5 0 15M27.5 12.5c-4 3.5-4 11.5 0 15" fill="none" stroke="#8A3A00" stroke-width="1.8"/>'),
  book: stk('#4C7BF4', '<path d="M9 13c4.5-1.5 8-1 11 1.5V30c-3-2.4-6.5-3-11-1.5z" fill="#fff"/><path d="M31 13c-4.5-1.5-8-1-11 1.5V30c3-2.4 6.5-3 11-1.5z" fill="#DCE6FF"/>'),
  health: stk('#FF5A6E', '<path d="M20 31s-11-6.4-11-13.6A5.6 5.6 0 0 1 20 14a5.6 5.6 0 0 1 11 3.4C31 24.6 20 31 20 31z" fill="#fff"/><path d="M18.5 16.5h3v3.5H25v3h-3.5v3.5h-3V23H15v-3h3.5z" fill="#FF5A6E"/>'),
  scis: stk('#9B6BFF', `<circle cx="14" cy="27" r="4" ${SW(3)}/><circle cx="26" cy="27" r="4" ${SW(3)}/><path d="M16.5 23.5 27 9M23.5 23.5 13 9" ${SW(3)}/>`),
  gift: stk('#FF5FA2', '<rect x="11" y="19" width="18" height="12" rx="2" fill="#fff"/><rect x="9.5" y="14.5" width="21" height="5.5" rx="1.8" fill="#FFE3F0"/><rect x="18.5" y="14.5" width="3" height="16.5" fill="#FFC83D"/><path d="M20 14.5c-3-5.5-8.5-4.5-6.5-1.2S20 14.5 20 14.5zm0 0c3-5.5 8.5-4.5 6.5-1.2S20 14.5 20 14.5z" fill="#FFC83D"/>'),
  home: stk('#22C3A6', `<path d="M9 20.5 20 11l11 9.5" ${SW(3)}/><rect x="13" y="19" width="14" height="12" rx="2.5" fill="#fff"/><path d="M20 29s-4-2.3-4-5a2.2 2.2 0 0 1 4-1.2 2.2 2.2 0 0 1 4 1.2c0 2.7-4 5-4 5z" fill="#FF6B57"/>`),
  brief: stk('#5B6CFF', `<rect x="9.5" y="15" width="21" height="14.5" rx="3" fill="#fff"/><path d="M16 15v-2.2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V15" ${SW(2.5)}/><rect x="9.5" y="20.5" width="21" height="2.4" fill="#DDE1FF"/>`),
  calc: stk('#2BC48A', '<rect x="12" y="8.5" width="16" height="23" rx="3.5" fill="#fff"/><rect x="15" y="11.5" width="10" height="4.5" rx="1.2" fill="#2BC48A"/>' + [[16, 21], [20, 21], [24, 21], [16, 26], [20, 26], [24, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#2BC48A"/>`).join('')),
  chat: stk('#FFB020', '<path d="M10.5 11.5h19a3.5 3.5 0 0 1 3.5 3.5v8.5a3.5 3.5 0 0 1-3.5 3.5H18.5l-6 4.5V27h-2a3.5 3.5 0 0 1-3.5-3.5V15a3.5 3.5 0 0 1 3.5-3.5z" fill="#fff"/><circle cx="15" cy="19.3" r="1.9" fill="#FFB020"/><circle cx="20" cy="19.3" r="1.9" fill="#FFB020"/><circle cx="25" cy="19.3" r="1.9" fill="#FFB020"/>'),
  flask: stk('#2EC5F0', '<path d="M16.5 9h7M18 9.5v7.5l-7.3 11.2A2 2 0 0 0 12.4 31h15.2a2 2 0 0 0 1.7-2.8L22 17V9.5z" fill="#fff"/><path d="M14.3 24h11.4l2.6 4.4a1 1 0 0 1-.9 1.6H12.6a1 1 0 0 1-.9-1.6z" fill="#B061FF"/><circle cx="19" cy="20.5" r="1.4" fill="#B061FF"/><circle cx="22" cy="18" r="1" fill="#B061FF"/>'),
  globe: stk('#3A86FF', '<circle cx="20" cy="20" r="11" fill="#fff"/><path d="M13.5 14.5c3-1.5 5.5.5 4.5 3s-3.2 2-2.2 5-3.3 2.4-4.3-.8.3-6 2-7.2zM24.5 21.5c2.2-1 4.3.2 4 2.4s-2.4 4-4.3 3-2-4.4.3-5.4zM22 11.5c2 .2 3.5 1.2 3 2.6s-2.6.8-3.6-.4z" fill="#2BC48A"/>'),
  clock: stk('#F4A72B', `<circle cx="20" cy="20" r="11" fill="#fff"/><path d="M20 13.5V20l4.5 3" fill="none" stroke="#F4A72B" stroke-width="2.8" stroke-linecap="round"/><circle cx="20" cy="20" r="1.6" fill="#F4A72B"/>`),
  pen: stk('#6C5CE7', '<path d="M11.5 28.5 13.6 22 25.8 9.8l4.4 4.4L18 26.4z" fill="#FFC83D"/><path d="M11.5 28.5 13.6 22l4.4 4.4z" fill="#FFE7C2"/><path d="M11.5 28.5l.8-2.5 1.7 1.7z" fill="#3D2F00"/><path d="M25.8 9.8l4.4 4.4 1.6-1.6a2 2 0 0 0 0-2.8l-1.6-1.6a2 2 0 0 0-2.8 0z" fill="#FF7AA8"/>'),
  list: stk('#00B8A9', '<rect x="17" y="11.5" width="13" height="3.2" rx="1.6" fill="#fff"/><rect x="17" y="18.4" width="13" height="3.2" rx="1.6" fill="#fff"/><rect x="17" y="25.3" width="9" height="3.2" rx="1.6" fill="#fff"/>' + [12.5, 19.4, 26.3].map(y => `<path d="M9.5 ${y + .6}l1.8 1.8 3.4-3.6" fill="none" stroke="#FFE66D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')),
  sun: stk('#FFB703', `<circle cx="20" cy="20" r="6" fill="#fff"/><path d="M20 8.5v3M20 28.5v3M8.5 20h3M28.5 20h3M11.9 11.9l2.1 2.1M26 26l2.1 2.1M11.9 28.1 14 26M26 14l2.1-2.1" ${SW(2.6)}/>`),
  user: stk('#FF6B6B', '<circle cx="20" cy="15.5" r="5.2" fill="#fff"/><path d="M10.5 31a9.5 9.5 0 0 1 19 0z" fill="#fff"/>'),
  ppl: stk('#7B61FF', '<circle cx="15.5" cy="15.5" r="4.4" fill="#fff"/><circle cx="26" cy="17" r="3.6" fill="#D9D1FF"/><path d="M7.5 30a8 8 0 0 1 16 0z" fill="#fff"/><path d="M21.5 30a6.5 6.5 0 0 1 11.5-4.2V30z" fill="#D9D1FF"/>'),
  cal: stk('#EF476F', '<rect x="9.5" y="11.5" width="21" height="19" rx="3.5" fill="#fff"/><path d="M9.5 15a3.5 3.5 0 0 1 3.5-3.5h14a3.5 3.5 0 0 1 3.5 3.5v3h-21z" fill="#FFD6E0"/><rect x="14" y="8.5" width="2.6" height="5.5" rx="1.3" fill="#fff"/><rect x="23.4" y="8.5" width="2.6" height="5.5" rx="1.3" fill="#fff"/><circle cx="15.5" cy="23" r="1.8" fill="#EF476F"/><circle cx="20" cy="23" r="1.8" fill="#EF476F"/><circle cx="24.5" cy="23" r="1.8" fill="#FFB703"/>'),
  gear: stk('#8D99AE', `<circle cx="20" cy="20" r="7.5" fill="#fff"/><path d="M20 8.5v4M20 27.5v4M8.5 20h4M27.5 20h4M11.9 11.9l2.8 2.8M25.3 25.3l2.8 2.8M11.9 28.1l2.8-2.8M25.3 14.7l2.8-2.8" ${SW(3.4)}/><circle cx="20" cy="20" r="3" fill="#8D99AE"/>`),
  car: stk('#FF6B35', '<path d="M10 24v-4.5l2.8-6.2a2 2 0 0 1 1.8-1.3h10.8a2 2 0 0 1 1.8 1.3l2.8 6.2V24z" fill="#fff"/><rect x="8.5" y="22" width="23" height="6.5" rx="2.5" fill="#fff"/><path d="M14 19.5l1.6-4h8.8l1.6 4z" fill="#FFD3C2"/><circle cx="14" cy="28.5" r="2.6" fill="#3D2F2A"/><circle cx="26" cy="28.5" r="2.6" fill="#3D2F2A"/>'),
  flame: stk('#FF5F1F', '<path d="M20.5 8.5c1.2 5.2 7.5 7.4 7.5 13.8a8 8 0 0 1-16 0c0-3.4 2-5.6 3.3-6.7.1 3.3 2 4.6 3.3 4.6-1.2-4.4 1-8.6 1.9-11.7z" fill="#FFD23F"/><path d="M20 31a4 4 0 0 1-4-4c0-2.4 2.2-3.6 2.8-5.6 1.6 1.8 5.2 2.8 5.2 5.6a4 4 0 0 1-4 4z" fill="#FFF3B0"/>'),
  star: stk('#F59E0B', '<path d="M20 9.5l3.2 6.6 7.2 1-5.2 5.1 1.2 7.2L20 26l-6.4 3.4 1.2-7.2-5.2-5.1 7.2-1z" fill="#fff"/>'),
  trophy: stk('#6C5CE7', '<path d="M14 10.5h12v6.5a6 6 0 0 1-12 0z" fill="#FFC83D"/><path d="M14 12.5h-3.5a4 4 0 0 0 4.3 5M26 12.5h3.5a4 4 0 0 1-4.3 5" fill="none" stroke="#FFC83D" stroke-width="2.2"/><rect x="18.5" y="22.5" width="3" height="4" fill="#FFC83D"/><rect x="14.5" y="26.5" width="11" height="3.5" rx="1.5" fill="#FFE07A"/>'),
  medal: stk('#2BC48A', '<path d="M14 9h4.5l3 7h-4.5zM26 9h-4.5l-3 7h4.5z" fill="#fff" opacity=".85"/><circle cx="20" cy="23" r="7.5" fill="#FFC83D"/><path d="M20 18.8l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff"/>'),
  coin: stk('#F5B700', '<circle cx="20" cy="20" r="11" fill="#FFE27A" stroke="#B57F00" stroke-width="2"/><path d="M23.5 15.5a5 5 0 1 0 0 9M14.5 18.5h7M14.5 21.5h7" fill="none" stroke="#B57F00" stroke-width="2.2" stroke-linecap="round"/>'),
  target: stk('#FF5F6D', '<circle cx="20" cy="20" r="11" fill="#fff"/><circle cx="20" cy="20" r="7" fill="#FF5F6D"/><circle cx="20" cy="20" r="3.3" fill="#fff"/><path d="M20 20l9-9M26 9.5l3.5 1.2L30.5 14" fill="none" stroke="#3D2F2A" stroke-width="2" stroke-linecap="round"/>'),
  grade: stk('#2BC48A', '<rect x="11" y="9" width="18" height="22" rx="3" fill="#fff"/><path d="M15 15h10M15 19h6" stroke="#BFEBD9" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="25" r="4.5" fill="#FFC83D"/><path d="M22.3 25l1.2 1.2 2.3-2.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>'),
  bolt2: stk('#FFB703', '<path d="M22 8 12 22h7l-2 10 11-15h-7z" fill="#fff"/>'),
  camera: stk('#00B8A9', '<path d="M9 16a3 3 0 0 1 3-3h3l2-3h6l2 3h3a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#fff"/><circle cx="20" cy="21.5" r="5" fill="#00B8A9"/><circle cx="20" cy="21.5" r="2.4" fill="#BFF3EE"/><circle cx="27.5" cy="16.5" r="1.2" fill="#FF6B6B"/>'),
  bookr: stk('#FF5FA2', '<path d="M9 12c4-1.5 7.5-1 11 1.5V30c-3.5-2.5-7-3-11-1.5z" fill="#fff"/><path d="M31 12c-4-1.5-7.5-1-11 1.5V30c3.5-2.5 7-3 11-1.5z" fill="#FFE3F0"/><path d="M12 17h5M12 21h5M23 17h5M23 21h5" stroke="#FF9AC6" stroke-width="1.8" stroke-linecap="round"/><path d="M26 6l1 2.4 2.5.3-1.9 1.7.5 2.5L26 11.6 23.9 13l.5-2.5-1.9-1.7 2.5-.3z" fill="#FFC83D"/>'),
  laundry: stk('#3A86FF', '<path d="M11 15h18l-2 15a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z" fill="#fff"/><path d="M11 15h18" stroke="#BFD6FF" stroke-width="3" stroke-linecap="round"/><path d="M15 19v9M20 19v9M25 19v9" stroke="#BFD6FF" stroke-width="1.8"/><path d="M15 15c0-3 2-6 5-6s5 2 5 4" fill="none" stroke="#FFC83D" stroke-width="3" stroke-linecap="round"/>'),
  bag: stk('#FF6B6B', '<rect x="11" y="13" width="18" height="19" rx="5" fill="#fff"/><path d="M16 13v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#fff" stroke-width="2.6"/><rect x="14.5" y="22" width="11" height="6" rx="2" fill="#FFD3D3"/><path d="M14.5 18h11" stroke="#FFD3D3" stroke-width="2" stroke-linecap="round"/>'),
  chest: stk('#8B5CF6', '<path d="M9 18a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v1H9z" fill="#C08A3E"/><rect x="9" y="19" width="22" height="11" rx="2" fill="#A86F2A"/><rect x="9" y="18" width="22" height="3" fill="#FFC83D"/><rect x="18" y="17" width="4" height="7" rx="1" fill="#FFE27A"/><circle cx="20" cy="22" r="1" fill="#6B4410"/>'),
  sword: stk('#EF476F', '<path d="M27.5 9.5l3 3-12 12-3-3z" fill="#E6ECF5"/><path d="M27.5 9.5l3 3 1-4z" fill="#fff"/><path d="M13.5 20.5l6 6M12 26l2 2" stroke="#FFC83D" stroke-width="3" stroke-linecap="round"/><circle cx="11" cy="29" r="2" fill="#FFC83D"/>'),
  rocket: stk('#3A86FF', '<path d="M20 8c5 3 7 9 5.5 15h-11C13 17 15 11 20 8z" fill="#fff"/><circle cx="20" cy="16" r="2.6" fill="#3A86FF"/><path d="M14.5 21l-4 4.5 4.5.5zM25.5 21l4 4.5-4.5.5z" fill="#FF5FA2"/><path d="M17.5 24h5l-1 5h-3z" fill="#FFB703"/>')
};
/* ---------- Devoirs ---------- */
const SUBJ = [['Maths', /\bmath/i], ['Français', /fran[çc]ais|dict[ée]e|r[ée]daction|conjugaison|grammaire|orthographe/i], ['Néerlandais', /n[ée]erlandais|\bndl\b|flamand/i], ['Anglais', /anglais/i], ['Allemand', /allemand/i], ['Sciences', /scien|\bbio|physique|chimie/i], ['Histoire/Géo', /histoire|g[ée]o(graphie)?\b/i], ['Latin', /latin/i], ['Religion', /religion|morale|philo/i], ['Éduc. physique', /\bgym|[ée]duc\S* phys|piscine/i]];
const isDev = t => t.kind === 'devoir';
const devUrg = (a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : (b.test ? 1 : 0) - (a.test ? 1 : 0);
const devOpen = p => S.tasks.filter(t => isDev(t) && t.who === p && !t.done).sort(devUrg);
const nextStep = t => (t.steps || []).findIndex(x => !x.done);
const devDue = t => { const n = diffD(TODAY, t.due); return n < 0 ? 'en retard' : n === 0 ? 'pour aujourd’hui' : n === 1 ? 'pour demain' : 'pour ' + fmtD(t.due); };
const capF = x => x ? x[0].toUpperCase() + x.slice(1) : x;
function parseDev(txt) {
  const r = parse(txt), sb = SUBJ.find(([, re]) => re.test(txt));
  const test = /contr[ôo]le|interro|\btest\b|[ée]valuation|examen|\bbilan/i.test(txt);
  const learn = /[ée]tudier|apprendre|le[çc]on|th[ée]orie|r[ée]vis|par c[œo]eur/i.test(txt);
  let due = r.date || addD(TODAY, 1);
  if (due === TODAY && !/aujourd|ce soir|ce matin/i.test(txt)) due = addD(TODAY, 1);
  let what = txt.replace(/\b(liam|tim)\b\s*[:,-]?/gi, ' ')
    .replace(/\b(pour\s+)?(le\s+|ce\s+)?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|apr[èe]s-demain|aujourd['’]hui|ce soir)(\s+\d{1,2}(\/\d{1,2})?)?(\s+prochain)?/gi, ' ')
    .replace(/\b(pour\s+)?le\s+\d{1,2}(\/\d{1,2})?(\s+(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre))?/gi, ' ')
    .replace(/^\s*(un\s+|le\s+)?devoirs?\s*(de|d['’]|en)?\s*/i, ' ').replace(/\s+(pour|à rendre)\s*$/i, '').replace(/\s{2,}/g, ' ').trim();
  const subj = sb ? sb[0] : 'Devoir';
  if (!what) what = subj;
  const type = test || learn ? 'learn' : 'ex';
  const steps = test || learn ? ['Lire la leçon', 'La redire sans regarder'] : [capF(what)];
  return { subj, what: capF(what), due, test: false, type, steps };
}

const LVL = ['Débutant', 'Motivé', 'Régulier', 'Solide', 'Costaud', 'Boss', 'Machine', 'Légende'];
function progOf(p) {
  const ds = S.tasks.filter(t => isDev(t) && t.who === p), days = {}; let n = 0;
  ds.forEach(t => (t.steps || []).forEach(x => { if (x.done && x.at) { days[x.at] = (days[x.at] || 0) + 1; n++; } }));
  S.tasks.filter(t => isTheo(t) && t.who === p).forEach(t => { days[t.due] = (days[t.due] || 0) + 1; });
  const fin = ds.filter(t => t.done).length, prep = ds.filter(t => t.test && t.done && t.doneAt && t.doneAt < t.due).length;
  const cg = cagOf(p), xp = cg.pts, zs = cg.r.seuil / 5, lvl = Math.floor(xp / zs) + 1, zi = Math.min(4, Math.floor(cg.into / zs));
  const off = dd => isOff(p, dd); let streak = 0, d = days[TODAY] || off(TODAY) ? TODAY : addD(TODAY, -1); while (days[d] || off(d)) { if (days[d]) streak++; d = addD(d, -1); }
  const mon = monOf(TODAY), week = [0, 1, 2, 3, 4, 5, 6].map(i => { const dd = addD(mon, i); return { d: dd, n: days[dd] || 0 }; });
  const wk = ds.filter(t => t.due >= mon && t.due <= addD(mon, 6)), wkDone = wk.filter(t => t.done).length;
  let best = 0, run = 0; Object.keys(days).sort().forEach((k, i, a) => { run = i && addD(a[i - 1], 1) === k ? run + 1 : 1; best = Math.max(best, run); });
  const badges = [
    { i: 'star', t: 'Premier pas', d: 'Une première étape cochée', ok: n >= 1 },
    { i: 'flame', t: 'En feu', d: '3 jours d’affilée', ok: best >= 3 },
    { i: 'book', t: 'Prêt pour le contrôle', d: 'Un contrôle préparé en entier avant le jour J', ok: prep >= 1 },
    { i: 'rocket', t: 'Fusée', d: '10 étapes cochées', ok: n >= 10 },
    { i: 'coin', t: 'Première récompense', d: 'Atteindre ' + cagRules(p).seuil + ' points', ok: xp >= cagRules(p).seuil },
    { i: 'grade', t: 'Pro de la théorie', d: '5 jours de théorie revue', ok: S.tasks.filter(t => isTheo(t) && t.who === p).length >= 5 },
    { i: 'star', t: 'Bulletin en hausse', d: 'Un contrôle à 70 % ou plus', ok: S.tasks.some(t => isNote(t) && t.who === p && t.score / t.max >= .7) },
    { i: 'medal', t: 'Semaine parfaite', d: 'Tous les devoirs de la semaine faits', ok: wk.length >= 2 && wkDone === wk.length },
    { i: 'trophy', t: 'Inarrêtable', d: '7 jours d’affilée', ok: best >= 7 }
  ];
  return { xp, lvl, zi, zs, pts: cg.into, seuil: cg.r.seuil, euros: cg.r.euros, name: ZONES[zi].n, streak, week, wkDone, wkTot: wk.length, n, badges, got: badges.filter(b => b.ok).length };
}

/* ---------- Cagnotte (points) ---------- */
const isNote = t => t.kind === 'note';
/* Contrôle : ≥ 70 % → règle « g80 » (nom gardé pour les anciens réglages), ≥ 60 % → « g60 » */
const notePts = (t, r) => { const pc = t.score / t.max * 100; return pc >= 70 ? r.g80 : pc >= 60 ? r.g60 : 0; };
const eur = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',').replace(',00', '') + ' €';
const CAGDEF = { ex: 3, learn: 6, test: 15, theo: 10, start: 2, g60: 5, g80: 7, seuil: 500, euros: 10 };
const isTheo = t => t.kind === 'theo';
const isMalus = t => t.kind === 'malus';
const isMeta = t => ['malus', 'jphoto', 'habit', 'theo', 'note', 'start', 'farde'].includes(t.kind);
const TYPL = { ex: 'Devoir fini', learn: 'Leçon étudiée', test: 'Leçon étudiée' };
const devType = t => t.type || (t.test ? 'test' : /le[çc]on|th[ée]orie|[ée]tudier|apprendre/i.test((t.steps || []).map(x => x.t).join(' ') + ' ' + (t.what || '')) ? 'learn' : 'ex');
function cagRules(p) { S.settings.cag = S.settings.cag || {}; const r = Object.assign({}, CAGDEF, S.settings.cag[p] || {}); ['ex', 'learn', 'test', 'theo', 'start', 'g60', 'g80', 'seuil', 'euros'].forEach(k => { if (!(r[k] >= 0)) r[k] = CAGDEF[k]; }); if (!(r.seuil > 0)) r.seuil = CAGDEF.seuil; return r; }
const ptsFor = (t, r) => t.pts > 0 ? t.pts : r[devType(t)];
function cagOf(p) {
  const r = cagRules(p), gains = S.tasks.filter(t => isDev(t) && t.who === p && t.done && !t.z).map(t => ({ d: t.doneAt || t.due, w: `${TYPL[devType(t)]} · ${t.subj}`, a: ptsFor(t, r), i: devType(t) === 'test' ? 'book' : devType(t) === 'learn' ? 'grade' : 'pen' })).sort((a, b) => a.d < b.d ? 1 : -1);
  S.tasks.filter(t => isTheo(t) && t.who === p && !t.z).forEach(t => gains.push({ d: t.due, w: 'Relecture maths faite', a: r.theo, i: 'grade' }));
  S.tasks.filter(t => isNote(t) && t.who === p && !t.z).forEach(t => { const a = notePts(t, r); if (a) gains.push({ d: t.due, w: `Contrôle ${t.subj} ${t.score}/${t.max}`, a, i: 'star' }); });
  S.tasks.filter(t => t.kind === 'start' && t.who === p && !t.z).forEach(t => gains.push({ d: t.due, w: 'Je me suis lancé', a: r.start, i: 'rocket' }));  S.tasks.filter(t => isMalus(t) && t.who === p && !t.z).forEach(t => gains.push({ d: t.due, w: 'Retiré' + (t.why ? ' · ' + t.why : ''), a: -Math.abs(+t.a || 0), i: 'target' }));
  gains.sort((a, b) => a.d < b.d ? 1 : -1);
  const pts = Math.max(0, gains.reduce((x, g) => x + g.a, 0)), won = Math.floor(pts / r.seuil), paidRaw = (S.settings.paid || {})[p] || 0, paid = Math.min(won, paidRaw);
  const into = won >= paidRaw ? pts % r.seuil : Math.max(0, pts - paidRaw * r.seuil);
  return { r, gains, pts, into, won: Math.max(won, paidRaw), paid: paidRaw, toGive: Math.max(0, won - paidRaw) * r.euros, goal: (S.settings.goal || {})[p] || null };
}
function cagCard(p) {
  const c = cagOf(p), r = c.r, pc = Math.round(c.into / r.seuil * 100);
  const gp = c.goal && c.goal.a ? Math.round(c.goal.a / r.euros * r.seuil) : 0;
  return `<section class="card cag"><div class="row2"><h3>${hi(J.coin)}Mon trésor</h3><button class="sbtn sm" data-a="cagHow" data-p="${p}">Comment gagner ?</button></div>
  ${c.toGive ? `<div class="won">${J.coin}<b>${eur(c.toGive)} gagnés !</b><small>Montre ça à Papa ou Maman 😉</small></div>` : ''}
  ${c.goal && c.goal.a ? `<div class="goal">${J.target}<div><b>${esc(c.goal.t)} · ${eur(c.goal.a)}</b><div class="xpbar gbar"><i style="width:${Math.min(100, Math.round(c.pts / gp * 100))}%"></i></div><small>${c.pts} points sur ${gp} · encore ${Math.max(0, gp - c.pts)}</small></div></div>` : ''}
  <button class="linkbtn" data-a="goalSet" data-p="${p}">${c.goal && c.goal.a ? 'Changer mon objectif' : '+ Choisir un objectif (ce que tu veux t’offrir)'}</button>
  ${c.gains.length ? `<div class="lbl">Derniers points</div>${c.gains.slice(0, 4).map(g => `<div class="gain">${J[g.i]}<span>${esc(g.w)}<small>${esc(fmtD(g.d))}</small></span><b>+${g.a} pts</b></div>`).join('')}` : `<p class="empty">Termine un devoir pour gagner tes premiers points !</p>`}</section>`;
}
function cagHow(p) {
  const r = cagRules(p);
  openModal(`<h2>Comment gagner des points</h2><div class="how">
  <div class="gain">${J.rocket}<span>Appuyer sur « Je commence » à l’heure des devoirs</span><b>+${r.start} pts</b></div>
  <div class="gain">${J.pen}<span>Un devoir fini</span><b>+${r.ex} pts</b></div>
  <div class="gain">${J.grade}<span>Faire ta relecture maths (une fois par jour)</span><b>+${r.theo} pts</b></div>
  <div class="gain">${J.chat}<span>Une leçon, étudiée petit à petit les jours avant (révisions)</span><b>+${r.learn} pts</b></div>
  <div class="gain">${J.star}<span>Contrôle réussi à 60 % ou plus</span><b>+${r.g60} pts</b></div>
  <div class="gain">${J.trophy}<span>Contrôle réussi à 70 % ou plus</span><b>+${r.g80} pts</b></div>
  <div class="gain">${J.coin}<span>Quand tu arrives à ${r.seuil} points</span><b>${eur(r.euros)}</b></div></div>
  <p class="small">Les points d’un devoir arrivent quand toutes ses étapes sont cochées. Les résultats de contrôle sont ajoutés par Papa ou Maman. Papa ou Maman peuvent aussi retirer des points, avec la raison.</p><div class="row"><button class="sbtn" data-a="close">OK</button></div>`);
}
function goalModal(p) {
  const g = (S.settings.goal || {})[p] || {};
  openModal(`<h2>Ton objectif</h2><p class="small">Ce que tu veux t’offrir avec tes points.</p><form class="f" data-f="goal" data-p="${p}"><label>Quoi ?<input name="t" value="${esc(g.t || '')}" placeholder="ex. Écouteurs sans fil" required></label><label>Combien ? (€)<input name="a" type="number" inputmode="decimal" min="1" step="1" value="${g.a || ''}" required></label><div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
}
function cagParent(k) {
  const c = cagOf(k), ph = lastPhoto(k);
  return `${ph ? `<button class="phthumb${ph.due === TODAY ? '' : ' old'}" data-a="phView" data-id="${esc(ph.id)}"><img src="${ph.img}" alt="Journal de classe"><span><b>${ph.due === TODAY ? 'Photo du journal · aujourd’hui ✓' : 'Pas de photo aujourd’hui'}</b><small>${ph.due === TODAY ? 'Touche pour agrandir' : 'Dernière : ' + esc(fmtD(ph.due))}</small></span></button>` : '<p class="small wtx">Pas encore de photo du journal.</p>'}${S.tasks.some(t => isTheo(t) && t.who === k && t.due === TODAY && !t.z) ? '<p class="small okx">✓ Relecture maths faite aujourd’hui</p>' : '<p class="small wtx">Relecture maths pas encore faite</p>'}` + `<div class="row2 sub"><span class="lbl">${J.coin}Points</span><b class="cagmini">${c.into} / ${c.r.seuil}${c.toGive ? ' · ' + eur(c.toGive) + ' à donner' : ''}</b></div>
  <div class="row0 wrapr"><button class="sbtn sm" data-a="noteAdd" data-p="${k}">${J.star}Résultat de contrôle</button>${c.toGive ? `<button class="sbtn sm pri" data-a="cagPaid" data-p="${k}">J’ai donné ${eur(c.toGive)}</button>` : ''}${palOf(k).filter(x => x.ok && !x.given).map(x => `<button class="sbtn sm pri" data-a="palGiven" data-p="${k}" data-k="${x.key}">${x.e} ${esc(x.t)} · donné ✓</button>`).join('')}<button class="sbtn sm" data-a="motSet" data-p="${k}">💌 Mot du jour</button><button class="sbtn sm" data-a="hwTime" data-p="${k}">⏰ Devoirs : ${esc(hwLabel(k))}</button><button class="sbtn sm" data-a="palSet" data-p="${k}">🎁 Récompenses</button><button class="sbtn sm" data-a="malus" data-p="${k}">− Retirer des points</button><button class="sbtn sm" data-a="zeroAsk" data-p="${k}">↺ Remettre à 0</button><button class="sbtn sm" data-a="cagRules" data-p="${k}">Règles</button></div>`;
}
function rulesModal(k) {
  const r = cagRules(k), f = (n, l, st) => `<label>${l}<input name="${n}" type="number" inputmode="numeric" min="0" step="${st || 1}" value="${r[n]}"></label>`;
  openModal(`<h2>Règles des points · ${esc(k)}</h2><form class="f" data-f="rules" data-p="${k}">${f('ex', 'Devoir fini')}${f('theo', 'Relecture maths faite')}${f('start', 'Bonus « Je commence »')}${f('learn', 'Leçon (total des révisions)')}<div class="row0">${f('g60', 'Contrôle ≥ 60 %')}${f('g80', 'Contrôle ≥ 70 %')}</div><div class="row0">${f('seuil', 'Points nécessaires')}${f('euros', 'Montant (€)', 0.5)}</div><div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
}
function noteModal(k) {
  const r = cagRules(k);
  openModal(`<h2>${J.star.replace('<svg ', '<svg class="h2i" ')}Résultat de contrôle · ${esc(k)}</h2><p class="small">≥ 60 % : +${r.g60} points · ≥ 70 % : +${r.g80} points</p><form class="f" data-f="note" data-p="${k}"><label>Matière<select name="subj">${SUBJ.map(([n]) => `<option>${n}</option>`).join('')}<option>Autre</option></select></label><div class="row0"><label>Note<input name="score" type="number" inputmode="decimal" min="0" step="0.5" required></label><label>Sur<input name="max" type="number" inputmode="decimal" min="1" step="1" value="20" required></label></div><label>Date<input name="d" type="date" value="${TODAY}"></label><div class="row"><button class="sbtn pri">Ajouter</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
}
function theoCard(p) {
  const r = cagRules(p), done = S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z);
  return `<section class="card theo${done ? ' ok' : ''}">${J.grade}<span class="ttx"><b>Théorie du jour</b><small>${done ? 'Revue aujourd’hui. Bien joué !' : 'Relis ce que tu as vu en classe aujourd’hui'}</small></span>${done ? '<span class="qok">✓</span>' : `<button class="claim" data-a="theoDone" data-p="${p}">+${r.theo}</button>`}</section>`;
}

/* ---------- Monde, quêtes (façon jeu vidéo) ---------- */
const ZONES = [{ n: 'La Forêt', c: '#2BC48A', bg: '#DFF7EC' }, { n: 'Le Désert', c: '#F4A72B', bg: '#FFF1D6' }, { n: 'Le Volcan', c: '#FF5F1F', bg: '#FFE3D6' }, { n: 'Le Glacier', c: '#2EC5F0', bg: '#DDF6FD' }, { n: 'Le Château', c: '#8B5CF6', bg: '#EEE6FF' }];
const stepsOn = (p, d) => { const out = []; S.tasks.filter(t => isDev(t) && t.who === p).forEach(t => (t.steps || []).forEach(x => { if (x.done && x.at === d) out.push(x); })); return out; };
function questsOf(p) {
  const r = cagRules(p), cl = ((S.settings.claims || {})[p]) || {}, mon = monOf(TODAY), sun = addD(mon, 6);
  const st = stepsOn(p, TODAY), finT = S.tasks.filter(t => isDev(t) && t.who === p && t.done && t.doneAt === TODAY).length;
  let days = 0; for (let i = 0; i < 7; i++) if (stepsOn(p, addD(mon, i)).length) days++;
  const finW = S.tasks.filter(t => isDev(t) && t.who === p && t.done && t.doneAt >= mon && t.doneAt <= sun);
  const boss = finW.filter(t => devType(t) === 'test' && t.doneAt < t.due).length;
  const Q = [
    { k: 'd:' + TODAY + ':warm', per: 'jour', i: 'flame', t: 'Échauffement', d: 'Coche une étape aujourd’hui', v: Math.min(st.length, 1), of: 1, pts: 2 },
    { k: 'd:' + TODAY + ':early', per: 'jour', i: 'sun', t: 'Lève-tôt', d: 'Coche une étape avant 18h', v: st.some(x => x.h != null && x.h < 18) ? 1 : 0, of: 1, pts: 3 },
    { k: 'd:' + TODAY + ':combo', per: 'jour', i: 'bolt2', t: 'Combo x2', d: 'Termine 2 devoirs aujourd’hui', v: Math.min(finT, 2), of: 2, pts: 5 },
    { k: 'w:' + mon + ':days', per: 'semaine', i: 'medal', t: 'Série de 4', d: 'Travaille 4 jours cette semaine', v: Math.min(days, 4), of: 4, pts: 15 },
    { k: 'w:' + mon + ':six', per: 'semaine', i: 'rocket', t: 'Machine à devoirs', d: 'Termine 6 devoirs cette semaine', v: Math.min(finW.length, 6), of: 6, pts: 10 }
  ];
  Q.forEach(q => { q.done = q.v >= q.of; q.got = !!cl[q.k]; });
  return r.quests === 0 ? [] : Q;
}
function questCard(p) {
  const Q = questsOf(p); if (!Q.length) return '';
  const ready = Q.filter(q => q.done && !q.got).length;
  const row = q => `<div class="quest${q.got ? ' got' : q.done ? ' ready' : ''}">${J[q.i] || J.star}<span class="qtx"><b>${esc(q.t)}</b><small>${esc(q.d)}</small>${q.of > 1 && !q.got ? `<span class="qbar"><i style="width:${Math.round(q.v / q.of * 100)}%"></i></span>` : ''}</span>${q.got ? '<span class="qok">✓</span>' : q.done ? `<button class="claim" data-a="claim" data-p="${p}" data-k="${q.k}">+${q.pts}</button>` : `<span class="qpts">${q.of > 1 ? q.v + '/' + q.of + ' · ' : ''}+${q.pts}</span>`}</div>`;
  return `<section class="card qcard" style="--pc:${PEOPLE[p].c}"><div class="row2"><h3>${hi(J.sword)}Quêtes</h3>${ready ? `<span class="qready">${ready} récompense${ready > 1 ? 's' : ''} à récupérer !</span>` : ''}</div>
  <div class="lbl">Aujourd’hui</div>${Q.filter(q => q.per === 'jour').map(row).join('')}<div class="lbl">Cette semaine</div>${Q.filter(q => q.per === 'semaine').map(row).join('')}</section>`;
}
function mapCard(p) {
  const c = cagOf(p), r = c.r, zs = r.seuil / 5, pos = c.into / r.seuil;
  const N = [[34, 168], [104, 120], [60, 62], [170, 40], [250, 82], [306, 150]];
  const at = f => { const x = f * 5, i = Math.min(4, Math.floor(x)), u = x - i; return [N[i][0] + (N[i + 1][0] - N[i][0]) * u, N[i][1] + (N[i + 1][1] - N[i][1]) * u]; };
  const [ax, ay] = at(pos), zi = Math.min(4, Math.floor(c.into / zs));
  const path = 'M' + N.map(n => n.join(' ')).join(' L');
  const done = 'M' + N.slice(0, zi + 1).map(n => n.join(' ')).join(' L') + ` L${ax} ${ay}`;
  return `<section class="card mapc"><div class="row2"><h3>${hi(J.chest)}Ton aventure</h3><span class="tour">${c.won ? 'Tour ' + (c.won + 1) : ''}</span></div>
  <div class="mapbox"><svg viewBox="0 0 340 210" role="img" aria-label="Carte : ${c.into} points sur ${r.seuil}, zone ${ZONES[zi].n}">
  ${ZONES.map((z, i) => `<ellipse cx="${(N[i][0] + N[i + 1][0]) / 2}" cy="${(N[i][1] + N[i + 1][1]) / 2}" rx="58" ry="38" fill="${z.bg}"/>`).join('')}
  <path d="${path}" fill="none" stroke="#d9d2c3" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>
  <path d="${done}" fill="none" stroke="${ZONES[zi].c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  ${N.slice(0, 5).map((n, i) => `<g><circle cx="${n[0]}" cy="${n[1]}" r="15" fill="${i <= zi ? ZONES[i].c : '#fff'}" stroke="${ZONES[i].c}" stroke-width="3"/><text x="${n[0]}" y="${n[1] + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="${i <= zi ? '#fff' : ZONES[i].c}">${i * zs}</text><text x="${n[0] + (i === 0 ? 4 : 0)}" y="${n[1] + 31}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b6873">${ZONES[i].n}</text></g>`).join('')}
  <g transform="translate(${N[5][0] - 20} ${N[5][1] - 26})">${J.chest.replace('<svg ', '<svg width="40" height="40" ')}</g><text x="${N[5][0]}" y="${N[5][1] + 30}" text-anchor="middle" font-size="12" font-weight="900" fill="#8B5CF6">${eur(r.euros)}</text>
  <g class="me" transform="translate(${ax} ${ay})"><circle r="15" fill="${PEOPLE[p].c}" stroke="#fff" stroke-width="3"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${PEOPLE[p].i}</text></g>
  </svg></div>
  <div class="mapfoot"><b>${c.into}</b> / ${r.seuil} points · encore <b>${r.seuil - c.into}</b> pour ouvrir le coffre de ${eur(r.euros)}</div></section>`;
}
function heroCard(p) {
  const g = progOf(p), pct = g.wkTot ? Math.round(g.wkDone / g.wkTot * 100) : 0, L = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  return `<section class="hero" style="--pc:${PEOPLE[p].c}">
    <div class="htop"><div class="ring" style="--p:${pct}"><div><b>${g.wkDone}/${g.wkTot}</b><small>devoirs<br>cette semaine</small></div></div>
    <div class="hinfo"><div class="lvl">${J.coin}<span><b>${g.pts} <small class="of">/ ${g.seuil} points</small></b><small>Récompense : ${eur(g.euros)}</small></span></div>
      <div class="xpbar"><i style="width:${Math.round(g.pts / g.seuil * 100)}%"></i></div><small class="xpt">Encore ${g.seuil - g.pts} points avant ta récompense</small>
      <div class="streak">${J.flame}<span><b>${g.streak}</b> jour${g.streak > 1 ? 's' : ''} d’affilée</span></div></div></div>
    <div class="week">${g.week.map((w, i) => `<span class="wd${w.n ? ' on' : ''}${w.d === TODAY ? ' td' : ''}"><small>${L[i]}</small><i>${w.n ? '✓' : ''}</i></span>`).join('')}</div>
    <button class="badgebtn" data-a="badges" data-p="${p}">${J.trophy}<span>Mes badges</span><b>${g.got}/${g.badges.length}</b><span class="chev">›</span></button></section>`;
}
function badgesModal(p) {
  const g = progOf(p);
  openModal(`<h2>Badges de ${esc(p)}</h2><p class="small">${g.got} sur ${g.badges.length} débloqués · ${g.xp} points au total</p><div class="bgrid">${g.badges.map(b => `<div class="bdg${b.ok ? ' ok' : ''}">${J[b.i]}<b>${esc(b.t)}</b><small>${esc(b.d)}</small></div>`).join('')}</div><div class="row"><button class="sbtn" data-a="close">Fermer</button></div>`);
}
function devCard(p) {
  const open = devOpen(p), doneT = S.tasks.filter(t => isDev(t) && t.who === p && t.done && t.doneAt === TODAY).length;
  let h = `<section class="card dev" style="--pc:${PEOPLE[p].c}"><div class="row2"><h3>${hi(J.pen)}Devoirs</h3><button class="sbtn" data-a="devAdd" data-p="${p}">+ Noter</button></div>`;
  if (!open.length) h += `<p class="empty">${doneT ? 'Tout est fait pour aujourd’hui. Bien joué !' : 'Aucun devoir noté.'}</p>`;
  else {
    const t = open[0], i = nextStep(t), st = t.steps[i];
    h += `<div class="now"><small class="nowlbl">${I.bolt}Maintenant</small><span class="subj"><span class="sico sm">${subI(t.subj)}</span>${esc(t.subj)}${t.test ? ' · contrôle' : ''} · ${esc(devDue(t))}</span><b class="nowstep">${esc(st.t)}</b>${t.steps.length > 1 ? `<small class="nowof">Étape ${i + 1} sur ${t.steps.length}</small>` : ''}<button class="gobtn" data-a="devGo" data-id="${esc(t.id)}">Go</button></div>`;
    if (open.length > 1) h += `<button class="linkbtn" data-a="devList" data-p="${p}">Voir ${open.length === 2 ? 'l’autre devoir' : 'les ' + (open.length - 1) + ' autres devoirs'}</button>`;
  }
  return h + '</section>';
}
function devFocus(id, msg, fx) {
  const fxh = fx ? `${fx.pts ? `<div class="chips2"><span class="xpchip">+${fx.pts} points</span></div>` : fx.left ? `<p class="small">Encore ${fx.left} étape${fx.left > 1 ? 's' : ''} et tu gagnes <b>${fx.worth} points</b></p>` : ''}${fx.cash ? `<p class="lvup">${J.coin}<b>Tu as gagné ${eur(fx.cash)} !</b></p>` : ''}${fx.badge ? `<p class="lvup">${J[fx.badge.i]}<b>Nouveau badge : ${esc(fx.badge.t)}</b></p>` : ''}` : '';
  const t = S.tasks.find(x => x.id === id); if (!t) return closeModal();
  const i = nextStep(t);
  if (i < 0) {
    const nx = devOpen(t.who)[0];
    openModal(`<div class="focus" style="--pc:${PEOPLE[t.who].c}"><div class="bravo">✓</div>${fxh}<h2>Bravo !</h2><p class="small">${esc(t.subj)} : c’est terminé.</p>${nx ? `<p class="fnext">Ensuite : <b>${esc(nx.subj)}</b> · ${esc(devDue(nx))}</p><button class="gobtn" data-a="devGo" data-id="${esc(nx.id)}">Continuer</button>` : '<p class="fnext">Plus aucun devoir. Libre !</p>'}<button class="sbtn wide" data-a="close">${nx ? 'Stop pour aujourd’hui' : 'Fermer'}</button></div>`);
    return;
  }
  openModal(`<div class="focus" style="--pc:${PEOPLE[t.who].c}"><span class="sico big">${subI(t.subj)}</span>${fxh}${msg ? `<p class="fmsg">${esc(msg)}</p>` : ''}<small class="nowlbl">${esc(t.subj)}${t.test ? ' · contrôle' : ''} · ${esc(devDue(t))}</small><h2 class="fstep">${esc(t.steps[i].t)}</h2>${t.what && t.what !== t.steps[i].t ? `<p class="small">${esc(t.what)}</p>` : ''}${t.steps.length > 1 ? `<div class="dots">${t.steps.map((x, k) => `<i class="${x.done ? 'ok' : k === i ? 'cur' : ''}"></i>`).join('')}</div>` : ''}<button class="gobtn" data-a="devStep" data-id="${esc(t.id)}">C’est fait</button><button class="sbtn wide" data-a="close">Pause</button></div>`);
}
function devDetail(id) {
  const t = S.tasks.find(x => x.id === id); if (!t) return closeModal();
  openModal(`<h2>${esc(t.subj)}${t.test ? ' · contrôle' : ''}</h2><p class="small">${esc(t.who)} · ${esc(devDue(t))}${t.what ? ' · ' + esc(t.what) : ''}</p>
  <div id="devsteps">${t.steps.map((x, k) => `<div class="task${x.done ? ' done' : ''}"><button class="chk" data-a="devTog" data-id="${esc(t.id)}" data-i="${k}" aria-label="${x.done ? 'Marquer à faire' : 'Marquer comme fait'}">${x.done ? I.chk : ''}</button><div class="tx"><b>${esc(x.t)}</b></div><button class="xbtn" data-a="devDelStep" data-id="${esc(t.id)}" data-i="${k}" aria-label="Enlever cette étape">×</button></div>`).join('')}</div>
  <form class="inl" data-f="devstep" data-id="${esc(t.id)}"><input name="v" placeholder="Ajouter une étape" aria-label="Nouvelle étape"><button class="sbtn">Ajouter</button></form>
  <label class="dlab">À rendre le<input type="date" data-dd="${esc(t.id)}" value="${t.due}"></label>
  <div class="row"><button class="sbtn del" data-a="devDel" data-id="${esc(t.id)}">Supprimer</button><button class="sbtn" data-a="close">Fermer</button></div>`);
}
function devList(p) {
  const open = devOpen(p), rec = S.tasks.filter(t => isDev(t) && t.who === p && t.done && diffD(t.doneAt || t.due, TODAY) <= 2).sort(devUrg);
  openModal(`<h2>Devoirs de ${esc(p)}</h2>${open.map(t => devRow(t)).join('') || '<p class="empty">Rien à faire.</p>'}${rec.length ? `<div class="lbl">Faits récemment</div>${rec.map(t => devRow(t)).join('')}` : ''}<div class="row"><button class="sbtn" data-a="close">Fermer</button></div>`);
}
function devRow(t, parent, noAv) {
  const n = t.steps.filter(x => x.done).length, late = !t.done && diffD(TODAY, t.due) <= 1;
  return `<button class="drow${t.done ? ' isdone' : ''}" data-a="devDetail" data-id="${esc(t.id)}">${parent && !noAv ? av(t.who) : `<span class="sico">${subI(t.subj)}</span>`}<span class="tx"><b>${esc(t.subj)}${t.sess ? ' · révision ' + t.sess : t.test ? ' · contrôle' : ''}</b><small>${t.done ? 'terminé' : esc(devDue(t))}${t.sess ? ' · pour ' + esc(fmtD(t.exam)) : ''}${!parent && t.what && t.what !== t.subj ? ' · ' + esc(t.what) : ''}</small></span>${parent ? `<span class="st ${t.done ? 'ok' : late ? 'late' : ''}">${t.done ? 'Fait' : 'Pas fait'}</span>` : `<span class="st ${t.done ? 'ok' : ''}">${t.done ? 'Fait' : n + '/' + t.steps.length}</span>`}</button>`;
}
function devParent() {
  const ts = S.tasks.filter(t => isDev(t) && (t.done ? diffD(t.doneAt || t.due, TODAY) <= 2 : diffD(TODAY, t.due) <= 7)).sort(devUrg);
  return `<section class="card"><div class="row2"><h3>${hi(J.pen)}Devoirs</h3><div class="row0">${KIDS.map(k => `<button class="sbtn" data-a="devAdd" data-p="${k}">+ ${k}</button>`).join('')}</div></div>${ts.length ? ts.map(t => devRow(t, true)).join('') : '<p class="empty">Aucun devoir noté pour les 7 prochains jours.</p>'}</section>`;
}
function vEnfants() {
  return KIDS.map(k => {
    const ds = S.tasks.filter(t => isDev(t) && t.who === k && (t.done ? (t.doneAt || t.due) >= addD(TODAY, -1) : diffD(TODAY, t.due) <= 7)).sort(devUrg);
    const evs = S.events.filter(e => (e.who === k) && (e.date === TODAY || e.date === addD(TODAY, 1))).sort(byT);
    const ts = S.tasks.filter(t => live(t) && !isDev(t) && t.kind === 'task' && t.who === k && !t.done && t.due >= TODAY && diffD(TODAY, t.due) <= 2).sort((a, b) => a.due < b.due ? -1 : 1);
    return `<section class="card kidc" style="--pc:${PEOPLE[k].c}"><div class="row2"><div class="kh">${av(k)}<h3>${k}</h3></div><a class="sbtn" href="#${k.toLowerCase()}">Voir sa version</a></div>
    <div class="row2 sub"><span class="lbl">${J.pen}Devoirs</span><button class="sbtn sm" data-a="devAdd" data-p="${k}">+ Devoir</button></div>${ds.length ? ds.map(t => devRow(t, true, true)).join('') : '<p class="empty">Aucun devoir noté.</p>'}
    <div class="lbl">${J.ball}Activités</div>${evs.length ? evs.map(e => { const tr = S.tasks.filter(t => t.ev === e.id && t.kind === 'trajet'); return `<button class="drow" data-a="openEv" data-id="${esc(e.id)}"><span class="sico">${catI(e.cat)}</span><span class="tx"><b>${esc(e.title)}</b><small>${e.date === TODAY ? 'aujourd’hui' : 'demain'}${e.time ? ' · ' + fmtT(e.time) : ''}${tr.map(t => ' · ' + (t.sub === 'retour' ? 'retour' : 'aller') + ' : ' + (t.who ? esc(t.who) : 'personne')).join('')}</small></span></button>`; }).join('') : '<p class="empty">Rien aujourd’hui ni demain.</p>'}
    ${k === 'Tim' ? timParent(k) : cagParent(k)}
    ${ts.length ? `<div class="lbl">${J.list}À faire</div>${ts.map(t => taskRow(t, { noWho: true })).join('')}` : ''}</section>`;
  }).join('');
}
function devAlerts() { const tm = addD(TODAY, 1); return S.tasks.filter(t => isDev(t) && t.test && !t.done && t.due === tm && !t.steps.some(x => x.done)); }

/* ---------- Photo du journal de classe ---------- */
const TYPN = { ex: 'Devoir', learn: 'Leçon', test: 'Leçon' };
function mkDev(who, d) {
  const type = d.type === 'learn' || d.type === 'test' ? 'learn' : 'ex', what = capF(String(d.what || '').trim()) || (TYPN[type]);
  const steps = type === 'test' ? ['Relire la théorie', 'Refaire les exemples du cours', 'Me tester sans regarder'] : type === 'learn' ? ['Lire la leçon', 'La redire sans regarder'] : [what];
  const subj = String(d.subj || 'Devoir');
  return { id: uid(), kind: 'devoir', type, who, subj, what, label: subj + ' : ' + what, due: /^\d{4}-\d{2}-\d{2}$/.test(d.due || '') ? d.due : addD(TODAY, 1), test: type === 'test', steps: steps.map(x => ({ t: x, done: false })), done: false, doneAt: null };
}
/* Leçon : on apprend petit à petit. Une révision par jour avant le jour J (les 3 derniers jours au plus).
   Les points de la leçon (règle « learn », 6 par défaut) sont partagés entre les révisions :
   3 jours → 2 + 2 + 2 · 2 jours → 3 + 3 · 1 jour → 6. Une révision ratée est perdue (ses points aussi). */
function mkDevs(who, d) {
  const t = mkDev(who, d); if (t.type !== 'learn') return [t];
  const r = cagRules(who), days = [3, 2, 1].map(n => addD(t.due, -n)).filter(x => x >= TODAY), ds = days.length ? days : [TODAY];
  const tot = r.learn, base = Math.floor(tot / ds.length);
  const stp = ds.length === 1 ? ['Lire la leçon', 'La redire sans regarder'] : ds.length === 2 ? ['Lire la leçon', 'La redire sans regarder'] : ['Lire la leçon', 'La redire sans regarder', 'Me tester sans regarder'];
  return ds.map((x, i) => Object.assign(mkDev(who, Object.assign({}, d, { type: 'learn' })), { due: x, exam: t.due, sess: (i + 1) + '/' + ds.length, pts: Math.max(1, base + (i === ds.length - 1 ? tot - base * ds.length : 0)), what: t.what, label: t.subj + ' · révision ' + (i + 1) + '/' + ds.length, steps: [{ t: ds.length === 1 ? 'Étudier la leçon' : stp[i], done: false }] }));
}
const sessGone = t => t.sess && !t.done && t.due < TODAY;
const PHOTO_PROMPT = () => `Tu lis la photo d'une page de journal de classe d'un élève en Belgique (enseignement secondaire, en français).
Aujourd'hui nous sommes le ${TODAY} (${pISO(TODAY).toLocaleDateString('fr-BE', { weekday: 'long' })}).
Relève chaque devoir, leçon à étudier, interro ou contrôle écrit sur la page.
Réponds uniquement avec ce JSON, sans autre texte :
{"items":[{"subj":"...","what":"...","due":"AAAA-MM-JJ","type":"ex|learn|test"}]}
- subj : une de ces matières : ${SUBJ.map(x => x[0]).join(', ')}, Autre.
- what : quelques mots clairs (ex. "exercices p. 42 n°1 à 5", "leçon sur les fractions").
- type : "ex" pour un devoir ou des exercices à faire, "learn" pour une leçon ou de la théorie à étudier sans interro annoncée, "test" pour une interro, un contrôle, une évaluation ou un bilan à préparer.
- due : la date pour laquelle c'est à faire. Déduis-la des jours ou dates écrits sur la page. Si elle est inconnue, mets le jour scolaire suivant.
N'invente rien. Ignore ce qui est illisible ou qui n'est pas un travail à faire. Si rien n'est trouvé : {"items":[]}`;
async function shrink(file) {
  try { const bm = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); return await new Promise(r => c.toBlob(b => r(b || file), 'image/jpeg', 0.82)); } catch (e) { return file; }
}
const b64 = blob => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(blob); });
async function readPlanner(blob) {
  if (Store.cloud) {
    const r = await fetch('/api/photo', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await Store.token() }, body: JSON.stringify({ image: await b64(blob), mime: blob.type || 'image/jpeg', prompt: PHOTO_PROMPT() }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Lecture impossible pour le moment'); return j.items || [];
  }
  const sample = window.claude && await claude.use('sample');
  if (!sample) throw new Error('La lecture des photos fonctionnera une fois l’app en ligne.');
  const lim = await sample.limits().catch(() => ({}));
  if (!lim.images) throw new Error('La lecture des photos n’est pas disponible ici.');
  const v = await sample.json(PHOTO_PROMPT(), { images: [blob], modelTier: 'default' });
  return (v && v.items) || [];
}
let PH_ITEMS = [], PH_WHO = 'Liam';
async function onPhoto(file, who) {
  PH_WHO = who || 'Liam';
  openModal(`<div class="focus"><span class="sico big">${J.camera}</span><h2>Je lis le journal de classe…</h2><p class="small">Quelques secondes.</p><div class="loader"><i></i><i></i><i></i></div></div>`);
  try {
    const blob = await shrink(file);
    await keepPhoto(file, PH_WHO);
    let items;
    try { items = await readPlanner(blob); } catch (e) { closeModal(); setTimeout(() => { boom(innerWidth / 2, innerHeight / 3, 'Photo ✓', true); setTimeout(() => lAddSheet(PH_WHO, true), 900); }, 50); return; }
    PH_ITEMS = items.filter(x => x && (x.what || x.subj)).slice(0, 20);
    if (!PH_ITEMS.length) { openModal(`<div class="focus"><span class="sico big">${J.camera}</span><h2>Je n’ai rien trouvé</h2><p class="small">Reprends la photo bien à plat, avec de la lumière, ou note le devoir à la main.</p><button class="gobtn" data-a="devAdd" data-p="${PH_WHO}">Noter à la main</button><button class="sbtn wide" data-a="close">Fermer</button></div>`); return; }
    photoReview();
  } catch (e) { openModal(`<div class="focus"><span class="sico big">${J.camera}</span><h2>Oups</h2><p class="small">${esc(e.message || String(e))}</p><button class="gobtn" data-a="devAdd" data-p="${PH_WHO}">Noter à la main</button><button class="sbtn wide" data-a="close">Fermer</button></div>`); }
}
function photoReview() {
  const r = cagRules(PH_WHO), subs = [...SUBJ.map(x => x[0]), 'Autre'];
  openModal(`<form data-f="photo" style="--pc:${PEOPLE[PH_WHO].c}"><h2>J’ai trouvé ${PH_ITEMS.length} chose${PH_ITEMS.length > 1 ? 's' : ''}</h2><p class="small">Vérifie, corrige si besoin, puis ajoute. Décoche ce qui est faux.</p>
  ${PH_ITEMS.map((x, i) => { const sj = subs.includes(x.subj) ? x.subj : 'Autre', ty = x.type === 'learn' || x.type === 'test' ? 'learn' : 'ex'; return `<div class="phrow"><label class="phchk"><input type="checkbox" name="on${i}" checked><span class="sico">${subI(sj)}</span></label><div class="phf">
    <input name="what${i}" value="${esc(x.what || '')}" aria-label="Quoi">
    <div class="phg"><select name="subj${i}" aria-label="Matière">${subs.map(n => `<option${n === sj ? ' selected' : ''}>${n}</option>`).join('')}</select><select name="type${i}" aria-label="Type">${['ex', 'learn'].map(t => `<option value="${t}"${t === ty ? ' selected' : ''}>${TYPN[t]} · ${r[t]} pts</option>`).join('')}</select><input type="date" name="due${i}" value="${/^\d{4}-\d{2}-\d{2}$/.test(x.due || '') ? x.due : addD(TODAY, 1)}" aria-label="Pour le"></div></div></div>`; }).join('')}
  <div class="row"><button class="gobtn">Ajouter</button><button type="button" class="sbtn wide" data-a="close">Annuler</button></div></form>`);
}
function devSheet(p) {
  openModal(`<form data-f="dev" data-p="${p}" style="--pc:${PEOPLE[p].c}"><h2>Noter un devoir</h2><label class="photobtn">${J.camera}<span><b>Photo du journal de classe</b><small>Je lis la page et je crée les devoirs</small></span><input type="file" accept="image/*" capture="environment" class="phin" data-p="${p}" hidden></label><div class="or">ou écris-le</div><div class="qrow"><input id="devin" autocomplete="off" enterkeyhint="done" placeholder="ex. maths exercices page 42 pour jeudi" aria-label="Le devoir en une phrase"><button type="button" id="devmic" class="mic" data-a="devmic" aria-label="Dicter">${I.mic}</button></div><p id="devlisten" class="listen">Écris ou touche le micro, puis parle.</p><div id="devprev"></div>
  <div class="exs">${['maths exercices page 42 pour jeudi', 'contrôle de néerlandais vendredi', 'étudier la leçon d’histoire pour demain'].map(x => `<button type="button" class="chip" data-a="devEx" data-p="${esc(x)}">${esc(x)}</button>`).join('')}</div>
  <div class="row"><button class="sbtn pri">Ajouter</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
  setTimeout(() => { try { $('#devin').focus(); } catch (e) {} }, 60);
}
function devPrev() {
  const q = $('#devin'), box = $('#devprev'); if (!q || !box) return; const v = q.value.trim();
  if (!v) { box.innerHTML = ''; return; }
  const d = parseDev(v);
  box.innerHTML = `<div class="sum"><div class="tx"><b>${esc(d.subj)}${d.test ? ' · contrôle' : ''}</b><small>${esc(devDue({ due: d.due }))} · +${cagRules(($('form[data-f=dev]') || { dataset: {} }).dataset.p || 'Liam')[d.type]} points · ${d.steps.length} étape${d.steps.length > 1 ? 's' : ''} : ${esc(d.steps.join(', '))}</small></div></div>`;
}
let DREC = null;
function devVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, l = $('#devlisten'), q = $('#devin');
  const kb = 'Touche le <b>micro de ton clavier</b> et dis ton devoir.';
  if (!SR) { if (l) l.innerHTML = kb; try { q.focus(); } catch (e) {} return; }
  if (DREC) { DREC.stop(); return; }
  const base = q.value.trim(); let fin = '';
  try {
    DREC = new SR(); DREC.lang = 'fr-BE'; DREC.interimResults = true; DREC.continuous = false;
    DREC.onresult = e => { let inter = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else inter += e.results[i][0].transcript; } q.value = (base + ' ' + fin + ' ' + inter).trim(); devPrev(); };
    DREC.onerror = e => { if (l) l.innerHTML = e.error === 'no-speech' ? 'Je n’ai rien entendu. Touche le micro pour réessayer.' : kb; };
    DREC.onend = () => { DREC = null; $('#devmic')?.classList.remove('on'); if (l && q.value.trim()) l.innerHTML = 'Vérifie puis touche Ajouter.'; devPrev(); };
    DREC.start(); $('#devmic')?.classList.add('on'); if (l) l.innerHTML = 'Je t’écoute…';
  } catch (e) { DREC = null; if (l) l.innerHTML = kb; }
}
function vKidPlan(p) {
  const day = (d, lab) => { const evs = S.events.filter(e => e.date === d && (e.who === p || e.who === 'Famille')).sort(byT);
    return `<section class="card"><h3>${hi(lab === 'Aujourd’hui' ? J.sun : J.cal)}${lab}</h3>${evs.length ? evs.map(e => { const tr = S.tasks.filter(t => t.ev === e.id && t.kind === 'trajet'); return `<div class="lev"><span class="ltm">${e.time ? fmtT(e.time) : 'Journée'}</span><div><b>${esc(e.title)}</b>${e.place ? `<small>${esc(e.place)}</small>` : ''}${tr.map(t => `<small class="${t.who ? '' : 'wtx'}">${t.sub === 'retour' ? 'Retour' : 'Aller'} : ${t.who ? esc(t.who) : 'personne encore, préviens Katia ou Virg'}</small>`).join('')}</div></div>`; }).join('') : '<p class="empty">Rien de prévu.</p>'}</section>`; };
  let h = '';
  h += day(TODAY, 'Aujourd’hui') + day(addD(TODAY, 1), 'Demain');
  const wk = S.events.filter(e => (e.who === p || e.who === 'Famille') && e.date > addD(TODAY, 1) && e.date <= addD(TODAY, 7)).sort(byT);
  h += `<section class="card"><h3>${hi(J.cal)}La semaine</h3>${wk.map(e => `<div class="task"><div class="tx"><b>${esc(e.title)}</b><small>${esc(fmtD(e.date))}${e.time ? ' · ' + fmtT(e.time) : ''}${e.place ? ' · ' + esc(e.place) : ''}</small></div></div>`).join('') || '<p class="empty">Rien d’autre.</p>'}</section>`;
  const fb = S.friends.filter(f => f.child === p).map(f => ({ ...f, nb: nextB(f.bday) })).filter(f => diffD(TODAY, f.nb) <= 60).sort((a, b) => a.nb < b.nb ? -1 : 1);
  if (fb.length) h += `<section class="card"><h3>${hi(J.gift)}Anniversaires de tes potes</h3>${fb.map(f => `<div class="task"><div class="tx"><b>${esc(f.name)}</b><small>${esc(fmtD(f.nb))} · dans ${diffD(TODAY, f.nb)} j</small></div></div>`).join('')}</section>`;
  return h;
}
let KTAB = 'home';
/* Liam : devoirs du lundi au jeudi + samedi et dimanche. Le vendredi : rien à faire.
   (même règle dans la fonction Supabase « rappel-devoirs » qui envoie les notifications) */
const HWDEF = { Liam: { 0: '10:30', 1: '16:30', 2: '16:00', 3: '16:30', 4: '16:30', 6: '10:30' } };
const OFFDAY = { Liam: [5] };
/* Vacances : rien à faire (devoirs, leçons, cartable, farde) pour Liam et Tim. Même liste dans la fonction Supabase « rappel-devoirs ». */
const VAC = [['2026-12-18', '2027-01-01', 'Vacances de Noël']];
const vacOf = d => VAC.find(([a, b]) => (d || TODAY) >= a && (d || TODAY) <= b) || null;
const isOff = (p, d) => !!vacOf(d) || (OFFDAY[p] || []).includes(pISO(d || TODAY).getDay());
const DAYN = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const hwDays = p => { if (!HWDEF[p]) return null; const o = Object.assign({}, HWDEF[p], ((S.settings.hwDays || {})[p]) || {}); [0, 6].forEach(i => { if (!o[i] && HWDEF[p][i]) o[i] = HWDEF[p][i]; }); (OFFDAY[p] || []).forEach(i => { o[i] = ''; }); return o; };
const hwOf = (p, d) => { if (vacOf(d)) return null; const hd = hwDays(p); if (!hd) return ((S.settings.hw || {})[p]) || '17:30'; return hd[pISO(d || TODAY).getDay()] || null; };
const hwLabel = p => { const hd = hwDays(p); if (!hd) return hwOf(p).replace(':', 'h'); const ds = [1, 2, 3, 4, 5, 6, 0].filter(i => hd[i]); return ds.length ? ds.map(i => DAYN[i].slice(0, 3) + ' ' + hd[i].replace(':', 'h')).join(' · ') : 'aucun jour'; };
const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };

/* ---------- Version Tim (9 ans) : pièces et grande étoile ---------- */
const HABITS = [{ k: 'lect', t: 'Ma lecture du jour', i: 'bookr', c: 3 }, { k: 'dev', t: 'Mes devoirs', i: 'pen', c: 3 }, { k: 'linge', t: 'Mes affaires dans le bac à linge', i: 'laundry', c: 2 }, { k: 'sac', t: 'Préparer mon cartable', i: 'bag', c: 2 }, { k: 'chambre', t: 'Ranger ma chambre', i: 'home', c: 2, days: [0, 2] }];
const habsFor = d => HABITS.filter(h => (!h.days || h.days.includes(pISO(d).getDay())) && !(vacOf(d) && ['dev', 'sac'].includes(h.k)));
const isHab = t => t.kind === 'habit';
const TPALDEF = [{ at: 50, t: 'Un chocolat', e: '🍫' }, { at: 100, t: '10 min pour aller dormir plus tard', e: '🌙' }, { at: 150, t: 'Choisir le repas du soir', e: '🍕' }, { at: 200, t: 'Une soirée jeu de société', e: '🎲' }, { at: 250, t: 'Choisir le dessin animé', e: '📺' }];
function coinsOf(p) {
  const recs = S.tasks.filter(t => isHab(t) && t.who === p && !t.z), days = {};
  let n = 0; recs.forEach(t => { const h = HABITS.find(x => x.k === t.k); if (h) { n += h.c; days[t.due] = (days[t.due] || 0) + 1; } });
  Object.entries(days).forEach(([d, v]) => { if (v >= habsFor(d).length) n += 3; });
  const mal = S.tasks.filter(t => isMalus(t) && t.who === p && !t.z); mal.forEach(t => { n -= Math.abs(+t.a || 0); }); n = Math.max(0, n);
  const tr = Object.assign({ t: 'Le grand trésor : une sortie avec Papa ou Maman', n: 300 }, ((S.settings.tresor || {})[p]) || {}), won = Math.floor(n / tr.n), paid = ((S.settings.tresorPaid || {})[p]) || 0;
  const last = mal.filter(t => diffD(t.due, TODAY) <= 2).sort((a, b) => a.due < b.due ? 1 : -1)[0] || null;
  const into = won > paid ? tr.n : Math.max(0, n - paid * tr.n), given = ((S.settings.tpalGiven || {})[p]) || [];
  const mil = (((S.settings.tpal || {})[p]) || TPALDEF).filter(m => m.at < tr.n).map((m, i) => { const key = paid + ':' + i; return Object.assign({}, m, { i, key, ok: into >= m.at, given: given.includes(key) }); });
  return { n, tr, won, paid, ready: won > paid, into, last, mil };
}
const STAR = '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="sg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#FFF6A8"/><stop offset=".55" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFA400"/></radialGradient></defs><path d="M60 8l15 32 35 4-26 24 7 35-31-18-31 18 7-35L10 44l35-4z" fill="url(#sg)" stroke="#E08A00" stroke-width="4" stroke-linejoin="round"/><circle cx="48" cy="56" r="5" fill="#5a3b00"/><circle cx="72" cy="56" r="5" fill="#5a3b00"/><path d="M50 70q10 9 20 0" fill="none" stroke="#5a3b00" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="66" r="4" fill="#FF9FB5" opacity=".8"/><circle cx="76" cy="66" r="4" fill="#FF9FB5" opacity=".8"/></svg>';
const COIN = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#FFC83D" stroke="#C98A00" stroke-width="3"/><circle cx="20" cy="20" r="11" fill="none" stroke="#FFE27A" stroke-width="2.5"/><rect x="17.5" y="12" width="5" height="16" rx="2.5" fill="#C98A00"/></svg>';
function vTim(p) {
  const c = coinsOf(p), pc = Math.min(100, Math.round(c.into / c.tr.n * 100)), today = S.tasks.filter(t => isHab(t) && t.who === p && t.due === TODAY && !t.z).map(t => t.k), hs = habsFor(TODAY), all = hs.every(h => today.includes(h.k));
  return `<section class="tim" style="--pc:${PEOPLE[p].c}">
  <div class="coins">${COIN}<b>${c.into}</b><small>pièces</small></div>
  <div class="road"><div class="rbar"><i style="width:${pc}%"></i><span class="rcoin" style="left:${pc}%">${COIN}</span></div><button class="bigstar${c.ready ? ' won' : ''}" data-a="starInfo" data-p="${p}" aria-label="Le trésor">${STAR}</button></div>${c.mil.length ? `<div class="tpath">${c.mil.map(m => `<span class="tp${m.ok ? ' ok' : ''}${!m.ok && c.mil.find(x => !x.ok) === m ? ' next' : ''}"><i>${m.e}</i><b>${m.at}</b></span>`).join('')}<span class="tp star${c.ready ? ' ok' : ''}"><i>⭐</i><b>${c.tr.n}</b></span></div>` : ''}
  <p class="tleft">${c.ready ? '<b>Tu as gagné le trésor !</b> Va voir Papa ou Maman 🎉' : `${(nm => nm ? `Encore <b>${nm.at - c.into} pièces</b> pour ${nm.e} ${esc(nm.t)}` : `Encore <b>${c.tr.n - c.into} pièces</b> pour l’étoile : ${esc(c.tr.t)}`)(c.mil.find(m => !m.ok))}`}</p>${c.last ? `<p class="malus">−${Math.abs(c.last.a)} pièce${Math.abs(c.last.a) > 1 ? 's' : ''}${c.last.why ? ' · ' + esc(c.last.why) : ''}</p>` : ''}</section>
  <section class="tlist">${vacOf() ? `<p class="vacnote">🎄 ${esc(vacOf()[2])} : pas de devoirs ni de cartable jusqu’au ${esc(fmtDL(vacOf()[1]))}</p>` : ''}${hs.map(h => { const d = today.includes(h.k); return `<button class="htile${d ? ' done' : ''}${h.days && !d ? ' blink' : ''}" data-a="${d && h.k !== 'lect' ? 'noop' : 'habit'}" data-p="${p}" data-k="${h.k}">${J[h.i]}<span>${esc(h.t)}${d && h.k === 'lect' ? '<small>Encore une histoire ? 📖</small>' : ''}${h.days ?`<small>Bonus du ${pISO(TODAY).getDay() === 2 ? 'mardi' : 'dimanche'} soir 🧹</small>` : ''}</span>${d ? '<i class="hok">✓</i>' : `<i class="hc">+${h.c} ${COIN}</i>`}</button>`; }).join('')}
  <div class="perfect${all ? ' on' : ''}">${J.star}<span>${all ? 'Journée parfaite ! +3 pièces bonus' : 'Fais les ' + hs.length + ' pour gagner +3 pièces bonus'}</span></div>${gameCard(p)}</section>`;
}

/* ---------- Lecture du jour (Tim) ---------- */
const TEXTS = [{"t": "Le chat et le hérisson", "x": "Pompon est un chat roux qui adore dormir au soleil, sur le rebord de la fenêtre. Un matin, il entend un bruit étrange dans le jardin : cela craque et cela souffle. Il se lève doucement, saute dans l'herbe et découvre un petit hérisson caché sous un tas de feuilles mortes. Le hérisson a très peur : il se met en boule et montre tous ses piquants. Pompon comprend qu'il ne doit pas l'effrayer. Il s'assoit à côté de lui sans bouger, les yeux mi-clos. Après un long moment, le hérisson sort enfin son petit museau noir. Les deux animaux restent ensemble tout l'après-midi. Le soir, quand le ciel devient orange, le hérisson repart tranquillement vers la forêt.", "q": [{"q": "De quelle couleur est Pompon ?", "o": ["Roux", "Noir", "Blanc"]}, {"q": "Où était caché le hérisson ?", "o": ["Sous les feuilles", "Dans un arbre", "Dans la maison"]}, {"q": "Que fait le hérisson quand il a peur ?", "o": ["Il se met en boule", "Il s'enfuit en courant", "Il grimpe à un arbre"]}]}, {"t": "La cabane", "x": "Mercredi après-midi, Léa et son frère Max décident de construire une cabane au fond du jardin. Ils ramassent de grandes branches et les attachent avec de la ficelle. Pour le toit, ils posent une vieille bâche verte trouvée dans le garage. Mais il leur manque une porte ! Max a une idée : utiliser la vieille couverture bleue de grand-père. Léa la fixe avec des pinces à linge. Le soir, de gros nuages arrivent et il commence à pleuvoir. Les enfants courent se mettre à l'abri dans leur cabane. Ils restent au sec, mangent des biscuits et écoutent les gouttes qui tapent sur le toit. « C'est la meilleure cabane du monde », dit Max.", "q": [{"q": "Que manquait-il à la cabane ?", "o": ["Une porte", "Un toit", "Une fenêtre"]}, {"q": "De quelle couleur est la couverture ?", "o": ["Bleue", "Rouge", "Verte"]}, {"q": "Avec quoi Léa fixe-t-elle la couverture ?", "o": ["Avec des pinces à linge", "Avec des clous", "Avec de la colle"]}]}, {"t": "Le match", "x": "Samedi matin, l'équipe de football de Nathan joue contre les Lions, l'équipe la plus forte du championnat. Il fait froid et le terrain est plein de boue. À la mi-temps, les Lions mènent 2 à 0. Les joueurs sont tristes et fatigués. L'entraîneur leur donne un peu d'eau et leur dit de garder confiance et de mieux se passer le ballon. En deuxième mi-temps, Nathan reçoit une belle passe et marque un but de la tête. Toute l'équipe crie de joie ! Cinq minutes avant la fin, son ami Hugo tire du pied gauche et marque le deuxième but. Le match se termine sur un score de 2 à 2. Après le match, les deux équipes se serrent la main.", "q": [{"q": "Comment Nathan marque-t-il son but ?", "o": ["De la tête", "Du pied gauche", "Sur penalty"]}, {"q": "Qui a gagné le match ?", "o": ["Personne, c'est un match nul", "Les Lions", "L'équipe de Nathan"]}, {"q": "Comment est le terrain ce jour-là ?", "o": ["Plein de boue", "Couvert de neige", "Tout sec"]}]}, {"t": "Le volcan", "x": "Un volcan est une montagne qui peut cracher de la lave, des cendres et de la fumée. Sous la terre, il fait si chaud que certaines roches fondent. La lave est de la roche tellement chaude qu'elle devient liquide, comme une soupe épaisse et orange. Quand le volcan entre en éruption, la lave sort par le cratère, le grand trou au sommet de la montagne. En coulant, elle refroidit petit à petit et redevient dure comme de la pierre. Les scientifiques qui étudient les volcans s'appellent des volcanologues. En Belgique, il n'y a pas de volcan actif, mais il y en a en Italie, comme l'Etna, le plus haut volcan actif d'Europe.", "q": [{"q": "Qu'est-ce que la lave ?", "o": ["De la roche très chaude devenue liquide", "De l'eau bouillante", "Du sable mouillé"]}, {"q": "Dans quel pays se trouve l'Etna ?", "o": ["En Italie", "En Belgique", "En France"]}, {"q": "Comment s'appelle le grand trou au sommet du volcan ?", "o": ["Le cratère", "Le tunnel", "La grotte"]}]}, {"t": "La boulangerie", "x": "Chaque matin à 5 heures, quand tout le monde dort encore, Monsieur Paul allume le grand four de sa boulangerie. Il mélange la farine, l'eau, le sel et la levure pour faire la pâte. Il prépare d'abord les baguettes, puis les croissants et les pains au chocolat. Bientôt, une bonne odeur remplit toute la rue. À 7 heures, la boulangerie ouvre ses portes. La première cliente est toujours Madame Rose, une vieille dame souriante. Elle achète deux croissants : un pour elle et un pour son chien Biscuit, qui attend sagement devant la porte. Monsieur Paul lui donne parfois un petit morceau de pain en plus pour les oiseaux du parc.", "q": [{"q": "À quelle heure ouvre la boulangerie ?", "o": ["À 7 heures", "À 5 heures", "À 9 heures"]}, {"q": "Comment s'appelle le chien de Madame Rose ?", "o": ["Biscuit", "Caramel", "Pompon"]}, {"q": "Que prépare Monsieur Paul en premier ?", "o": ["Les baguettes", "Les croissants", "Les gâteaux"]}]}, {"t": "Les abeilles", "x": "Les abeilles vivent ensemble dans une ruche, parfois plus de quarante mille ! Chaque abeille a un travail. La reine pond les œufs. Les ouvrières nettoient la ruche, s'occupent des bébés et vont chercher la nourriture. Elles volent de fleur en fleur pour récolter le nectar, un liquide sucré caché au cœur des fleurs. De retour à la ruche, elles transforment ce nectar en miel et le rangent dans de petites cases en cire. En passant d'une fleur à l'autre, elles transportent aussi le pollen, une fine poudre jaune. Cela aide les plantes à faire des fruits. Sans les abeilles, il y aurait beaucoup moins de pommes et de cerises !", "q": [{"q": "Où vivent les abeilles ?", "o": ["Dans une ruche", "Dans un terrier", "Dans un nid d'oiseau"]}, {"q": "Avec quoi fabriquent-elles le miel ?", "o": ["Avec le nectar", "Avec des feuilles", "Avec l'eau de pluie"]}, {"q": "Quel est le travail de la reine ?", "o": ["Elle pond les œufs", "Elle fabrique la cire", "Elle garde la porte"]}]}, {"t": "Le voyage en train", "x": "Pendant les vacances, Zoé part chez sa grand-mère à Namur. C'est la première fois qu'elle prend le train sans ses parents ! La contrôleuse veille sur elle pendant tout le voyage. Dans son sac, Zoé a un livre, une pomme et son doudou lapin. Elle regarde par la fenêtre : elle voit des vaches, une rivière et même un château. Le train s'arrête trois fois avant d'arriver. À chaque arrêt, Zoé vérifie le nom de la gare. Enfin, elle lit « Namur » sur le quai. Sa grand-mère l'attend avec un grand panneau où il est écrit « Bienvenue Zoé ». Zoé court lui faire un gros câlin.", "q": [{"q": "Où va Zoé ?", "o": ["À Namur", "À Liège", "À Bruxelles"]}, {"q": "Qu'est-il écrit sur le panneau ?", "o": ["Bienvenue Zoé", "Bon anniversaire", "Bonjour Namur"]}, {"q": "Combien de fois le train s'arrête-t-il avant d'arriver ?", "o": ["Trois fois", "Une fois", "Dix fois"]}]}, {"t": "Le dragon qui avait froid", "x": "Dans une grotte, au sommet d'une montagne, vivait un petit dragon vert nommé Flamèche. Tous les autres dragons crachaient du feu, mais lui n'y arrivait pas. Sans feu, il avait toujours froid, surtout en hiver. Il grelottait tellement que ses écailles faisaient du bruit. Les enfants du village avaient peur de lui, sauf une fillette appelée Margot. Un jour, elle monte jusqu'à la grotte avec un cadeau : une longue écharpe rouge qu'elle a tricotée elle-même. Flamèche l'enroule autour de son cou. Il a enfin chaud ! Il est si content qu'il éternue… et une petite flamme sort de sa bouche ! Depuis, Margot et Flamèche sont les meilleurs amis du monde.", "q": [{"q": "Quel était le problème du dragon ?", "o": ["Il ne crachait pas de feu", "Il ne savait pas voler", "Il avait toujours faim"]}, {"q": "Que lui offre la fillette ?", "o": ["Une écharpe", "Un bonnet", "Des gants"]}, {"q": "Comment s'appelle la fillette ?", "o": ["Margot", "Zoé", "Emma"]}]}, {"t": "Le potager", "x": "Au printemps, Malik aide son grand-père dans le potager. Ensemble, ils retournent la terre avec une bêche et retirent les cailloux. Puis Malik plante des graines de tomates, de radis et de carottes. Au bout de chaque rang, il plante un petit bâton avec une étiquette pour se souvenir de ce qu'il a semé. Il arrose tous les deux jours avec son arrosoir jaune. Les radis poussent les premiers, après seulement trois semaines. Malik les croque avec un peu de beurre. Les tomates, elles, sont plus lentes : elles mettent tout l'été à devenir bien rouges. En septembre, Malik et son grand-père préparent une grande salade avec les légumes du potager.", "q": [{"q": "Qu'est-ce qui pousse en premier ?", "o": ["Les radis", "Les tomates", "Les carottes"]}, {"q": "Tous les combien Malik arrose-t-il ?", "o": ["Tous les deux jours", "Une fois par semaine", "Jamais"]}, {"q": "Avec qui Malik travaille-t-il au potager ?", "o": ["Avec son grand-père", "Avec sa sœur", "Avec son voisin"]}]}, {"t": "À la piscine", "x": "Aujourd'hui, la classe de Nina va à la piscine en bus. Dans le vestiaire, chacun met son maillot et son bonnet de bain. Avant de nager, tout le monde prend une douche : c'est obligatoire pour garder l'eau propre. Le maître-nageur siffle et réunit les enfants au bord du petit bassin. Il explique comment faire la planche : on s'allonge sur le dos, on respire calmement et on ouvre les bras comme une étoile. Jules a un peu peur, alors il tient une frite en mousse. Nina l'encourage : « Tu vas y arriver ! » À la fin de la séance, Jules lâche la frite et réussit à flotter tout seul. Toute la classe applaudit !", "q": [{"q": "Que fait-on avant de nager ?", "o": ["On prend une douche", "On mange un goûter", "On fait un dessin"]}, {"q": "Pourquoi Jules tient-il une frite en mousse ?", "o": ["Il a un peu peur", "Il a froid", "Il veut jouer"]}, {"q": "Qui encourage Jules ?", "o": ["Nina", "Le maître-nageur", "Sa maman"]}]}, {"t": "Le hibou", "x": "Le hibou est un oiseau qui chasse la nuit. Il a de grands yeux qui voient très bien dans le noir, et des oreilles si fines qu'il entend une souris marcher dans l'herbe. Il ne peut pas bouger ses yeux, mais il peut tourner la tête presque complètement pour regarder derrière lui. Ses plumes sont très douces : quand il vole, il ne fait presque aucun bruit. Il mange surtout des souris, des mulots et de gros insectes. Le jour, il dort caché dans un arbre creux ou dans un vieux grenier. Sur sa tête, il a deux petites touffes de plumes qui ressemblent à des oreilles : c'est comme ça qu'on le reconnaît de la chouette.", "q": [{"q": "Quand le hibou chasse-t-il ?", "o": ["La nuit", "Le matin", "À midi"]}, {"q": "Où dort-il pendant la journée ?", "o": ["Dans un arbre creux ou un grenier", "Dans l'eau", "Sous la terre"]}, {"q": "Pourquoi le hibou vole-t-il sans bruit ?", "o": ["Ses plumes sont très douces", "Il vole très lentement", "Il ne bat pas des ailes"]}]}, {"t": "Le gâteau d'anniversaire", "x": "Dimanche, c'est l'anniversaire de papa. Emma et sa maman veulent lui faire une surprise. Pendant que papa est parti faire du vélo, elles préparent un gâteau au chocolat. Emma casse les œufs, verse le sucre et mélange la farine avec une grande cuillère en bois. Maman fait fondre le chocolat avec le beurre. Pendant la cuisson, la cuisine sent très bon. Emma en profite pour dessiner une jolie carte avec un vélo et des cœurs. Ensuite, elle décore le gâteau avec des petits bonbons de toutes les couleurs. Le soir, papa souffle ses bougies, goûte une part et dit que c'est le meilleur gâteau du monde.", "q": [{"q": "Quel gâteau préparent-elles ?", "o": ["Au chocolat", "Aux fraises", "Au citron"]}, {"q": "Que fait Emma pendant la cuisson ?", "o": ["Elle dessine une carte", "Elle fait ses devoirs", "Elle fait une sieste"]}, {"q": "Où est papa pendant qu'elles préparent le gâteau ?", "o": ["Il fait du vélo", "Il est au travail", "Il dort"]}]}];
TEXTS.push(
{"t": "Le phare", "x": "Au bord de la mer, sur un rocher, se dresse un grand phare blanc et rouge. Le gardien s'appelle Yves. Chaque soir, il monte les cent vingt marches de l'escalier pour allumer la grande lampe. La lumière tourne toute la nuit pour prévenir les bateaux qu'il y a des rochers dangereux. Un soir de tempête, Yves aperçoit un petit bateau de pêche qui se dirige droit vers les rochers. Il fait clignoter la lampe très vite. Le pêcheur comprend le signal et change de direction juste à temps. Le lendemain, il vient remercier Yves avec un panier de poissons frais.", "q": [{"q": "De quelles couleurs est le phare ?", "o": ["Blanc et rouge", "Bleu et blanc", "Tout noir"]}, {"q": "Combien de marches y a-t-il ?", "o": ["Cent vingt", "Vingt", "Mille"]}, {"q": "Que lui offre le pêcheur ?", "o": ["Un panier de poissons", "Un bateau", "Une lampe"]}]},
{"t": "Le chien perdu", "x": "En rentrant de l'école, Inès trouve un petit chien tout mouillé devant la boulangerie. Il porte un collier bleu, mais il n'y a pas de nom dessus. Il tremble de froid. Inès le prend dans ses bras et le ramène à la maison. Papa le sèche avec une serviette et lui donne un bol d'eau. Ensuite, ils vont chez le vétérinaire. Avec une petite machine, le vétérinaire lit la puce cachée sous la peau du chien. Il trouve le numéro de téléphone du propriétaire. Une heure plus tard, un garçon arrive en courant : « Filou ! Je t'ai cherché partout ! » Pour dire merci, il invite Inès à promener Filou au parc.", "q": [{"q": "Où Inès trouve-t-elle le chien ?", "o": ["Devant la boulangerie", "Au parc", "Dans l'école"]}, {"q": "Comment le vétérinaire trouve-t-il le propriétaire ?", "o": ["Grâce à la puce", "Grâce au collier", "Grâce à une affiche"]}, {"q": "Comment s'appelle le chien ?", "o": ["Filou", "Biscuit", "Pompon"]}]},
{"t": "Les manchots", "x": "Les manchots sont des oiseaux qui ne savent pas voler. Par contre, ce sont de très bons nageurs ! Sous l'eau, leurs ailes deviennent des nageoires et ils filent très vite pour attraper des poissons. Le manchot empereur vit en Antarctique, l'endroit le plus froid de la Terre. Pour se protéger du vent glacé, les manchots se serrent les uns contre les autres et forment un grand groupe. Ils changent de place à tour de rôle pour que chacun puisse aller au chaud, au milieu. Chez le manchot empereur, c'est le papa qui garde l'œuf au chaud sur ses pattes pendant tout l'hiver.", "q": [{"q": "Que ne savent pas faire les manchots ?", "o": ["Voler", "Nager", "Marcher"]}, {"q": "Où vit le manchot empereur ?", "o": ["En Antarctique", "En Afrique", "En Belgique"]}, {"q": "Qui garde l'œuf au chaud ?", "o": ["Le papa", "La maman", "Le grand frère"]}]},
{"t": "La sortie au zoo", "x": "Jeudi, la classe de Tom part au zoo. Le premier animal qu'ils voient est la girafe. Elle est si grande qu'elle mange les feuilles tout en haut des arbres. Ensuite, ils s'arrêtent devant les singes. Un petit singe fait des grimaces et tous les enfants rient. À midi, ils pique-niquent près du bassin des otaries. Tom partage ses chips avec son ami Lucas. L'après-midi, le soigneur leur montre comment il nourrit les otaries avec des poissons. Avant de repartir, la maîtresse demande à chacun de dessiner son animal préféré. Tom dessine le petit singe qui faisait des grimaces.", "q": [{"q": "Quel est le premier animal qu'ils voient ?", "o": ["La girafe", "Le lion", "L'éléphant"]}, {"q": "Où pique-niquent-ils ?", "o": ["Près du bassin des otaries", "Devant les singes", "Dans le bus"]}, {"q": "Quel animal Tom dessine-t-il ?", "o": ["Le petit singe", "La girafe", "Une otarie"]}]},
{"t": "La planète Mars", "x": "Mars est une planète voisine de la Terre. On l'appelle la planète rouge, car son sol est couvert d'une poussière de couleur rouille. Sur Mars, il fait très froid et on ne peut pas respirer sans combinaison spéciale. Une journée sur Mars dure un peu plus longtemps qu'une journée sur la Terre. Les scientifiques y ont envoyé des robots qui roulent sur le sol, prennent des photos et étudient les cailloux. Ils cherchent à savoir s'il y avait de l'eau il y a très longtemps. Peut-être qu'un jour, des astronautes marcheront sur Mars !", "q": [{"q": "Comment appelle-t-on Mars ?", "o": ["La planète rouge", "La planète bleue", "La planète géante"]}, {"q": "Qu'est-ce qu'on a envoyé sur Mars ?", "o": ["Des robots", "Des chiens", "Des avions"]}, {"q": "Que cherchent les scientifiques ?", "o": ["S'il y avait de l'eau", "De l'or", "Des extraterrestres"]}]},
{"t": "Le cerf-volant", "x": "Dimanche, il y a beaucoup de vent. Papi propose à Sami de fabriquer un cerf-volant. Ils prennent deux baguettes de bois, du papier jaune et une longue ficelle. Sami dessine un grand soleil souriant sur le papier. Papi accroche une queue faite de petits nœuds de tissu. Ensuite, ils vont sur la colline derrière la maison. Sami court contre le vent et le cerf-volant monte, monte, monte ! Il danse dans le ciel au-dessus des arbres. Tout à coup, un coup de vent le fait tomber dans un buisson. Heureusement, il n'est pas cassé. Sami le relance aussitôt.", "q": [{"q": "De quelle couleur est le papier ?", "o": ["Jaune", "Rouge", "Vert"]}, {"q": "Que dessine Sami sur le cerf-volant ?", "o": ["Un soleil", "Un dragon", "Une maison"]}, {"q": "Où tombe le cerf-volant ?", "o": ["Dans un buisson", "Dans la rivière", "Sur le toit"]}]},
{"t": "La tortue de Lou", "x": "Lou a une tortue de terre qui s'appelle Caramel. Caramel a déjà quarante ans : elle était à la grand-mère de Lou ! Une tortue peut vivre très, très longtemps. Caramel mange des feuilles de pissenlit, de la salade et parfois un morceau de fraise, qu'elle adore. Elle n'a pas de dents, mais un bec dur qui coupe les feuilles. Quand l'hiver arrive, Caramel s'endort dans une caisse remplie de terre et de feuilles. Elle dort pendant plusieurs mois. Au printemps, Lou guette le moment où sa petite tête sort enfin de la caisse.", "q": [{"q": "Quel âge a Caramel ?", "o": ["Quarante ans", "Quatre ans", "Cent ans"]}, {"q": "Que fait Caramel en hiver ?", "o": ["Elle dort", "Elle nage", "Elle voyage"]}, {"q": "Quel fruit Caramel adore-t-elle ?", "o": ["La fraise", "La banane", "La pomme"]}]},
{"t": "Le marché", "x": "Le samedi matin, Hugo accompagne sa maman au marché. Il y a beaucoup de bruit et de couleurs. Le marchand de fruits crie : « Mes belles pommes ! » Hugo a une liste de courses et il coche ce qu'ils achètent. D'abord, un kilo de carottes et une salade. Ensuite, du fromage chez la fromagère, qui lui fait goûter un petit morceau. Hugo trouve qu'il sent fort, mais qu'il est délicieux. Pour finir, ils achètent un bouquet de tulipes pour mettre sur la table. Sur le chemin du retour, Hugo porte le sac le plus léger : celui avec les fleurs.", "q": [{"q": "Quand vont-ils au marché ?", "o": ["Le samedi matin", "Le lundi soir", "Le dimanche midi"]}, {"q": "Que goûte Hugo ?", "o": ["Du fromage", "Une pomme", "Du chocolat"]}, {"q": "Quelles fleurs achètent-ils ?", "o": ["Des tulipes", "Des roses", "Des tournesols"]}]},
{"t": "La neige", "x": "Ce matin, quand Chloé ouvre les volets, tout est blanc dehors : il a neigé toute la nuit ! Elle s'habille vite avec son bonnet, ses gants et ses bottes. Avec son frère Noé, elle construit un grand bonhomme de neige. Ils font trois boules : une grosse, une moyenne et une petite. Pour le nez, ils prennent une carotte, et pour les yeux, deux cailloux noirs. Noé lui met une vieille écharpe de papa. Ensuite, ils font une bataille de boules de neige avec les voisins. Quand ils rentrent, leurs joues sont toutes rouges. Maman leur prépare un grand bol de chocolat chaud.", "q": [{"q": "Avec quoi font-ils le nez ?", "o": ["Une carotte", "Un bouchon", "Une branche"]}, {"q": "Combien de boules font-ils ?", "o": ["Trois", "Deux", "Cinq"]}, {"q": "Que boivent-ils en rentrant ?", "o": ["Du chocolat chaud", "Du jus d'orange", "De la soupe"]}]},
{"t": "Les dinosaures", "x": "Les dinosaures ont vécu sur la Terre il y a très, très longtemps, bien avant les humains. Certains étaient énormes, comme le diplodocus, qui avait un cou aussi long qu'un camion. Il mangeait seulement des plantes. D'autres étaient de terribles chasseurs, comme le tyrannosaure, avec ses grandes dents pointues. Il y avait aussi des dinosaures pas plus grands qu'une poule. On sait tout cela grâce aux fossiles : des os transformés en pierre que l'on retrouve dans le sol. Les scientifiques qui les étudient s'appellent des paléontologues. Aujourd'hui, les oiseaux sont les cousins des dinosaures !", "q": [{"q": "Que mangeait le diplodocus ?", "o": ["Des plantes", "Des poissons", "D'autres dinosaures"]}, {"q": "Qu'est-ce qu'un fossile ?", "o": ["Un os transformé en pierre", "Un œuf frais", "Une plante géante"]}, {"q": "Quels animaux sont les cousins des dinosaures ?", "o": ["Les oiseaux", "Les chats", "Les poissons"]}]},
{"t": "Le tournoi de judo", "x": "Aujourd'hui, Arthur participe à son premier tournoi de judo. Il met son kimono blanc et sa ceinture jaune. Dans le gymnase, il y a beaucoup d'enfants et de parents dans les tribunes. Arthur a un peu le trac. Son professeur lui dit : « Respire bien et fais ce que tu as appris. » Avant chaque combat, les judokas se saluent. Arthur gagne son premier combat grâce à une belle prise. Il perd le deuxième, mais il se relève et salue son adversaire avec le sourire. À la fin de la journée, il reçoit une médaille de bronze. Il est très fier !", "q": [{"q": "De quelle couleur est la ceinture d'Arthur ?", "o": ["Jaune", "Noire", "Verte"]}, {"q": "Que font les judokas avant chaque combat ?", "o": ["Ils se saluent", "Ils chantent", "Ils courent"]}, {"q": "Quelle médaille reçoit Arthur ?", "o": ["Le bronze", "L'or", "L'argent"]}]},
{"t": "La forêt en automne", "x": "En automne, la forêt change de couleur. Les feuilles des arbres deviennent jaunes, orange et rouges, puis elles tombent sur le sol. Les écureuils sont très occupés : ils ramassent des noisettes et des glands et les cachent un peu partout pour l'hiver. Parfois, ils oublient leurs cachettes, et une graine devient un jeune arbre. Les hérissons préparent un nid de feuilles pour dormir. Dans les sous-bois, on trouve des champignons de toutes les formes. Attention : il ne faut jamais les manger sans demander à un adulte qui s'y connaît, car certains sont dangereux.", "q": [{"q": "Que cachent les écureuils ?", "o": ["Des noisettes et des glands", "Des cailloux", "Des feuilles"]}, {"q": "Que se passe-t-il quand ils oublient une cachette ?", "o": ["Un jeune arbre pousse", "Le hérisson la mange", "Il pleut"]}, {"q": "Que faut-il faire avec les champignons ?", "o": ["Demander à un adulte", "Les manger tout de suite", "Les jeter dans l'eau"]}]},
{"t": "Le robot de Jade", "x": "Pour la fête de l'école, Jade construit un robot avec des boîtes en carton. Le corps est une grande boîte à chaussures et la tête, une boîte de céréales. Pour les yeux, elle colle deux bouchons de bouteille. Son papa l'aide à installer une petite lampe qui s'allume sur le nez quand on appuie sur un bouton. Jade peint le robot en argent et l'appelle Bip-Bop. Le jour de la fête, tout le monde veut appuyer sur le bouton. Le directeur dit que c'est le robot le plus rigolo de l'école. Jade gagne le prix de l'invention.", "q": [{"q": "Avec quoi Jade fait-elle les yeux ?", "o": ["Des bouchons", "Des boutons", "Des billes"]}, {"q": "Comment s'appelle le robot ?", "o": ["Bip-Bop", "Robi", "Zap"]}, {"q": "Quel prix gagne Jade ?", "o": ["Le prix de l'invention", "Le prix du dessin", "Le prix de la course"]}]},
{"t": "La baleine bleue", "x": "La baleine bleue est le plus grand animal du monde. Elle est encore plus longue qu'un bus scolaire ! Pourtant, elle ne mange que de minuscules crevettes appelées krill. Elle ouvre son immense bouche, avale beaucoup d'eau, puis la filtre à travers des fanons, comme une grande passoire. La baleine n'est pas un poisson : c'est un mammifère. Elle doit remonter à la surface pour respirer. Quand elle souffle par le trou sur sa tête, on voit un grand jet d'eau. Les baleines communiquent entre elles avec des chants que l'on peut entendre très loin sous la mer.", "q": [{"q": "Que mange la baleine bleue ?", "o": ["Du krill", "Des requins", "Des algues"]}, {"q": "Pourquoi remonte-t-elle à la surface ?", "o": ["Pour respirer", "Pour dormir", "Pour jouer"]}, {"q": "Comment les baleines communiquent-elles ?", "o": ["Avec des chants", "Avec des lumières", "Avec des bulles"]}]},
{"t": "Le pique-nique", "x": "Il fait beau, alors la famille de Rayan décide de pique-niquer au bord du lac. Maman prépare des sandwichs au jambon, papa emporte une salade de pâtes, et Rayan choisit les fruits : des abricots et des cerises. Au bord de l'eau, ils étendent une grande nappe à carreaux. Pendant le repas, une cane s'approche avec ses canetons. Rayan voudrait leur donner du pain, mais papa explique que ce n'est pas bon pour eux. Après le repas, Rayan fait des ricochets avec des cailloux plats. Son record : cinq rebonds sur l'eau !", "q": [{"q": "Quels fruits Rayan choisit-il ?", "o": ["Des abricots et des cerises", "Des pommes et des poires", "Des bananes"]}, {"q": "Quel animal s'approche ?", "o": ["Une cane", "Un chien", "Un cygne"]}, {"q": "Combien de rebonds fait son meilleur ricochet ?", "o": ["Cinq", "Deux", "Dix"]}]},
{"t": "Le château fort", "x": "Au Moyen Âge, les seigneurs vivaient dans des châteaux forts. Ces châteaux avaient des murs très épais et de hautes tours pour surveiller les alentours. Tout autour, il y avait souvent un fossé rempli d'eau. Pour entrer, il fallait passer sur le pont-levis, un pont que l'on pouvait relever avec des chaînes en cas d'attaque. Dans la grande salle, on organisait des banquets avec des musiciens. Les chevaliers s'entraînaient dans la cour avec des épées et des boucliers. En Belgique, on peut encore visiter de beaux châteaux, comme celui de Bouillon.", "q": [{"q": "Comment s'appelle le pont que l'on peut relever ?", "o": ["Le pont-levis", "Le pont-tour", "Le pont-roulant"]}, {"q": "Que trouvait-on autour du château ?", "o": ["Un fossé rempli d'eau", "Un parking", "Une plage"]}, {"q": "Quel château peut-on visiter en Belgique ?", "o": ["Celui de Bouillon", "Celui de Paris", "Celui de Rome"]}]},
{"t": "L'arc-en-ciel", "x": "Après la pluie, quand le soleil revient, on peut parfois voir un arc-en-ciel. Pour cela, il faut avoir le soleil dans le dos et la pluie devant soi. La lumière du soleil semble blanche, mais en réalité, elle est faite de plusieurs couleurs. Quand elle traverse les gouttes de pluie, ces couleurs se séparent. On en compte sept : rouge, orange, jaune, vert, bleu, indigo et violet. Le rouge est toujours en haut. Parfois, on a de la chance et on voit même deux arcs-en-ciel l'un au-dessus de l'autre ! On peut aussi en fabriquer un avec un tuyau d'arrosage.", "q": [{"q": "Où doit être le soleil pour voir un arc-en-ciel ?", "o": ["Dans le dos", "Devant soi", "Sous ses pieds"]}, {"q": "Combien de couleurs compte-t-on ?", "o": ["Sept", "Trois", "Dix"]}, {"q": "Quelle couleur est toujours en haut ?", "o": ["Le rouge", "Le bleu", "Le vert"]}]},
{"t": "Le nouvel élève", "x": "Lundi, un nouvel élève arrive dans la classe de Mila. Il s'appelle Kenji et il vient du Japon. Il ne parle pas encore bien le français et il est timide. À la récréation, il reste seul près du mur. Mila va le voir et lui propose de jouer au ballon. Kenji sourit et accepte. Il est très fort pour jongler ! Le lendemain, il apprend à toute la classe à dire bonjour en japonais : « Konnichiwa ». Il leur montre aussi comment plier une feuille pour faire une grue en papier. Très vite, Kenji a plein de copains.", "q": [{"q": "D'où vient Kenji ?", "o": ["Du Japon", "De Chine", "D'Italie"]}, {"q": "Que propose Mila à Kenji ?", "o": ["De jouer au ballon", "De lire un livre", "De faire un dessin"]}, {"q": "Que fabrique-t-il avec une feuille ?", "o": ["Une grue en papier", "Un avion", "Un bateau"]}]},
{"t": "Les fourmis", "x": "Les fourmis sont de tout petits insectes, mais elles sont très fortes : une fourmi peut porter un objet beaucoup plus lourd qu'elle. Elles vivent en groupe dans une fourmilière, sous la terre ou sous une pierre. Dans la fourmilière, il y a des couloirs et de nombreuses salles : une pour la reine, une pour les œufs, une pour la nourriture. Quand une fourmi trouve à manger, elle laisse une trace d'odeur sur le chemin du retour. Les autres fourmis suivent cette odeur pour trouver la nourriture à leur tour. C'est pour cela qu'on les voit souvent marcher en file.", "q": [{"q": "Où vivent les fourmis ?", "o": ["Dans une fourmilière", "Dans une ruche", "Dans un nid"]}, {"q": "Que laisse une fourmi sur son chemin ?", "o": ["Une trace d'odeur", "Des miettes", "Des petits cailloux"]}, {"q": "Pourquoi marchent-elles en file ?", "o": ["Elles suivent l'odeur", "Elles ont peur", "Elles jouent"]}]},
{"t": "La fête foraine", "x": "Ce soir, Léo va à la fête foraine avec son oncle Max. Il y a des lumières partout et une musique joyeuse. D'abord, ils montent dans la grande roue. Tout en haut, Léo voit toute la ville et même sa maison. Ensuite, ils font les autos tamponneuses : bing, bang, boum ! Léo rit tellement qu'il a mal au ventre. Au stand de pêche aux canards, il gagne une peluche en forme de dauphin. Pour finir, son oncle lui achète une barbe à papa rose. Elle est si grande qu'elle colle partout sur son nez !", "q": [{"q": "Avec qui Léo va-t-il à la fête ?", "o": ["Avec son oncle", "Avec sa sœur", "Avec sa maîtresse"]}, {"q": "Que gagne Léo ?", "o": ["Une peluche dauphin", "Un ballon", "Un poisson rouge"]}, {"q": "De quelle couleur est la barbe à papa ?", "o": ["Rose", "Bleue", "Blanche"]}]},
{"t": "Le cœur", "x": "Pose ta main sur ta poitrine, un peu à gauche : tu sens ton cœur battre ? Le cœur est un muscle de la taille de ton poing. Il fonctionne comme une pompe : il envoie le sang dans tout le corps, par des tuyaux appelés vaisseaux sanguins. Le sang transporte l'oxygène et la nourriture dont ton corps a besoin. Quand tu cours ou que tu sautes, ton cœur bat plus vite, car tes muscles ont besoin de plus d'énergie. Quand tu dors, il bat plus lentement. Pour garder un cœur en bonne santé, il faut bouger et manger équilibré.", "q": [{"q": "De quelle taille est le cœur ?", "o": ["De la taille de ton poing", "De la taille d'un ballon", "De la taille d'un petit pois"]}, {"q": "Comment s'appellent les tuyaux du sang ?", "o": ["Les vaisseaux sanguins", "Les os", "Les cheveux"]}, {"q": "Quand le cœur bat-il plus vite ?", "o": ["Quand tu cours", "Quand tu dors", "Quand tu lis"]}]},
{"t": "La sorcière gentille", "x": "Dans une petite maison au bout du village vivait une sorcière nommée Zouzou. Elle avait un chapeau pointu violet et un chat noir appelé Réglisse. Mais Zouzou n'était pas une méchante sorcière : ses potions servaient à faire pousser les fleurs et à guérir les rhumes. Un jour, elle se trompe de bouteille et sa potion transforme Réglisse en chat rose à pois verts ! Réglisse est furieux. Zouzou cherche dans son grand livre de recettes et prépare vite une nouvelle potion. Le lendemain matin, Réglisse est redevenu tout noir… sauf le bout de sa queue, qui est resté rose.", "q": [{"q": "Comment s'appelle le chat ?", "o": ["Réglisse", "Caramel", "Pompon"]}, {"q": "À quoi servent les potions de Zouzou ?", "o": ["À faire pousser les fleurs et guérir", "À faire peur aux enfants", "À faire voler les balais"]}, {"q": "Quelle partie du chat reste rose ?", "o": ["Le bout de la queue", "Les oreilles", "Les pattes"]}]},
{"t": "Le vélo", "x": "Pour son anniversaire, Lina a reçu un vélo vert. Mais elle ne sait pas encore rouler sans les petites roues. Samedi, papa enlève les petites roues et l'emmène sur la place, où le sol est bien plat. Lina met son casque. Papa tient la selle et court à côté d'elle. « Regarde devant toi et pédale ! » dit-il. Au début, le vélo penche à droite, puis à gauche. Lina tombe deux fois, mais elle se relève. Au troisième essai, papa lâche la selle sans le dire. Lina roule toute seule jusqu'au bout de la place ! Quand elle s'en rend compte, elle crie de joie.", "q": [{"q": "De quelle couleur est le vélo ?", "o": ["Vert", "Rouge", "Jaune"]}, {"q": "Combien de fois Lina tombe-t-elle ?", "o": ["Deux fois", "Jamais", "Cinq fois"]}, {"q": "Que fait papa au troisième essai ?", "o": ["Il lâche la selle", "Il remet les petites roues", "Il rentre à la maison"]}]},
{"t": "Le soleil", "x": "Le soleil est une étoile, comme celles que l'on voit la nuit. Il nous paraît plus gros et plus brillant parce qu'il est beaucoup plus proche de nous. C'est une énorme boule de gaz très chaude. Sans le soleil, il n'y aurait pas de vie sur la Terre : il nous donne la lumière et la chaleur, et il aide les plantes à pousser. La Terre tourne autour du soleil en une année. Elle tourne aussi sur elle-même en un jour : c'est pour cela qu'il y a le jour et la nuit. Attention : il ne faut jamais regarder le soleil directement, cela abîme les yeux.", "q": [{"q": "Qu'est-ce que le soleil ?", "o": ["Une étoile", "Une planète", "Une lune"]}, {"q": "En combien de temps la Terre tourne-t-elle autour du soleil ?", "o": ["Une année", "Un jour", "Une semaine"]}, {"q": "Pourquoi ne faut-il pas regarder le soleil ?", "o": ["Cela abîme les yeux", "Cela donne faim", "Cela fait éternuer"]}]},
{"t": "Les crêpes de Mamie", "x": "Le mercredi, Nora va chez Mamie pour faire des crêpes. Mamie verse la farine dans un grand saladier et fait un petit trou au milieu, comme un volcan. Nora y casse trois œufs. Ensuite, elles ajoutent le lait petit à petit en mélangeant avec un fouet pour éviter les grumeaux. Il faut laisser reposer la pâte une heure. Pendant ce temps, Mamie raconte des histoires de quand elle était petite. Enfin, c'est le moment de cuire les crêpes ! Mamie fait sauter la première crêpe très haut… et elle retombe parfaitement dans la poêle. Nora mange la sienne avec du sucre.", "q": [{"q": "Combien d'œufs Nora casse-t-elle ?", "o": ["Trois", "Un", "Six"]}, {"q": "Pourquoi mélange-t-on avec un fouet ?", "o": ["Pour éviter les grumeaux", "Pour faire du bruit", "Pour refroidir la pâte"]}, {"q": "Avec quoi Nora mange-t-elle sa crêpe ?", "o": ["Du sucre", "Du fromage", "De la confiture"]}]},
{"t": "Les grenouilles", "x": "Au printemps, dans la mare, les grenouilles pondent des centaines d'œufs entourés d'une gelée transparente. Quelques jours plus tard, de petits têtards sortent des œufs. Ils ressemblent à des poissons avec une grosse tête et une longue queue. Ils respirent sous l'eau comme les poissons. Petit à petit, des pattes arrière poussent, puis des pattes avant. La queue rétrécit jusqu'à disparaître. Au bout de quelques semaines, le têtard est devenu une petite grenouille qui peut sortir de l'eau et respirer l'air. Elle attrape les insectes avec sa longue langue collante.", "q": [{"q": "Comment s'appellent les bébés grenouilles ?", "o": ["Des têtards", "Des chatons", "Des poussins"]}, {"q": "Quelles pattes poussent en premier ?", "o": ["Les pattes arrière", "Les pattes avant", "Toutes en même temps"]}, {"q": "Avec quoi la grenouille attrape-t-elle les insectes ?", "o": ["Sa langue collante", "Ses pattes", "Sa queue"]}]},
{"t": "La boîte mystère", "x": "En rangeant le grenier, Lucas et sa sœur Alice trouvent une vieille boîte en métal fermée par un cadenas. Sur le couvercle, on peut lire : « Ne pas ouvrir avant 2030 ». Ils descendent la montrer à papa. Papa éclate de rire : c'est une boîte à souvenirs qu'il a remplie quand il avait leur âge ! Il a oublié le code du cadenas, mais il pense que c'est la date de son anniversaire. Ils essaient : le cadenas s'ouvre ! Dedans, il y a une photo de classe, une petite voiture, une lettre et des billes. Alice propose de faire leur propre boîte pour leurs enfants.", "q": [{"q": "Où trouvent-ils la boîte ?", "o": ["Dans le grenier", "Dans le jardin", "À la cave"]}, {"q": "Qui a rempli la boîte ?", "o": ["Papa", "Mamie", "Le voisin"]}, {"q": "Quel est le code du cadenas ?", "o": ["La date d'anniversaire de papa", "1234", "Le numéro de la maison"]}]},
{"t": "Le basket", "x": "Le basket a été inventé il y a plus de cent ans par un professeur de sport. Il voulait un jeu que ses élèves pourraient pratiquer à l'intérieur pendant l'hiver. Au début, les paniers étaient de vrais paniers à pêches, et il fallait monter sur une échelle pour récupérer le ballon à chaque point ! Aujourd'hui, une équipe compte cinq joueurs sur le terrain. On fait avancer le ballon en dribblant, c'est-à-dire en le faisant rebondir avec une main. Un panier vaut deux points, et trois points s'il est marqué de loin, derrière la ligne.", "q": [{"q": "Pourquoi le basket a-t-il été inventé ?", "o": ["Pour jouer à l'intérieur en hiver", "Pour jouer à la plage", "Pour jouer dans l'eau"]}, {"q": "Combien de joueurs par équipe sur le terrain ?", "o": ["Cinq", "Onze", "Deux"]}, {"q": "Que vaut un panier marqué de loin ?", "o": ["Trois points", "Un point", "Dix points"]}]}
);
let LECT = null;
const lectOpts = (q, n) => q.o.map((o, i) => ({ o, ok: i === 0 })).sort((a, b) => ((a.o.length * 7 + n * 3) % 5) - ((b.o.length * 7 + n * 3) % 5));
/* Lecture adaptée à la dyslexie : syllabes en couleurs alternées, lettres muettes en gris */
const SYLC = () => { try { return localStorage.getItem('famille-syl') !== '0'; } catch (e) { return true; } };
const VOY = 'aeiouyàâäéèêëîïôöùûüœæ', INSEP = ['bl', 'cl', 'fl', 'gl', 'pl', 'br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr', 'vr', 'ch', 'ph', 'th', 'gn', 'qu', 'gu'];
function sylCut(w) {
  const lw = w.toLowerCase(), n = lw.length, v = [];
  for (let i = 0; i < n; i++) {
    const c = lw[i], pv = lw[i - 1] || '', nx = lw[i + 1] || ''; let isV = VOY.includes(c);
    if (c === 'y' && VOY.includes(pv) && nx && VOY.includes(nx)) isV = false;
    if (c === 'u' && (pv === 'q' || (pv === 'g' && nx && 'eéèêiîy'.includes(nx)))) isV = false;
    v.push(isV);
  }
  const nuc = [];
  for (let i = 0; i < n;) {
    if (!v[i]) { i++; continue; }
    let j = i + 1;
    while (j < n && v[j] && !'ëïü'.includes(lw[j]) && !(lw[j - 1] === 'é' && lw[j] !== 'e') && !('éè'.includes(lw[j]) && lw[j - 1] !== 'i')) j++;
    nuc.push([i, j]); i = j;
  }
  if (nuc.length < 2) return [w];
  const cut = [0];
  for (let k = 0; k < nuc.length - 1; k++) { const a = nuc[k][1], b = nuc[k + 1][0]; cut.push(b - a <= 1 ? a : INSEP.includes(lw.slice(b - 2, b)) ? b - 2 : b - 1); }
  cut.push(n);
  return cut.slice(0, -1).map((c, i) => w.slice(c, cut[i + 1])).filter(Boolean);
}
function sylHtml(txt, st) {
  return String(txt).split(/([A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+)/).map((seg, idx) => {
    if (idx % 2 === 0) return esc(seg);
    const ps = sylCut(seg);
    return '<span class="w">' + ps.map((s, i) => {
      let h = esc(s);
      if (ps.length > 1 && i === ps.length - 1) { const m = s.match(/^(.*[^aeiouyàâäéèêëîïôöùûüœæ])(e|es)$/i); if (m) h = esc(m[1]) + '<i class="mu">' + esc(m[2]) + '</i>'; }
      return `<span class="s${st.n++ % 2 + 1}">${h}</span>`;
    }).join('') + '</span>';
  }).join('');
}
const lectTxt = txt => SYLC() ? sylHtml(txt, { n: 0 }) : esc(txt);
function say(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .85; const vo = speechSynthesis.getVoices().find(x => /^fr/i.test(x.lang)); if (vo) u.voice = vo; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
/* Histoires de Noël pour Tim : une par jour, du lundi 14 au jeudi 17 décembre (bonne réponse en premier) */
const NOEL = [
  { d: '2026-12-14', t: 'La lettre au Père Noël', x: "Ce soir, Nino s'installe à la table de la cuisine avec une grande feuille et ses crayons de couleur. Il veut écrire sa lettre au Père Noël. Il commence par dire bonjour et demander des nouvelles des rennes. Puis il écrit ce qu'il voudrait : une luge rouge pour glisser sur la colline derrière l'école. Il ajoute une petite phrase pour sa mamie, qui a souvent froid aux mains : des gants bien chauds. Pour finir, Nino dessine un bonhomme de neige avec un chapeau et une écharpe verte. Il plie la lettre en quatre et la glisse dans une enveloppe. Le lendemain matin, avec papa, il la dépose dans la boîte aux lettres jaune au coin de la rue. Sur le chemin du retour, il lève les yeux vers le ciel gris et sourit : il est sûr que le Père Noël lira sa lettre.", q: [{ q: 'De quelle couleur est la luge que Nino demande ?', o: ['Rouge', 'Bleue', 'Verte'] }, { q: 'Que demande Nino pour sa mamie ?', o: ['Des gants', 'Un livre', 'Un chat'] }, { q: 'Qu’est-ce que Nino dessine sur sa lettre ?', o: ['Un bonhomme de neige', 'Un sapin', 'Une maison'] }] },
  { d: '2026-12-15', t: 'Le renne qui avait le hoquet', x: "Au pôle Nord, tout le monde se prépare pour la grande nuit de Noël. Les lutins emballent les cadeaux et les rennes s'entraînent à voler. Mais Flocon, le plus petit des rennes, a un gros problème : il a le hoquet ! Hic ! Chaque fois qu'il essaie de décoller, il fait un bond et retombe dans la neige. Les lutins essaient de l'aider. L'un lui donne un grand verre d'eau. Un autre lui fait peur en criant derrière un sapin. Rien ne marche. Alors le Père Noël arrive avec sa barbe toute blanche. Il raconte une histoire si drôle que Flocon éclate de rire. Il rit, il rit, et tout à coup, le hoquet a disparu ! Flocon s'envole enfin au-dessus des toits, fier comme un roi. Ce soir-là, c'est lui qui tire le traîneau en premier.", q: [{ q: 'Comment s’appelle le petit renne ?', o: ['Flocon', 'Caramel', 'Tonnerre'] }, { q: 'Quel est le problème du petit renne ?', o: ['Il a le hoquet', 'Il a mal au pied', 'Il a perdu son nez'] }, { q: 'Qu’est-ce qui fait partir le hoquet ?', o: ['Une histoire drôle', 'Un verre d’eau', 'Une grosse peur'] }] },
  { d: '2026-12-16', t: 'Le sapin de la famille', x: "Samedi, toute la famille part chercher un sapin. Dans la forêt, Lila choisit le plus beau : il est grand, bien droit et ses aiguilles sentent bon. Papa le porte jusqu'à la voiture et ils rentrent à la maison en chantant. Dans le salon, maman ouvre la grande boîte des décorations. Il y a des boules dorées, des guirlandes qui brillent et de petits anges en bois. Lila accroche les boules en bas, et son grand frère Sam s'occupe du haut. Pendant ce temps, Moustache, le chat, joue avec une boule tombée par terre et la fait rouler sous le canapé. Tout le monde rit. Pour finir, papa soulève Lila dans ses bras. Elle pose doucement l'étoile tout en haut du sapin. Quand on éteint la lumière, les guirlandes clignotent et le salon devient magique.", q: [{ q: 'Que pose Lila tout en haut du sapin ?', o: ['Une étoile', 'Un ange', 'Une boule'] }, { q: 'Qui porte le sapin jusqu’à la voiture ?', o: ['Papa', 'Maman', 'Sam'] }, { q: 'Que fait le chat Moustache ?', o: ['Il joue avec une boule', 'Il dort dans le sapin', 'Il mange une guirlande'] }] },
  { d: '2026-12-17', t: 'La nuit de Noël', x: "C'est la nuit de Noël. Avant d'aller au lit, Tom et sa petite sœur préparent une surprise pour le Père Noël. Ils posent près de la cheminée un verre de lait et trois biscuits au chocolat. Ils ajoutent aussi une carotte pour les rennes, car le voyage est très long. Puis ils montent se coucher, mais Tom n'arrive pas à dormir. Il écoute. Tout à coup, il entend des clochettes sur le toit, puis un petit bruit dans le salon. Il ferme vite les yeux et finit par s'endormir. Au matin, les deux enfants descendent l'escalier en courant. Le verre est vide, il ne reste que des miettes de biscuits, et la carotte a disparu ! Sous le sapin, des paquets brillent avec de jolis rubans. Sur la cheminée, une petite carte dit : Merci pour le goûter ! Joyeux Noël !", q: [{ q: 'Que laissent les enfants pour les rennes ?', o: ['Une carotte', 'Une pomme', 'Du pain'] }, { q: 'Qu’est-ce que Tom entend sur le toit ?', o: ['Des clochettes', 'La pluie', 'Un oiseau'] }, { q: 'Que dit la carte sur la cheminée ?', o: ['Merci pour le goûter', 'À l’année prochaine', 'Bonne nuit'] }] }
];
const LECTFIX = {}; NOEL.forEach(n => { LECTFIX[n.d] = TEXTS.length; TEXTS.push({ t: n.t, x: n.x, q: n.q, fix: 1 }); });/* Une histoire différente à chaque fois : on ne revoit un texte qu'une fois tous les autres lus */
function lectPick(p) {
  const all = S.settings.lect || {}, me = Object.assign({ seen: [] }, all[p]);
  if (me.d === TODAY && TEXTS[me.i] && !me.seen.includes(me.i)) return me.i;
  const fx = LECTFIX[TODAY];
  if (fx != null && !me.seen.includes(fx)) { me.i = fx; me.d = TODAY; S.settings.lect = Object.assign({}, all, { [p]: me }); save(); return fx; }
  let pool = TEXTS.map((x, i) => i).filter(i => !me.seen.includes(i) && !TEXTS[i].fix);
  if (!pool.length) { me.seen = me.seen.filter(i => TEXTS[i] && TEXTS[i].fix); pool = TEXTS.map((x, i) => i).filter(i => i !== me.i && !TEXTS[i].fix); }
  me.i = pool[Math.floor(Math.random() * pool.length)]; me.d = TODAY;
  S.settings.lect = Object.assign({}, all, { [p]: me }); save(); return me.i;
}
function lectSeen(p, i) { const all = S.settings.lect || {}, me = Object.assign({ seen: [] }, all[p]); if (!me.seen.includes(i)) me.seen = me.seen.concat(i); S.settings.lect = Object.assign({}, all, { [p]: me }); }
function lectView() {
  const L = LECT, T = TEXTS[L.i], pc = PEOPLE[L.p].c, on = SYLC();
  const text = `<div class="ltext${on ? ' dys' : ''}">${lectTxt(T.x)}</div>`;
  const tools = `<div class="ltools"><button class="sbtn sm" data-a="lSyl">🎨 Syllabes ${on ? 'en couleur' : 'normales'}</button><button class="sbtn sm" data-a="lSay">🔊 Écouter</button></div>`;
  if (L.step === 'read') return openModal(`<div class="lect" style="--pc:${pc}"><div class="lhead">${J.bookr}<span><small>Ma lecture du jour</small><b>${lectTxt(T.t)}</b></span></div>${tools}${text}<button class="gobtn" data-a="lRead">J’ai fini de lire !</button><button class="sbtn wide" data-a="close">Plus tard</button></div>`);
  const q = T.q[L.step], opts = lectOpts(q, L.step);
  openModal(`<div class="lect" style="--pc:${pc}"><div class="lhead">${J.bookr}<span><small>Question ${L.step + 1} sur ${T.q.length}</small><b class="${on ? 'dys' : ''}">${lectTxt(q.q)}</b></span></div>${tools}
  <div class="lopts">${opts.map(x => `<button class="lopt${on ? ' dys' : ''}${L.bad === x.o ? ' bad' : ''}" data-a="lAns" data-ok="${x.ok ? 1 : 0}" data-o="${esc(x.o)}">${lectTxt(x.o)}</button>`).join('')}</div>
  ${L.bad ? '<p class="lmsg">Presque ! Relis le texte pour trouver 👀</p>' : ''}
  ${L.show || L.bad ? text : '<button class="linkbtn" data-a="lShow">Relire le texte</button>'}</div>`);
}
function openLect(p) { LECT = { p, i: lectPick(p), step: 'read', bad: null, show: false }; lectView(); }
function coinFly(x, y, txt) {
  const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = `${COIN}<b>${txt}</b>`; el.style.left = (x - 30) + 'px'; el.style.top = (y - 30) + 'px'; document.body.appendChild(el); setTimeout(() => el.remove(), 1100);
}
function timParent(k) {
  const c = coinsOf(k);
  return `<div class="row2 sub"><span class="lbl">${COIN.replace('<svg ', '<svg width="20" height="20" ')}Pièces</span><b class="cagmini">${c.into} / ${c.tr.n} · ${esc(c.tr.t)}</b></div>
  <div class="row0 wrapr">${c.ready ? `<button class="sbtn sm pri" data-a="starGiven" data-p="${k}">J’ai donné le trésor</button>` : ''}${c.mil.filter(m => m.ok && !m.given).map(m => `<button class="sbtn sm pri" data-a="tpalGiven" data-p="${k}" data-k="${m.key}">${m.e} ${esc(m.t)} · donné ✓</button>`).join('')}<button class="sbtn sm" data-a="malus" data-p="${k}">− Retirer des pièces</button><button class="sbtn sm" data-a="zeroAsk" data-p="${k}">↺ Remettre à 0</button><button class="sbtn sm" data-a="tpalSet" data-p="${k}">🎁 Récompenses</button><button class="sbtn sm" data-a="starSet" data-p="${k}">Choisir le trésor</button></div>`;
}
function vKid(p) { return p === 'Tim' ? (KTAB === 'tables' ? vTables(p) : vTim(p)) : KTAB === 'plan' ? vLiamCal(p) : vLiam(p); }
/* ---------- Agenda de Liam (Liam ou un parent peut ajouter des événements) ---------- */
let LCAL = { m: null, d: null };
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
function vLiamCal(p) {
  const m = LCAL.m || TODAY.slice(0, 7), sel = LCAL.d || TODAY, [y, mo] = m.split('-').map(Number);
  const lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7, nd = new Date(y, mo, 0).getDate();
  const evOn = d => S.events.filter(e => e.date === d && (e.who === p || e.who === 'Famille')).sort(byT);
  const prevM = iso(new Date(y, mo - 2, 1)).slice(0, 7), nextM = iso(new Date(y, mo, 1)).slice(0, 7);
  let cells = '<span class="cd e"></span>'.repeat(lead);
  for (let k = 1; k <= nd; k++) { const d = `${m}-${pad(k)}`, ne = evOn(d).length;
    cells += `<button class="cd${d === TODAY ? ' td' : ''}${d === sel ? ' on' : ''}${isOff(p, d) ? ' off' : ''}" data-a="lCal" data-d="${d}"><b>${k}</b><i>${'<u class="de"></u>'.repeat(Math.min(3, ne))}</i></button>`; }
  const evs = evOn(sel), canDel = e => !isKid() || e.lc;
  return `<section class="card lcal" style="--pc:${PEOPLE[p].c}"><div class="cnav"><button class="sbtn sm" data-a="lCal" data-m="${prevM}" data-d="${prevM}-01" aria-label="Mois précédent">◀</button><h3>${MOIS[mo - 1]} ${y}</h3><button class="sbtn sm" data-a="lCal" data-m="${nextM}" data-d="${nextM}-01" aria-label="Mois suivant">▶</button></div>
  <div class="cgrid">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="ch">${x}</span>`).join('')}${cells}</div>
  <p class="clegend"><span><u class="de"></u> événement</span></p></section>
  <section class="card"><h3>${hi(J.cal)}${esc(fmtDL(sel))}${isOff(p, sel) ? ' · congé 🎉' : ''}</h3>
  ${evs.map(e => `<div class="lev"><span class="ltm">${e.time ? fmtT(e.time) : 'Journée'}</span><div><b>${esc(e.title)}</b>${e.place ? `<small>${esc(e.place)}</small>` : ''}<small>${e.who === 'Famille' ? 'Toute la famille' : ''}${e.by ? (e.who === 'Famille' ? ' · ' : '') + 'Ajouté par ' + esc(e.by) : ''}</small></div>${canDel(e) ? `<button class="xbtn" data-a="lEvDel" data-id="${esc(e.id)}" aria-label="Supprimer">✕</button>` : ''}</div>`).join('')}
  ${evs.length ? '' : '<p class="empty">Rien de prévu ce jour-là.</p>'}
  <button class="addbig" data-a="lEvAdd" data-p="${p}" data-d="${sel}">＋ Ajouter un événement</button></section>`;
}
function lEvSheet(p, d) {
  openModal(`<form class="f" data-f="lev" data-p="${p}" style="--pc:${PEOPLE[p].c}"><h2>Nouvel événement</h2>
  <label>Quoi ?<input name="t" required autocomplete="off" placeholder="ex. anniversaire de Tom, match de basket"></label>
  <label>Date<input type="date" name="d" value="${d || TODAY}" required></label>
  <label>Heure <small>(facultatif)</small><input type="time" name="h"></label>
  <label>Où ? <small>(facultatif)</small><input name="o" autocomplete="off"></label>
  <div class="lbl">Pour qui ?</div><div class="chips pick">${[[p, 'Pour ' + p], ['Famille', 'Toute la famille']].map(([v, l], i) => `<label class="chip"><input type="radio" name="w" value="${v}"${i ? '' : ' checked'}>${l}</label>`).join('')}</div>
  <div class="row"><button class="sbtn pri">Ajouter</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
}
function heroLite(p) {
  const g = progOf(p), c = cagOf(p), r = c.r, pc = Math.round(c.into / r.seuil * 100);
  return `<section class="hero lite" style="--pc:${PEOPLE[p].c}"><div class="pthead">${J.coin}<div><b>${c.into}<small> / ${r.seuil} points</small></b><small class="rew">Récompense : ${eur(r.euros)}</small></div></div>
  <div class="xpbar big"><i style="width:${pc}%"></i></div><small class="xpt">Encore <b>${r.seuil - c.into} points</b> avant tes ${eur(r.euros)}</small>
  ${c.toGive ? `<div class="won">${J.coin}<b>${eur(c.toGive)} gagnés !</b><small>Montre ça à Papa ou Maman 😉</small></div>` : ''}
  <div class="chiprow"><span class="chipx">${J.flame}<b>${g.streak}</b> j d’affilée</span><button class="chipx" data-a="badges" data-p="${p}">${J.trophy}<b>${g.got}/${g.badges.length}</b> badges</button><button class="chipx" data-a="hwTime" data-p="${p}">${J.clock}<b>${hwOf(p) || 'congé'}</b></button></div></section>`;
}
function hwBanner(p) {
  const t = hwOf(p), n = nowHM(), open = devOpen(p), theo = S.tasks.some(x => isTheo(x) && x.who === p && x.due === TODAY && !x.z);
  if (n < t || n > '21:30' || (!open.length && theo)) return '';
  return `<section class="card hwb">${J.clock}<span class="ttx"><b>C’est l’heure des devoirs !</b><small>${open.length ? 'Prochaine étape : ' + esc(open[0].steps[nextStep(open[0])].t) : 'Il reste la relecture maths'}</small></span>${open.length ? `<button class="claim" data-a="devGo" data-id="${esc(open[0].id)}">Go</button>` : `<button class="claim" data-a="theoDone" data-p="${p}">+${cagRules(p).theo}</button>`}</section>`;
}
function photoCard(p) {
  const done = ((S.settings.photoDay || {})[p]) === TODAY;
  return `<section class="card theo photo${done ? ' ok' : ''}">${J.camera}<span class="ttx"><b>Photo du journal de classe</b><small>${done ? 'Faite aujourd’hui ✓' : 'Chaque jour, photographie ta page : je crée tes devoirs'}</small></span>${done ? `<label class="sbtn sm again">Refaire<input type="file" accept="image/*" capture="environment" class="phin" data-p="${p}" hidden></label>` : `<label class="claim cam">📸<input type="file" accept="image/*" capture="environment" class="phin" data-p="${p}" hidden></label>`}</section>`;
}

/* ---------- Liam : un seul écran, façon jeu ---------- */
const CHEERS = ['Énorme ! 🔥', 'Machine ! 💪', 'Trop fort ! 🚀', 'Boom ! 💥', 'Légende ! 🏆', 'Bien joué ! ⚡', 'Inarrêtable ! 🎯', 'Propre ! 😎'];
const TIMC = ['😄 Super !', '🤩 Génial !', '🥳 Bravo !', '😎 Trop fort !', '🙌 Youpi !', '🤗 Bien joué !', '🦸 Héros !', '🎉 Yes !'];
const timCheer = () => TIMC[Math.floor(Math.random() * TIMC.length)];
const cheer = () => CHEERS[Math.floor(Math.random() * CHEERS.length)];
let AC = null;
function ding(n) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t0 = AC.currentTime + .01; [988, 1319, 1568].slice(0, n || 2).forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = t0 + i * .09; o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .18); }); } catch (e) {}
}
function boom(x, y, txt, big) {
  try { navigator.vibrate && navigator.vibrate(big ? [30, 40, 80] : 35); } catch (e) {}
  ding(big ? 3 : 2);
  const cols = ['#FFD23F', '#FF5F1F', '#2BC48A', '#2EC5F0', '#8B5CF6', '#FF6FB5'], n = big ? 70 : 28, box = document.createElement('div');
  box.className = 'boom' + (big ? ' big' : ''); box.style.left = x + 'px'; box.style.top = y + 'px';
  for (let i = 0; i < n; i++) { const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = (big ? 120 : 60) + Math.random() * (big ? 170 : 80); s.style.setProperty('--x', Math.cos(a) * d + 'px'); s.style.setProperty('--y', (Math.sin(a) * d - 50) + 'px'); s.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); s.style.background = cols[i % cols.length]; s.style.animationDelay = (Math.random() * .08) + 's'; box.appendChild(s); }
  if (txt) { const b = document.createElement('b'); b.textContent = txt; box.appendChild(b); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 1500);
}
/* Confettis à l'ouverture quand un contrôle a rapporté des points (une seule fois par note et par appareil) */
function feteNotes(p) {
  const K = 'famille-fete-' + p, r = cagRules(p), ns = S.tasks.filter(t => isNote(t) && t.who === p && !t.z && notePts(t, r) > 0);
  let seen = null; try { seen = JSON.parse(localStorage.getItem(K)); } catch (e) {}
  if (!Array.isArray(seen)) { try { localStorage.setItem(K, JSON.stringify(ns.map(t => t.id))); } catch (e) {} return; }
  const nw = ns.filter(t => !seen.includes(t.id)); if (!nw.length || view() !== 'liam' || KTAB !== 'home') return;
  try { localStorage.setItem(K, JSON.stringify(seen.concat(nw.map(t => t.id)).slice(-200))); } catch (e) {}
  const pts = nw.reduce((s, t) => s + notePts(t, r), 0), t0 = nw[0];
  boom(innerWidth / 2, innerHeight / 2.4, '+' + pts + ' points 🎉', true);
  setTimeout(() => boom(innerWidth / 4, innerHeight / 3, '', true), 350); setTimeout(() => boom(innerWidth * 3 / 4, innerHeight / 3, '', true), 700);
  toast(nw.length > 1 ? `Bravo ! ${nw.length} contrôles réussis : +${pts} points 🏆` : `Bravo ! Contrôle de ${t0.subj} : ${t0.score}/${t0.max} → +${pts} points 🏆`);
}
const centerOf = el => { const r = el ? el.getBoundingClientRect() : null; return r ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2]; };
const photoToday = p => ((S.settings.photoDay || {})[p]) === TODAY;
const perfectDay = p => photoToday(p) && S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z) && !S.tasks.some(t => isDev(t) && t.who === p && !t.done && t.due <= addD(TODAY, 1));
const PALDEF = [{ f: .25, t: 'Choisir le dessert', e: '🍨' }, { f: .5, t: 'Se coucher 15 min plus tard', e: '🌙' }, { f: .75, t: '30 min d’écran en plus', e: '🎮' }];
function palOf(p) {
  const c = cagOf(p), cus = ((S.settings.pal || {})[p]) || {}, given = ((S.settings.palGiven || {})[p]) || [], cyc = Math.floor(c.pts / c.r.seuil);
  return PALDEF.map((d, i) => { const at = Math.round(c.r.seuil * d.f), key = cyc + ':' + i, t = (cus[i] && cus[i].t) || d.t, e = (cus[i] && cus[i].e) || d.e; return { i, at, key, t, e, ok: c.into >= at, given: given.includes(key) }; });
}
const palKeys = p => palOf(p).filter(x => x.ok).map(x => x.key).join(',');
function gainFx(p, x, y, pts, w0, pf0, pk0) {
  if (pk0 != null) { const nw = palOf(p).filter(z => z.ok && !pk0.split(',').includes(z.key)).pop(); if (nw && cagOf(p).won === w0) { boom(x, y, '+' + pts); setTimeout(() => { boom(innerWidth / 2, innerHeight / 2.5, nw.e + ' Débloqué !', true); openModal(`<div class="focus" style="--pc:${PEOPLE[p].c}"><div class="bigcash">${nw.e}</div><p class="small">${nw.at} points atteints</p><h2>Tu as débloqué : ${esc(nw.t)} !</h2><p class="small">Montre ça à Papa ou Maman 🎉</p><button class="gobtn" data-a="close">Trop bien !</button></div>`); }, 500); return; } }

  boom(x, y, '+' + pts);
  const c = cagOf(p);
  if (c.won > w0) setTimeout(() => { boom(innerWidth / 2, innerHeight / 2.5, eur(c.r.euros) + ' !', true); openModal(`<div class="focus" style="--pc:${PEOPLE[p].c}"><div class="bigcash">💶</div><h2>Tu as gagné ${eur(c.r.euros)} !</h2><p class="small">${c.r.seuil} points atteints. Va montrer ça à Papa ou Maman 🎉</p><button class="gobtn" data-a="close">Yesss !</button></div>`); }, 500);
  else if (!pf0 && perfectDay(p)) setTimeout(() => boom(innerWidth / 2, innerHeight / 2.5, 'Journée parfaite ! 🔥', true), 650);
}
const lastPhoto = p => S.tasks.filter(t => t.kind === 'jphoto' && t.who === p && t.img).sort((a, b) => a.due < b.due ? 1 : -1)[0] || null;
async function keepPhoto(file, p) {
  let img = '';
  try { const bm = await createImageBitmap(file), k = Math.min(1, 1100 / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); img = c.toDataURL('image/jpeg', 0.6); } catch (e) {}
  S.settings.photoDay = Object.assign({}, S.settings.photoDay, { [p]: TODAY });
  S.tasks = S.tasks.filter(t => !(t.kind === 'jphoto' && t.who === p && (t.due === TODAY || diffD(t.due, TODAY) > 5)));
  if (img) S.tasks.push({ id: uid(), kind: 'jphoto', who: p, due: TODAY, img, done: true, label: 'Photo du journal' });
  save(); render();
}

const MOTS = [['🦁', 'Tu as du courage. Commencer, c’est déjà gagner.'], ['🚀', 'Ton cerveau va vite. C’est une force.'], ['🧠', 'Tu as plein d’idées. Le monde en a besoin.'], ['💪', 'Chaque petit pas compte. Aujourd’hui aussi.'], ['🎯', 'Une chose à la fois. Tu sais faire.'], ['⚡', 'Ton énergie, c’est ton super-pouvoir.'], ['🏀', 'Comme au sport : on rate, on recommence, on progresse.'], ['🌟', 'On est fiers de toi. Pas seulement des points.'], ['🔥', 'Tu n’abandonnes pas. C’est rare.'], ['😎', 'Tu es drôle, malin et unique.'], ['🧗', 'Pas besoin d’être parfait. Juste d’essayer.'], ['🛡️', 'Une journée difficile ne dit rien de ce que tu vaux.'], ['🎮', 'Chaque devoir fini = un niveau passé.'], ['🌈', 'Ta curiosité t’emmènera loin.'], ['🤝', 'Tu peux toujours demander de l’aide. C’est malin.'], ['⏱️', '10 minutes de concentration, c’est déjà énorme.'], ['🏆', 'Hier tu as avancé. Aujourd’hui tu peux encore.'], ['💡', 'Tu comprends des choses autrement. C’est une richesse.'], ['❤️', 'On t’aime, devoirs faits ou pas.'], ['🐺', 'Tu es plus fort que tu ne le crois.'], ['🎸', 'Ton rythme est le tien. Il est bien.'], ['🌱', 'Tu grandis un peu chaque jour.'], ['🥇', 'Être régulier, c’est ça les champions.'], ['🧩', 'Les choses difficiles deviennent faciles à force.']];
function motCard(p) {
  const m = (S.settings.mot || {})[p], own = m && m.d === TODAY && m.t, k = Math.floor((pISO(TODAY) - new Date(2026, 0, 1)) / 864e5) % MOTS.length, [e, t] = MOTS[(k + MOTS.length) % MOTS.length];
  return `<section class="mot">${own ? `<span class="me">💌</span><span><small>Mot de ${esc(m.by || 'Maman')}</small><b>${esc(m.t)}</b></span>` : `<span class="me">${e}</span><span><small>Message du jour</small><b>${t}</b></span>`}</section>`;
}

/* ---------- Jeu du jour (récompense, ne rapporte pas de points) ---------- */
/* 15 jeux, un différent chaque jour (time : durée en secondes, 0 = jusqu'à la fin de la partie) */
const GAMES = [
  { k: 'bulles', t: 'Papier bulle', e: '🫧', d: 'Éclate un max de bulles en 20 secondes' },
  { k: 'blocs', t: 'Pluie de blocs', e: '🧱', d: 'Range les blocs qui tombent pour faire des lignes', time: 0 },
  { k: 'taupe', t: 'Tape la taupe', e: '🐹', d: 'Tape les taupes… mais pas le chat !' },
  { k: 'memory', t: 'Memory des animaux', e: '🐼', d: 'Retrouve les paires d’animaux', time: 60 },
  { k: 'attrape', t: 'Attrape les fruits', e: '🧺', d: 'Attrape les fruits, évite les bombes', time: 30 },
  { k: 'calcul', t: 'Calcul éclair', e: '➕', d: 'Trouve la bonne réponse le plus vite possible', time: 30 },
  { k: 'saut', t: 'Kangourou sauteur', e: '🦘', d: 'Saute par-dessus les cactus et les rochers', time: 0 },
  { k: 'intrus', t: 'Trouve l’intrus', e: '🔍', d: 'Un dessin est différent : trouve-le !', time: 30 },
  { k: 'ballons', t: 'Ballons fous', e: '🎈', d: 'Éclate les ballons avant qu’ils s’envolent' },
  { k: 'labyrinthe', t: 'Labyrinthe', e: '🐭', d: 'Guide la souris jusqu’au fromage', time: 60 },
  { k: 'casse', t: 'Casse-briques', e: '🏓', d: 'Casse toutes les briques avec la balle', time: 0 },
  { k: 'chiffres', t: 'Chiffres en ordre', e: '🔢', d: 'Touche les nombres dans l’ordre : 1, 2, 3…', time: 40 },
  { k: 'serpent', t: 'Ver gourmand', e: '🐛', d: 'Mange les pommes sans te mordre la queue', time: 0 },
  { k: 'morpion', t: 'Morpion', e: '❌', d: 'Aligne 3 croix avant l’ordinateur', time: 60 },
  { k: 'taquin', t: 'Taquin', e: '🧩', d: 'Remets les nombres dans l’ordre', time: 90 }];
/* Jeu imposé pour certains jours (sinon un jeu différent chaque jour) */
const GAMEFIX = { '2026-12-14': 'blocs' };
const gameOfDay = () => (GAMEFIX[TODAY] && GAMES.find(g => g.k === GAMEFIX[TODAY])) || GAMES[((Math.floor((pISO(TODAY) - new Date(2026, 0, 1)) / 864e5)) % GAMES.length + GAMES.length) % GAMES.length];
const gameOpen = p => isOff(p) || (p === 'Tim' ? ['dev', 'lect'].every(k => S.tasks.some(t => isHab(t) && t.who === p && t.k === k && t.due === TODAY && !t.z)) : photoToday(p) && S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z));
const gameHint = p => p === 'Tim' ? 'Fais tes devoirs et ta lecture pour le débloquer' : 'Fais la photo et la relecture maths pour le débloquer';
const bestOf = (p, k) => { try { return +localStorage.getItem('famille-best-' + p + '-' + k) || 0; } catch (e) { return 0; } };
function gameCard(p) {
  const g = gameOfDay(), ok = gameOpen(p), best = bestOf(p, g.k);
  const need = p === 'Tim' ? [['✏️', 'dev'], ['📖', 'lect']].map(([e, k]) => [e, S.tasks.some(t => isHab(t) && t.who === p && t.k === k && t.due === TODAY && !t.z)]) : [['📸', photoToday(p)], ['📐', S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z)]];
  return `<button class="arcade${ok ? ' on' : ''}" data-a="${ok ? 'game' : 'gameLock'}" data-p="${p}"><span class="ascreen"><span class="ae">${g.e}</span><span class="atx"><small>🕹️ JEU DU JOUR</small><b>${g.t}</b><small>${ok ? (best ? '🏆 Record : ' + best : g.d) : 'Débloque-le :'}</small>${ok ? '' : `<span class="alock">${need.map(([e, d]) => `<i class="${d ? 'ok' : ''}">${e}${d ? '✓' : ''}</i>`).join('')}<i>🔒</i></span>`}</span>${ok ? '<span class="aplay">▶ JOUER</span>' : ''}</span></button>`;
}
function blip(f1, f2, d, type, vol) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime + .005, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(vol || .15, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) {}
}
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
const rnd = n => Math.floor(Math.random() * n), mix = a => a.map(v => [Math.random(), v]).sort((u, w) => u[0] - w[0]).map(z => z[1]);
const rr = (x, X, Y, w, h, r) => { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); x.fill(); };
const DIRK = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' };
const GM = {};
/* Pluie de blocs : des pièces de 4 carrés tombent, on les tourne pour remplir des lignes */
GM.blocs = G => {
  const C = 10, R = 18, SH = [[[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 1, 0], [0, 1, 1]]];
  const COL = ['#2EC5F0', '#FFD23F', '#B57BFF', '#FF9F40', '#4F7CFF', '#2BC48A', '#FF5F7E'];
  const pad = G.pad(k => mv(k), [['L', '◀'], ['U', '⟳'], ['D', '▼'], ['R', '▶'], ['S', '⤓']]);
  const [aw, ah] = G.size(), cs = Math.max(12, Math.floor(Math.min(aw / C, ah / R))), x = G.canvas(C * cs, R * cs);
  const B = Array.from({ length: R }, () => Array(C).fill(0));
  let m = null, px = 0, py = 0, ci = 0, acc = 0, lines = 0, nx = rnd(7);
  const fits = (mm, ox, oy) => mm.every((r, j) => r.every((v, i) => !v || (ox + i >= 0 && ox + i < C && oy + j < R && (oy + j < 0 || !B[oy + j][ox + i]))));
  const spawn = () => { ci = nx; nx = rnd(7); m = SH[ci].map(r => r.slice()); px = Math.floor((C - m[0].length) / 2); py = 0; if (!fits(m, px, py)) { m = null; G.end(); } };
  const lock = () => {
    m.forEach((r, j) => r.forEach((v, i) => { if (v && py + j >= 0) B[py + j][px + i] = ci + 1; }));
    let n = 0; for (let j = R - 1; j >= 0; j--) if (B[j].every(Boolean)) { B.splice(j, 1); B.unshift(Array(C).fill(0)); n++; j++; }
    G.add(1 + [0, 10, 25, 45, 70][n]);
    if (n) { lines += n; blip(500, 1400, .25, 'sine', .2); buzz(30); G.hit(pad, ['Ligne !', 'Double !', 'Triple !', 'SUPER !'][n - 1]); } else blip(200, 120, .06, 'square', .08);
    spawn();
  };
  const mv = k => {
    if (!G.on() || !m) return;
    if (k === 'L' && fits(m, px - 1, py)) px--;
    else if (k === 'R' && fits(m, px + 1, py)) px++;
    else if (k === 'D') { if (fits(m, px, py + 1)) py++; else lock(); acc = 0; }
    else if (k === 'S') { while (fits(m, px, py + 1)) py++; lock(); acc = 0; }
    else if (k === 'U') { const r = m[0].map((_, i) => m.map(row => row[i]).reverse()); for (const d of [0, -1, 1, -2, 2]) if (fits(r, px + d, py)) { m = r; px += d; break; } }
    draw();
  };
  const cell = (X, Y, c, a) => { x.globalAlpha = a || 1; x.fillStyle = c; rr(x, X * cs + 1, Y * cs + 1, cs - 2, cs - 2, cs * .28); x.fillStyle = 'rgba(255,255,255,.4)'; rr(x, X * cs + cs * .2, Y * cs + cs * .16, cs * .34, cs * .16, cs * .08); x.globalAlpha = 1; };
  const draw = () => {
    x.fillStyle = '#1b1240'; x.fillRect(0, 0, C * cs, R * cs); x.strokeStyle = 'rgba(255,255,255,.07)';
    for (let i = 1; i < C; i++) { x.beginPath(); x.moveTo(i * cs, 0); x.lineTo(i * cs, R * cs); x.stroke(); }
    B.forEach((r, j) => r.forEach((v, i) => { if (v) cell(i, j, COL[v - 1]); }));
    if (!m) return; let gy = py; while (fits(m, px, gy + 1)) gy++;
    m.forEach((r, j) => r.forEach((v, i) => { if (v) { cell(px + i, gy + j, COL[ci], .25); cell(px + i, py + j, COL[ci]); } }));
  };
  G.key(k => { const d = k === ' ' ? 'S' : DIRK[k]; if (d) mv(d); return !!d; });
  spawn(); draw();
  G.loop(dt => { acc += dt; if (acc >= Math.max(140, 750 - lines * 25)) { acc = 0; if (!m) return; if (fits(m, px, py + 1)) py++; else lock(); draw(); } });
};
/* Memory : retrouver les paires */
GM.memory = G => {
  const AN = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐰', '🐯', '🐨', '🐷', '🐮'];
  let first = null, busy = false, found = 0;
  const deal = () => { const a = mix(AN).slice(0, 8); found = 0; G.area.innerHTML = '<div class="mem">' + mix(a.concat(a)).map(e => `<button class="mc" data-e="${e}"><span>${e}</span></button>`).join('') + '</div>'; };
  G.area.addEventListener('pointerdown', e => {
    const c = e.target.closest('.mc'); if (!c || busy || !G.on() || c.classList.contains('up')) return;
    c.classList.add('up'); blip(600, 900, .08, 'sine', .12);
    if (!first) { first = c; return; }
    if (first.dataset.e === c.dataset.e) { first.classList.add('ok'); c.classList.add('ok'); first = null; G.add(5); G.hit(c, '+5'); buzz(15); if (++found === 8) { G.add(10); G.hit(c, 'Bravo ! +10'); busy = true; G.later(() => { busy = false; deal(); }, 800); } }
    else { busy = true; const a = first; first = null; blip(300, 150, .15, 'triangle', .1); G.later(() => { a.classList.remove('up'); c.classList.remove('up'); busy = false; }, 750); }
  });
  deal();
};
/* Attrape les fruits avec le panier */
GM.attrape = G => {
  const A = G.area; A.innerHTML = '<div class="basket">🧺</div>';
  const bk = A.firstChild; let bx = A.clientWidth / 2, items = [], acc = 0, t = 0;
  const place = () => { bx = Math.max(34, Math.min(A.clientWidth - 34, bx)); bk.style.left = bx + 'px'; };
  const follow = e => { bx = e.clientX - A.getBoundingClientRect().left; place(); };
  A.addEventListener('pointermove', follow); A.addEventListener('pointerdown', follow);
  G.key(k => { if (k === 'ArrowLeft' || k === 'ArrowRight') { bx += k === 'ArrowLeft' ? -45 : 45; place(); return true; } return false; });
  place();
  G.loop(dt => {
    t += dt; acc += dt; const W = A.clientWidth, H = A.clientHeight;
    if (acc > Math.max(330, 750 - t / 60)) { acc = 0; const r = Math.random(), e = r < .15 ? '💣' : r < .22 ? '⭐' : ['🍎', '🍓', '🍌', '🍇', '🍒', '🍐', '🍊'][rnd(7)], el = document.createElement('div'); el.className = 'fall'; el.textContent = e; A.appendChild(el); items.push({ el, e, x: 24 + Math.random() * (W - 48), y: -40, v: 150 + Math.random() * 90 + t / 400 }); }
    items = items.filter(it => {
      it.y += it.v * dt / 1000; it.el.style.transform = `translate(${it.x - 22}px,${it.y}px)`;
      if (it.y > H - 120 && it.y < H - 55 && Math.abs(it.x - bx) < 48) {
        if (it.e === '💣') { G.add(-3); G.hit(it.el, 'Boum ! −3'); buzz([40, 40, 40]); blip(200, 60, .3, 'sawtooth', .12); }
        else if (it.e === '⭐') { G.add(5); G.hit(it.el, '+5 ⭐'); blip(1200, 2400, .25, 'sine', .14); }
        else { G.add(1); blip(700, 1200, .08, 'square', .08); }
        it.el.remove(); return false;
      }
      if (it.y > H) { it.el.remove(); return false; } return true;
    });
  });
};
/* Calcul éclair */
GM.calcul = G => {
  let lvl = 0;
  const next = () => {
    const big = lvl > 6 ? 20 : 10, minus = lvl > 2 && Math.random() < .35; let a = 1 + rnd(big), b = 1 + rnd(big); if (minus && b > a) [a, b] = [b, a];
    const r = minus ? a - b : a + b, o = new Set([r]); while (o.size < 3) { const w = r + rnd(7) - 3; if (w >= 0) o.add(w); }
    G.area.innerHTML = `<div class="calc"><div class="cq">${a} ${minus ? '−' : '+'} ${b} = ?</div><div class="copts">${mix([...o]).map(v => `<button data-ok="${v === r ? 1 : 0}">${v}</button>`).join('')}</div></div>`;
  };
  G.area.addEventListener('pointerdown', e => { const b = e.target.closest('.copts button'); if (!b || !G.on() || b.classList.contains('no')) return; if (b.dataset.ok === '1') { G.add(1); lvl++; blip(700, 1400, .12, 'sine', .15); G.hit(b, '✓'); next(); } else { b.classList.add('no'); buzz(60); blip(250, 120, .2, 'sawtooth', .1); } });
  next();
};
/* Kangourou sauteur : sauter par-dessus les obstacles (3 vies) */
GM.saut = G => {
  const [aw, ah] = G.size(), W = aw, H = Math.min(ah, 420), x = G.canvas(W, H), gr = H - 46;
  let y = 0, vy = 0, obs = [], t = 0, next = 1200, lives = 3, inv = 0;
  const jump = () => { if (G.on() && y === 0) { vy = 640; blip(400, 900, .12, 'sine', .12); } };
  G.area.addEventListener('pointerdown', jump); G.key(k => { if (k === ' ' || k === 'ArrowUp') { jump(); return true; } return false; });
  G.loop(dt => {
    const s = dt / 1000, speed = 250 + Math.min(330, t / 180); t += dt;
    if (y > 0 || vy > 0) { vy -= 1900 * s; y = Math.max(0, y + vy * s); if (y === 0) vy = 0; }
    next -= dt; if (next <= 0) { obs.push({ x: W + 30, e: Math.random() < .5 ? '🌵' : '🪨', p: false }); next = 650 + Math.random() * 900 - Math.min(250, t / 120); }
    obs.forEach(o => { o.x -= speed * s; });
    inv -= dt;
    for (const o of obs) {
      if (inv <= 0 && Math.abs(o.x - 70) < 30 && y < 36) { lives--; inv = 1200; buzz([40, 30, 40]); blip(300, 80, .3, 'sawtooth', .12); if (!lives) return G.end(); }
      if (!o.p && o.x < 40) { o.p = true; G.add(1); }
    }
    obs = obs.filter(o => o.x > -40);
    const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#8EDBFF'); sky.addColorStop(1, '#FFE9B8'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
    x.fillStyle = '#E0A45A'; x.fillRect(0, gr, W, H - gr); x.fillStyle = '#C9873F'; for (let i = 0; i < W + 40; i += 40) x.fillRect((i - (t * speed / 1000) % 40), gr + 8, 18, 4);
    x.textAlign = 'center'; x.textBaseline = 'bottom'; x.font = '40px serif';
    obs.forEach(o => x.fillText(o.e, o.x, gr + 4));
    if (inv <= 0 || Math.floor(t / 100) % 2) { x.font = '52px serif'; x.fillText('🦘', 70, gr + 4 - y); }
    x.font = '22px serif'; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText('❤️'.repeat(lives), 10, 10);
    if (t < 2500) { x.fillStyle = '#5a3b00'; x.font = 'bold 18px sans-serif'; x.textAlign = 'center'; x.fillText('Touche l’écran (ou Espace) pour sauter', W / 2, 44); }
  });
};
/* Trouve l'intrus */
GM.intrus = G => {
  const PR = [['🐶', '🐱'], ['🍎', '🍅'], ['😀', '😎'], ['🚗', '🚕'], ['🐸', '🐢'], ['⭐', '🌙'], ['🍩', '🍪'], ['🐟', '🐠'], ['🌻', '🌷'], ['⚽', '🏀'], ['🐝', '🐞'], ['🍓', '🍒']];
  let lvl = 0;
  const next = () => { const n = Math.min(6, 3 + Math.floor(lvl / 2)), [a, b] = PR[rnd(PR.length)], k = rnd(n * n), sw = Math.random() < .5; G.area.innerHTML = `<div class="intr" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => `<button data-ok="${i === k ? 1 : 0}">${(i === k) !== sw ? a : b}</button>`).join('')}</div>`; };
  G.area.addEventListener('pointerdown', e => { const b = e.target.closest('.intr button'); if (!b || !G.on()) return; if (b.dataset.ok === '1') { G.add(1); lvl++; G.hit(b, 'Trouvé !'); blip(600, 1500, .15, 'sine', .15); next(); } else { buzz(60); blip(250, 120, .2, 'sawtooth', .1); G.hit(b, 'Non !'); } });
  next();
};
/* Labyrinthe : de plus en plus grand */
GM.labyrinthe = G => {
  let n = 6, mz, pos, x = null;
  const gen = () => {
    const seen = Array.from({ length: n }, () => Array(n).fill(false)), w = Array.from({ length: n }, () => Array.from({ length: n }, () => ({ R: 1, D: 1 }))), st = [[0, 0]]; seen[0][0] = true;
    while (st.length) { const [cx, cy] = st[st.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !seen[b][a]);
      if (!nb.length) { st.pop(); continue; } const [a, b, dx, dy] = nb[rnd(nb.length)];
      if (dx === 1) w[cy][cx].R = 0; if (dx === -1) w[b][a].R = 0; if (dy === 1) w[cy][cx].D = 0; if (dy === -1) w[b][a].D = 0; seen[b][a] = true; st.push([a, b]); }
    return w;
  };
  const can = ([cx, cy], d) => d === 'R' ? cx < n - 1 && !mz[cy][cx].R : d === 'L' ? cx > 0 && !mz[cy][cx - 1].R : d === 'D' ? cy < n - 1 && !mz[cy][cx].D : cy > 0 && !mz[cy - 1][cx].D;
  let cs = 0;
  const draw = () => {
    x.fillStyle = '#FFF6DD'; x.fillRect(0, 0, n * cs, n * cs); x.strokeStyle = '#7A4B1E'; x.lineWidth = Math.max(3, cs / 9); x.lineCap = 'round'; x.beginPath();
    x.moveTo(1, 1); x.lineTo(n * cs - 1, 1); x.moveTo(1, 1); x.lineTo(1, n * cs - 1);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (mz[j][i].R) { x.moveTo((i + 1) * cs - 1, j * cs); x.lineTo((i + 1) * cs - 1, (j + 1) * cs); } if (mz[j][i].D) { x.moveTo(i * cs, (j + 1) * cs - 1); x.lineTo((i + 1) * cs, (j + 1) * cs - 1); } }
    x.stroke(); x.font = Math.floor(cs * .68) + 'px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('🧀', (n - .5) * cs, (n - .5) * cs); x.fillText('🐭', (pos[0] + .5) * cs, (pos[1] + .5) * cs);
  };
  const setup = () => { G.area.querySelectorAll('.gbox').forEach(b => b.remove()); mz = gen(); pos = [0, 0]; const [aw, ah] = G.size(); cs = Math.floor(Math.min(aw, ah) / n); x = G.canvas(n * cs, n * cs); draw(); };
  const mv = d => { if (!G.on() || !mz || !can(pos, d)) return; pos = [pos[0] + (d === 'R') - (d === 'L'), pos[1] + (d === 'D') - (d === 'U')]; blip(500, 600, .04, 'sine', .06); draw(); if (pos[0] === n - 1 && pos[1] === n - 1) { G.add(5); blip(600, 1800, .3, 'sine', .18); G.hit(x.canvas, 'Miam ! +5'); mz = null; n = Math.min(14, n + 1); G.later(setup, 350); } };
  G.pad(mv, [['L', '◀'], ['U', '▲'], ['D', '▼'], ['R', '▶']]);
  G.key(k => { if (DIRK[k]) { mv(DIRK[k]); return true; } return false; }); G.swipe(mv);
  setup();
};
/* Casse-briques (3 vies) */
GM.casse = G => {
  const A = G.area, [aw, ah] = G.size(), W = Math.min(aw, 480), H = Math.min(ah, 640), x = G.canvas(W, H), cv = x.canvas;
  const COLS = 7, ROWS = 5, bw = (W - 20) / COLS, bh = 20, COL = ['#FF5F7E', '#FF9F40', '#FFD23F', '#2BC48A', '#2EC5F0'];
  let pxp = W / 2, pw = Math.max(70, W / 5), bricks = [], ball = null, lives = 3, lvl = 0, held = true;
  const build = () => { bricks = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) bricks.push({ x: 10 + c * bw, y: 44 + r * (bh + 6), a: 1, c: COL[r] }); };
  const reset = () => { ball = { x: pxp, y: H - 40, vx: 0, vy: 0, r: 9 }; held = true; };
  const launch = () => { if (held && G.on()) { held = false; const sp = 330 + lvl * 40; ball.vx = sp * (Math.random() < .5 ? -.55 : .55); ball.vy = -sp * .83; } };
  const follow = e => { const r = cv.getBoundingClientRect(); pxp = Math.max(pw / 2, Math.min(W - pw / 2, e.clientX - r.left)); };
  A.addEventListener('pointermove', follow); A.addEventListener('pointerdown', e => { follow(e); launch(); });
  G.key(k => { if (k === 'ArrowLeft' || k === 'ArrowRight') { pxp = Math.max(pw / 2, Math.min(W - pw / 2, pxp + (k === 'ArrowLeft' ? -36 : 36))); return true; } if (k === ' ' || k === 'ArrowUp') { launch(); return true; } return false; });
  build(); reset();
  G.loop(dt => {
    const s = dt / 1000;
    if (held) { ball.x = pxp; ball.y = H - 40; }
    else {
      ball.x += ball.vx * s; ball.y += ball.vy * s;
      if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); } if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); } if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
      if (ball.vy > 0 && ball.y + ball.r >= H - 30 && ball.y + ball.r <= H - 12 && Math.abs(ball.x - pxp) < pw / 2 + ball.r) { const sp = Math.hypot(ball.vx, ball.vy), k = (ball.x - pxp) / (pw / 2); ball.vx = sp * k * .75; ball.vy = -Math.sqrt(Math.max(sp * sp - ball.vx * ball.vx, sp * sp * .3)); blip(500, 700, .05, 'square', .08); }
      if (ball.y > H + 20) { lives--; buzz([40, 30, 40]); blip(300, 80, .3, 'sawtooth', .12); if (!lives) return G.end(); reset(); }
      for (const b of bricks) if (b.a && ball.x + ball.r > b.x && ball.x - ball.r < b.x + bw - 4 && ball.y + ball.r > b.y && ball.y - ball.r < b.y + bh) { b.a = 0; ball.vy = -ball.vy; G.add(1); blip(800 + rnd(400), 300, .08, 'triangle', .12); break; }
      if (!bricks.some(b => b.a)) { lvl++; G.add(10); G.hit(cv, 'Niveau ' + (lvl + 1) + ' !'); build(); reset(); }
    }
    x.fillStyle = '#16213E'; x.fillRect(0, 0, W, H);
    bricks.forEach(b => { if (b.a) { x.fillStyle = b.c; rr(x, b.x, b.y, bw - 4, bh, 6); } });
    x.fillStyle = '#fff'; rr(x, pxp - pw / 2, H - 28, pw, 12, 6);
    x.fillStyle = '#FFD23F'; x.beginPath(); x.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); x.fill();
    x.font = '18px serif'; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText('❤️'.repeat(lives), 8, 10);
    if (held) { x.fillStyle = '#fff'; x.font = 'bold 17px sans-serif'; x.textAlign = 'center'; x.fillText('Touche pour lancer la balle', W / 2, H / 2 + 40); }
  });
};
/* Chiffres en ordre */
GM.chiffres = G => {
  let n = 9, want = 1, rounds = 0; const CC = ['#FF5F7E', '#FFB703', '#2EC5F0', '#8B5CF6', '#2BC48A', '#FF9F40'];
  const deal = () => { want = 1; G.area.innerHTML = `<div class="numw"><p class="nwant">Touche le <b>1</b></p><div class="nums" style="--n:${Math.round(Math.sqrt(n))}">${mix(Array.from({ length: n }, (_, i) => i + 1)).map(v => `<button data-v="${v}" style="--c:${CC[v % CC.length]}">${v}</button>`).join('')}</div></div>`; };
  G.area.addEventListener('pointerdown', e => {
    const b = e.target.closest('.nums button'); if (!b || !G.on() || b.classList.contains('ok')) return;
    if (+b.dataset.v === want) { b.classList.add('ok'); G.add(1); blip(400 + want * 50, 900 + want * 50, .08, 'sine', .12); want++; const w = G.area.querySelector('.nwant b'); if (w) w.textContent = want;
      if (want > n) { G.add(5); G.hit(b, 'Bravo ! +5'); rounds++; if (rounds % 2 === 0 && n < 25) n = n === 9 ? 16 : 25; G.later(deal, 450); } }
    else { b.classList.add('no'); buzz(60); setTimeout(() => b.classList.remove('no'), 300); }
  });
  deal();
};
/* Ver gourmand : traverse les bords, ne pas se mordre */
GM.serpent = G => {
  const N = 15, D = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
  let sn = [[7, 7], [6, 7], [5, 7]], dir = [1, 0], nd = [1, 0], food = [11, 7], acc = 0, step = 240;
  const turn = k => { const d = D[k]; if (d && !(d[0] === -dir[0] && d[1] === -dir[1])) nd = d; };
  G.pad(turn, [['L', '◀'], ['U', '▲'], ['D', '▼'], ['R', '▶']]);
  const [aw, ah] = G.size(), cs = Math.floor(Math.min(aw, ah) / N), x = G.canvas(N * cs, N * cs);
  const place = () => { do food = [rnd(N), rnd(N)]; while (sn.some(([a, b]) => a === food[0] && b === food[1])); };
  const draw = () => {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { x.fillStyle = (i + j) % 2 ? '#8FD16A' : '#9BDA74'; x.fillRect(i * cs, j * cs, cs, cs); }
    x.font = Math.floor(cs * .85) + 'px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🍎', (food[0] + .5) * cs, (food[1] + .55) * cs);
    sn.forEach(([a, b], i) => { x.fillStyle = i ? (i % 2 ? '#E85D9A' : '#F37BB0') : '#C93C7D'; x.beginPath(); x.arc((a + .5) * cs, (b + .5) * cs, cs * (i ? .45 : .52), 0, Math.PI * 2); x.fill(); });
    const [hx, hy] = sn[0]; x.fillStyle = '#fff'; [[-.18, -.12], [.18, -.12]].forEach(([ox, oy]) => { x.beginPath(); x.arc((hx + .5 + ox) * cs, (hy + .5 + oy) * cs, cs * .12, 0, Math.PI * 2); x.fill(); });
  };
  G.key(k => { if (DIRK[k]) { turn(DIRK[k]); return true; } return false; }); G.swipe(turn);
  draw();
  G.loop(dt => {
    acc += dt; if (acc < step) return; acc = 0; dir = nd;
    const h = [(sn[0][0] + dir[0] + N) % N, (sn[0][1] + dir[1] + N) % N];
    if (sn.slice(0, -1).some(([a, b]) => a === h[0] && b === h[1])) { buzz([40, 30, 40]); blip(300, 80, .3, 'sawtooth', .12); return G.end(); }
    sn.unshift(h); if (h[0] === food[0] && h[1] === food[1]) { G.add(1); blip(600, 1300, .1, 'sine', .14); step = Math.max(110, step - 6); place(); } else sn.pop();
    draw();
  });
};
/* Morpion contre l'ordinateur */
GM.morpion = G => {
  const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  let b = [], over = false;
  const win = s => L.some(l => l.every(i => b[i] === s));
  const draw = msg => { G.area.innerHTML = `<div class="ttt"><p>${msg}</p><div class="tttg">${b.map((v, i) => `<button data-i="${i}">${v}</button>`).join('')}</div></div>`; };
  const deal = () => { b = Array(9).fill(''); over = false; draw('À toi ! Tu joues les ❌'); };
  const ai = () => { const free = b.map((v, i) => v ? -1 : i).filter(i => i >= 0), tryW = s => free.find(i => { b[i] = s; const w = win(s); b[i] = ''; return w; });
    let m = tryW('⭕'); if (m == null && Math.random() < .75) m = tryW('❌'); if (m == null && !b[4]) m = 4; if (m == null) m = free[rnd(free.length)]; b[m] = '⭕'; };
  const fin = (msg, pts) => { over = true; if (pts) G.add(pts); draw(msg); G.later(deal, 1400); };
  G.area.addEventListener('pointerdown', e => {
    const c = e.target.closest('.tttg button'); if (!c || over || !G.on() || b[+c.dataset.i]) return;
    b[+c.dataset.i] = '❌'; blip(600, 900, .08, 'sine', .12);
    if (win('❌')) { blip(500, 1600, .3, 'sine', .18); return fin('Gagné ! 🎉 +5', 5); }
    if (b.every(Boolean)) return fin('Égalité ! +1', 1);
    ai(); if (win('⭕')) { blip(300, 120, .25, 'triangle', .1); return fin('L’ordinateur a gagné 🙃', 0); }
    if (b.every(Boolean)) return fin('Égalité ! +1', 1);
    draw('À toi !');
  });
  deal();
};
/* Taquin 3×3 */
GM.taquin = G => {
  let t = [], solved = 0;
  const nbr = e => [e - 3, e + 3, e % 3 ? e - 1 : -1, e % 3 < 2 ? e + 1 : -1].filter(i => i >= 0 && i < 9);
  const done = () => t.every((v, i) => v === (i + 1) % 9);
  const draw = () => { G.area.innerHTML = `<div class="tq"><div class="tqg">${t.map((v, i) => `<button data-i="${i}" class="${v ? '' : 'e'}">${v || ''}</button>`).join('')}</div><p>Remets 1 2 3 … 8 dans l’ordre</p></div>`; };
  const deal = () => { t = [1, 2, 3, 4, 5, 6, 7, 8, 0]; let e = 8, prev = -1; for (let k = 0; k < 16 + solved * 8; k++) { const nb = nbr(e).filter(i => i !== prev), i = nb[rnd(nb.length)]; t[e] = t[i]; t[i] = 0; prev = e; e = i; } if (done()) return deal(); draw(); };
  const tap = i => { const e = t.indexOf(0); if (!G.on() || !nbr(e).includes(i)) return; t[e] = t[i]; t[i] = 0; blip(500, 700, .05, 'square', .07); draw(); if (done()) { solved++; G.add(10); G.hit(G.area.querySelector('.tqg'), 'Bravo ! +10'); G.later(deal, 900); } };
  G.area.addEventListener('pointerdown', e => { const c = e.target.closest('.tqg button'); if (c) tap(+c.dataset.i); });
  G.key(k => { const e = t.indexOf(0), m = { ArrowLeft: e % 3 < 2 ? e + 1 : -1, ArrowRight: e % 3 ? e - 1 : -1, ArrowUp: e + 3 < 9 ? e + 3 : -1, ArrowDown: e - 3 }[k]; if (m == null) return false; if (m >= 0) tap(m); return true; });
  deal();
};
/* ---------- Tim : mes tables de multiplication (un jeu différent chaque jour) ---------- */
const TXGAMES = [
  { k: 'tx-quiz', t: 'Quiz éclair', e: '⚡', d: 'Choisis la bonne réponse, le plus vite possible', time: 60 },
  { k: 'tx-vf', t: 'Vrai ou faux ?', e: '✅', d: 'Le calcul est-il juste ? Réponds vite !', time: 45 },
  { k: 'tx-trou', t: 'Le nombre caché', e: '🕵️', d: 'Trouve le nombre qui manque : 4 × ? = 28', time: 60 },
  { k: 'tx-bulles', t: 'Bulles de la table', e: '🫧', d: 'Éclate seulement les résultats de ta table', time: 40 },
  { k: 'tx-memory', t: 'Memory des tables', e: '🃏', d: 'Retrouve les paires : 3 × 4 va avec 12', time: 0 },
  { k: 'tx-clavier', t: 'Course des réponses', e: '🏎️', d: 'Tape la réponse sur le clavier', time: 60 },
  { k: 'tx-escalier', t: 'L’escalier de la table', e: '🪜', d: 'Monte les 10 marches de ta table dans l’ordre', time: 0 }].map(g => Object.assign(g, { tx: 1 }));
const txOfDay = () => TXGAMES[((Math.floor((pISO(TODAY) - new Date(2026, 0, 1)) / 864e5)) % TXGAMES.length + TXGAMES.length) % TXGAMES.length];
const tabSel = p => { const s = ((S.settings.tables || {})[p]) || [2, 3, 4, 5, 10]; return s.filter(n => n >= 1 && n <= 10); };
const tabDoneToday = p => ((S.settings.tabDone || {})[p] || {})[TODAY];
function tabDone(p, sc) { const all = Object.assign({}, S.settings.tabDone), me = Object.assign({}, all[p]); if (!(me[TODAY] >= sc)) { me[TODAY] = sc; Object.keys(me).sort().slice(0, -60).forEach(k => delete me[k]); all[p] = me; S.settings.tabDone = all; save(); } }
function vTables(p) {
  const g = txOfDay(), sel = tabSel(p), best = bestOf(p, g.k), done = tabDoneToday(p);
  const days = Object.keys(((S.settings.tabDone || {})[p]) || {}).length;
  return `<section class="card ttab" style="--pc:${PEOPLE[p].c}"><h3>✖️ Mes tables</h3>
  <p class="small">Touche les tables que tu veux travailler :</p>
  <div class="tchips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button class="tch${sel.includes(n) ? ' on' : ''}" data-a="txSel" data-n="${n}">${n}</button>`).join('')}</div>
  <p class="small">Tu travailles : ${sel.map(n => 'la table de ' + n).join(', ')}</p></section>
  <button class="arcade on txg" data-a="txPlay" data-p="${p}"><span class="ascreen"><span class="ae">${g.e}</span><span class="atx"><small>✖️ JEU DES TABLES DU JOUR</small><b>${esc(g.t)}</b><small>${done != null ? '✓ Joué aujourd’hui · ' + done + ' points' : g.d}${best ? ' · 🏆 Record : ' + best : ''}</small></span><span class="aplay">▶ JOUER</span></span></button>
  <section class="card ttab"><h3>📖 Revoir une table</h3><p class="small">Touche un nombre pour lire la table (et l’écouter 🔊)</p>
  <div class="tchips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button class="tch see" data-a="txSee" data-n="${n}">${n}</button>`).join('')}</div>
  ${days ? `<p class="small">🔥 Tu as joué aux tables ${days} jour${days > 1 ? 's' : ''}. Bravo !</p>` : ''}</section>`;
}
function txSheet(n) {
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<button class="trow" data-a="txSay" data-t="${n} fois ${i}, ${n * i}"><span>${n} × ${i}</span><b>= ${n * i}</b><i>🔊</i></button>`).join('');
  openModal(`<div class="tsheet" style="--pc:${PEOPLE.Tim.c}"><h2>La table de ${n}</h2><div class="trows">${rows}</div><button class="sbtn wide" data-a="close">Fermer</button></div>`);
}
/* Outils communs aux jeux des tables */
const txPick = G => { const s = tabSel(G.p); return [s[rnd(s.length)], 1 + rnd(10)]; };
const txWrong = (a, b, n) => { const r = a * b, c = new Set([r]); [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, r + 1, r - 1, r + 2, r + 10, r - 10].forEach(v => { if (v > 0 && c.size < n) c.add(v); }); while (c.size < n) c.add(r + c.size * 3); return mix([...c]); };
const txGood = (G, el, txt) => { G.add(1); blip(700, 1400, .12, 'sine', .18); buzz(12); G.hit(el, txt || ['Bravo !', 'Super !', 'Oui !', 'Top !'][rnd(4)]); };
const txBad = (G, el, txt) => { blip(260, 120, .2, 'square', .1); buzz([30, 30, 30]); G.hit(el, txt); el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); };
GM['tx-quiz'] = G => {
  const next = () => { const [a, b] = txPick(G); G.area.innerHTML = `<div class="tx"><div class="txq">${a} × ${b} = ?</div><div class="txo">${txWrong(a, b, 4).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div></div>`; G.area.onclick = e => { const bt = e.target.closest('[data-v]'); if (!bt || !G.on()) return; if (+bt.dataset.v === a * b) { txGood(G, bt); G.area.onclick = null; G.later(next, 350); } else txBad(G, bt, a + ' × ' + b + ' = ' + a * b); }; };
  next();
};
GM['tx-vf'] = G => {
  const next = () => { const [a, b] = txPick(G), ok = Math.random() < .5, sh = ok ? a * b : txWrong(a, b, 3).find(v => v !== a * b); G.area.innerHTML = `<div class="tx"><div class="txq">${a} × ${b} = ${sh}</div><div class="txo vf"><button data-v="1" class="vt">✔ Vrai</button><button data-v="0" class="vx">✖ Faux</button></div></div>`; G.area.onclick = e => { const bt = e.target.closest('[data-v]'); if (!bt || !G.on()) return; G.area.onclick = null; if ((bt.dataset.v === '1') === ok) txGood(G, bt); else txBad(G, bt, a + ' × ' + b + ' = ' + a * b); G.later(next, ok === (bt.dataset.v === '1') ? 300 : 900); }; };
  next();
};
GM['tx-trou'] = G => {
  const next = () => { const [a, b] = txPick(G), lft = Math.random() < .5; G.area.innerHTML = `<div class="tx"><div class="txq">${lft ? '?' : a} × ${lft ? b : '?'} = ${a * b}</div><div class="txo">${mix([lft ? a : b].concat(mix([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(v => v !== (lft ? a : b))).slice(0, 3))).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div></div>`; G.area.onclick = e => { const bt = e.target.closest('[data-v]'); if (!bt || !G.on()) return; if (+bt.dataset.v === (lft ? a : b)) { txGood(G, bt); G.area.onclick = null; G.later(next, 350); } else txBad(G, bt, a + ' × ' + b + ' = ' + a * b); }; };
  next();
};
GM['tx-bulles'] = G => {
  const s = tabSel(G.p), n = s[rnd(s.length)], res = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => n * i);
  G.area.innerHTML = `<div class="txh">Éclate les résultats de la <b>table de ${n}</b> !</div><div class="txb"></div>`;
  const box = G.area.querySelector('.txb');
  G.every(() => { const good = Math.random() < .6, v = good ? res[rnd(10)] : (() => { let x; do { x = 1 + rnd(n * 10 + 5); } while (x % n === 0 && x <= n * 10); return x; })(); const bb = document.createElement('button'); bb.className = 'txbub'; bb.textContent = v; bb.dataset.ok = good ? '1' : ''; bb.style.left = (4 + rnd(76)) + '%'; bb.style.animationDuration = (5 + Math.random() * 2) + 's'; bb.addEventListener('animationend', () => bb.remove()); box.appendChild(bb); }, 750);
  box.addEventListener('pointerdown', e => { const bb = e.target.closest('.txbub'); if (!bb || !G.on() || bb.classList.contains('pop')) return; bb.classList.add('pop'); if (bb.dataset.ok) txGood(G, bb, '+1'); else { G.add(-1); txBad(G, bb, bb.textContent + ' n’est pas dans la table de ' + n); } setTimeout(() => bb.remove(), 200); });
};
GM['tx-memory'] = G => {
  const used = new Set(), pairs = []; while (pairs.length < 6) { const [a, b] = txPick(G); if (used.has(a * b)) continue; used.add(a * b); pairs.push([a, b]); }
  const cards = mix(pairs.flatMap(([a, b], i) => [{ i, t: a + ' × ' + b }, { i, t: String(a * b) }]));
  G.area.innerHTML = `<div class="txm">${cards.map((c, j) => `<button class="txc" data-i="${c.i}" data-j="${j}"><span>${c.t}</span></button>`).join('')}</div>`;
  let open = [], found = 0, t0 = Date.now(), lock = false;
  G.area.addEventListener('click', e => { const c = e.target.closest('.txc'); if (!c || lock || !G.on() || c.classList.contains('up') || c.classList.contains('ok')) return; c.classList.add('up'); blip(600, 700, .05, 'sine', .1); open.push(c);
    if (open.length === 2) { const [x, y] = open; open = []; if (x.dataset.i === y.dataset.i) { x.classList.add('ok'); y.classList.add('ok'); found++; txGood(G, y, '+1'); if (found === pairs.length) { G.add(Math.max(0, 10 - Math.floor((Date.now() - t0) / 10000))); G.later(G.end, 700); } } else { lock = true; setTimeout(() => { x.classList.remove('up'); y.classList.remove('up'); lock = false; }, 900); } } });
};
GM['tx-clavier'] = G => {
  let a, b, v = '';
  G.area.innerHTML = `<div class="tx"><div class="txq"></div><div class="txin"></div><div class="txk">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>`;
  const q = G.area.querySelector('.txq'), inp = G.area.querySelector('.txin');
  const next = () => { [a, b] = txPick(G); v = ''; q.textContent = a + ' × ' + b + ' = ?'; inp.textContent = '…'; };
  const ok = () => { if (!v) return; if (+v === a * b) { txGood(G, inp); next(); } else { txBad(G, inp, a + ' × ' + b + ' = ' + a * b); v = ''; inp.textContent = '…'; } };
  G.area.querySelector('.txk').addEventListener('pointerdown', e => { const k = e.target.closest('[data-k]'); if (!k || !G.on()) return; e.preventDefault(); const c = k.dataset.k; if (c === 'OK') return ok(); if (c === '⌫') v = v.slice(0, -1); else if (v.length < 3) v += c; inp.textContent = v || '…'; blip(500, 520, .03, 'sine', .06); if (v && +v === a * b) ok(); });
  G.key(k => { if (/^\d$/.test(k) && v.length < 3) { v += k; inp.textContent = v; if (+v === a * b) ok(); return true; } if (k === 'Backspace') { v = v.slice(0, -1); inp.textContent = v || '…'; return true; } if (k === 'Enter') { ok(); return true; } return false; });
  next();
};
GM['tx-escalier'] = G => {
  const s = tabSel(G.p), n = s[rnd(s.length)]; let i = 1, err = 0;
  const draw = () => { G.area.innerHTML = `<div class="tx"><div class="txh">La table de <b>${n}</b> · marche ${i} / 10</div><div class="txst">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => `<i class="${k < i ? 'ok' : k === i ? 'cur' : ''}" style="height:${10 + k * 8}%">${k < i ? n * k : ''}</i>`).join('')}</div><div class="txq">${n} × ${i} = ?</div><div class="txo">${txWrong(n, i, 4).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div></div>`; };
  G.area.addEventListener('click', e => { const bt = e.target.closest('[data-v]'); if (!bt || !G.on()) return; if (+bt.dataset.v === n * i) { G.add(2); blip(500 + i * 80, 900 + i * 80, .15, 'sine', .18); buzz(12); i++; if (i > 10) { G.add(Math.max(0, 10 - err * 2)); boom(innerWidth / 2, innerHeight / 3, '🏁 En haut !', true); G.later(G.end, 900); } else draw(); } else { err++; txBad(G, bt, n + ' × ' + i + ' = ' + n * i); } });
  draw();
};function playGame(p, gx) {
  const g = gx || gameOfDay(), T = g.time == null ? 20 : g.time, ov = document.createElement('div');
  ov.className = 'gov g-' + g.k; ov.style.setProperty('--pc', PEOPLE[p].c);
  ov.innerHTML = `<div class="ghead"><span class="gsc">${g.e} <b id="gsc">0</b></span>${T ? `<span class="gtm">⏱ <b id="gtm">${T}</b></span>` : `<span class="gtm gname">${esc(g.t)}</span>`}<button class="gx" aria-label="Quitter">✕</button></div><div class="garea" id="garea"></div>`;
  document.body.appendChild(ov);
  const area = ov.querySelector('#garea'), scEl = ov.querySelector('#gsc'), tmEl = ov.querySelector('#gtm');
  let sc = 0, tl = T, alive = true, sp = null, ti = null; const subs = [];
  const add = n => { sc = Math.max(0, sc + n); scEl.textContent = sc; scEl.classList.remove('bump'); void scEl.offsetWidth; scEl.classList.add('bump'); };
  const stop = () => { alive = false; clearInterval(ti); clearInterval(sp); subs.splice(0).forEach(f => { try { f(); } catch (e) {} }); };
  const end = () => {
    if (!alive) return; stop();
    const best = bestOf(p, g.k), rec = sc > best; if (rec) try { localStorage.setItem('famille-best-' + p + '-' + g.k, sc); } catch (e) {}
    if (g.tx) tabDone(p, sc);
    area.innerHTML = `<div class="gend"><div class="gbig">${rec ? '🏆' : sc >= best * .7 ? '😄' : '🙃'}</div><h2>${sc} point${sc > 1 ? 's' : ''} !</h2><p>${rec ? 'Nouveau record !' : 'Ton record : ' + best}</p><button class="gobtn" data-gq="1">Trop bien !</button><button class="sbtn wide" data-gr="1">Rejouer</button></div>`;
    if (rec) boom(innerWidth / 2, innerHeight / 3, '🏆 Record !', true); else ding(2);
  };
  ov.addEventListener('click', e => { if (e.target.closest('.gx') || e.target.closest('[data-gq]')) { stop(); ov.remove(); } else if (e.target.closest('[data-gr]')) { ov.remove(); playGame(p, gx); } });
  const hit = (el, txt) => { const r = el.getBoundingClientRect(), f = document.createElement('div'); f.className = 'gfx'; f.textContent = txt; f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = (r.top + r.height / 2) + 'px'; document.body.appendChild(f); setTimeout(() => f.remove(), 700); };
  if (g.k === 'bulles') {
    const fill = () => { area.innerHTML = '<div class="bwrap">' + Array.from({ length: 35 }, () => '<i class="bub" data-g="b"></i>').join('') + '</div>'; };
    fill();
    area.addEventListener('pointerdown', e => { const b = e.target.closest('.bub'); if (!b || !alive || b.classList.contains('pop')) return; b.classList.add('pop'); add(1); blip(900 + Math.random() * 500, 120, .07, 'triangle', .25); buzz(8); if (!area.querySelector('.bub:not(.pop)')) { blip(500, 1500, .25, 'sine'); add(5); hit(area.querySelector('.bwrap'), '+5 🎉'); setTimeout(() => alive && fill(), 250); } });
  } else if (g.k === 'taupe') {
    area.innerHTML = '<div class="holes">' + Array.from({ length: 9 }, (x, i) => `<div class="hole" data-i="${i}"><span class="mole"></span></div>`).join('') + '</div>';
    const holes = [...area.querySelectorAll('.hole')];
    sp = setInterval(() => { if (!alive) return; const free = holes.filter(h => !h.classList.contains('up')); if (!free.length) return; const h = free[Math.floor(Math.random() * free.length)], cat = Math.random() < .22; h.dataset.c = cat ? '1' : ''; h.firstChild.textContent = cat ? '🐱' : '🐹'; h.classList.add('up'); const sp0 = h.dataset.t = Date.now(); setTimeout(() => { if (h.dataset.t == sp0) h.classList.remove('up', 'hit'); }, Math.max(600, 1100 - sc * 15)); }, 520);
    area.addEventListener('pointerdown', e => { const h = e.target.closest('.hole'); if (!h || !alive || !h.classList.contains('up') || h.classList.contains('hit')) return; h.classList.add('hit'); if (h.dataset.c) { h.firstChild.textContent = '😾'; add(-3); blip(300, 90, .3, 'sawtooth', .12); buzz([40, 40, 40]); hit(h, 'Miaou ! −3'); } else { h.firstChild.textContent = '😵'; add(1); blip(700, 200, .12, 'square', .1); buzz(15); hit(h, ['Bonk !', 'Paf !', 'Boing !', 'Ouille !'][Math.floor(Math.random() * 4)]); } h.dataset.t = Date.now(); setTimeout(() => h.classList.remove('up', 'hit'), 350); });
  } else if (GM[g.k]) {
    const G = { g, p, area, add, end, hit, on: () => alive, score: () => sc,
      every: (fn, ms) => { const id = setInterval(() => alive && fn(), ms); subs.push(() => clearInterval(id)); },
      later: (fn, ms) => { const id = setTimeout(() => alive && fn(), ms); subs.push(() => clearTimeout(id)); },
      loop: fn => { let last = performance.now(); const f = t => { if (!alive) return; fn(Math.min(50, t - last)); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f); },
      key: fn => { const h = e => { if (alive && fn(e.key)) e.preventDefault(); }; addEventListener('keydown', h); subs.push(() => removeEventListener('keydown', h)); },
      swipe: fn => { let s0 = null; area.addEventListener('pointerdown', e => { s0 = [e.clientX, e.clientY]; }); area.addEventListener('pointerup', e => { if (!s0 || !alive) return; const dx = e.clientX - s0[0], dy = e.clientY - s0[1]; s0 = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); }); },
      pad: (fn, keys) => { const d = document.createElement('div'); d.className = 'gpad'; d.innerHTML = keys.map(([k, l]) => `<button data-k="${k}">${l}</button>`).join(''); area.appendChild(d); area.classList.add('haspad'); d.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b && alive) { e.preventDefault(); e.stopPropagation(); fn(b.dataset.k); } }); return d; },
      size: () => [area.clientWidth - 16, area.clientHeight - (area.classList.contains('haspad') ? 104 : 16)],
      canvas: (cw, ch) => { cw = Math.max(60, Math.floor(cw)); ch = Math.max(60, Math.floor(ch)); const cv = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1); cv.width = cw * dpr; cv.height = ch * dpr; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; const x = cv.getContext('2d'); x.scale(dpr, dpr); const box = document.createElement('div'); box.className = 'gbox'; box.appendChild(cv); area.appendChild(box); return x; } };
    GM[g.k](G);
  } else {
    const COLS = ['#FF4D6D', '#FFB703', '#2EC5F0', '#8B5CF6', '#2BC48A', '#FF6FB5'];
    sp = setInterval(() => { if (!alive) return; const b = document.createElement('div'), gold = Math.random() < .08; b.className = 'bal' + (gold ? ' gold' : ''); b.style.left = (5 + Math.random() * 78) + '%'; b.style.setProperty('--c', gold ? '#FFD23F' : COLS[Math.floor(Math.random() * COLS.length)]); b.style.animationDuration = (4.8 - Math.min(1.8, sc * .03) + Math.random()) + 's'; b.innerHTML = gold ? '<span>⭐</span>' : ['😜', '🤪', '😝', '🥸', '😛', '🤡'][Math.floor(Math.random() * 6)].replace(/.*/, m => '<span>' + m + '</span>'); b.addEventListener('animationend', () => b.remove()); area.appendChild(b); }, 430);
    area.addEventListener('pointerdown', e => { const b = e.target.closest('.bal'); if (!b || !alive || b.classList.contains('pop')) return; const gold = b.classList.contains('gold'); b.classList.add('pop'); add(gold ? 5 : 1); blip(gold ? 1200 : 600, gold ? 2400 : 80, gold ? .3 : .09, gold ? 'sine' : 'square', .14); buzz(gold ? [20, 30, 20] : 12); hit(b, gold ? '+5 ⭐' : 'POP !'); setTimeout(() => b.remove(), 180); });
  }
  if (T) ti = setInterval(() => { tl--; tmEl.textContent = tl; if (tl <= 5) tmEl.parentNode.classList.add('hurry'); if (tl <= 0) end(); }, 1000);
}
const GEMO = { pen: '✏️', grade: '📐', book: '📚', star: '⭐', rocket: '🚀', target: '😬' };
const todoEmo = l => /foot|sport|basket|piscine|natation/i.test(l) ? '⚽' : /cartable|sac/i.test(l) ? '🎒' : /linge/i.test(l) ? '🧺' : /chambre/i.test(l) ? '🧹' : /signer|mot|papier/i.test(l) ? '✍️' : '✅';
setInterval(() => { const el = document.querySelector('.countdown'); if (!el) return; const ms = new Date(el.dataset.to) - Date.now(); if (ms <= 0) { boom(innerWidth / 2, innerHeight / 3, '⏰ C’est l’heure !', true); render(); return; } const m = Math.floor(ms / 60000), sec = Math.floor(ms / 1000) % 60; el.querySelector('b').textContent = m + ':' + String(sec).padStart(2, '0'); el.classList.toggle('soon', ms <= 5 * 60000); }, 1000);
const notifOn = () => { try { return Notification.permission === 'granted' && localStorage.getItem('famille-push') === '1'; } catch (e) { return false; } };
function vLiam(p) {
  const c = cagOf(p), r = c.r, pc = Math.min(100, Math.round(c.into / r.seuil * 100)), near = r.seuil - c.into <= 60;
  const ph = photoToday(p), th = S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z);
  const items = S.tasks.filter(t => isDev(t) && t.who === p && (!t.done || t.doneAt === TODAY) && !(t.sess && !t.done && t.due > TODAY) && !sessGone(t)).sort((a, b) => (a.done - b.done) || devUrg(a, b));
  const pal = palOf(p), nextPal = pal.find(x => !x.ok), started = S.tasks.some(t => t.kind === 'start' && t.who === p && t.due === TODAY && !t.z), nowT = nowHM();
  const hwT = hwOf(p), showStart = !started && !!hwT && nowT >= hwT && nowT <= '21:30' && (items.some(t => !t.done) || !th), hwNow = true;
  const open = items.filter(t => !t.done), all = perfectDay(p);
  const todo = S.tasks.filter(t => live(t) && t.kind === 'task' && !isDev(t) && t.who === p && !t.done && t.due >= TODAY && diffD(TODAY, t.due) <= 1);
  const lastM = S.tasks.filter(t => isMalus(t) && t.who === p && diffD(t.due, TODAY) <= 2).sort((a, b) => a.due < b.due ? 1 : -1)[0];
  let h = motCard(p) + `<section class="tim liam" style="--pc:${PEOPLE[p].c}">
  <div class="coins">${J.coin}<b>${c.into}</b><small>/ ${r.seuil} pts</small></div>
  <div class="road"><div class="rbar"><i style="width:${pc}%"></i>${pal.map(x => `<span class="pmark${x.ok ? ' ok' : ''}" style="left:${Math.round(x.at / r.seuil * 100)}%">${x.e}</span>`).join('')}</div><button class="cash${c.toGive ? ' won' : near ? ' near' : ''}" data-a="cagHow" data-p="${p}" aria-label="Comment gagner">💶<b>${eur(r.euros)}</b></button></div>
  <p class="tleft">${c.toGive ? `<b>${eur(c.toGive)} gagnés !</b> Montre ça à Papa ou Maman 🎉` : nextPal ? `Encore <b>${nextPal.at - c.into} points</b> pour ${nextPal.e} ${esc(nextPal.t)}` : `Encore <b>${r.seuil - c.into} points</b> pour tes ${eur(r.euros)}`}</p>${lastM ? `<p class="malus">−${Math.abs(lastM.a)} points${lastM.why ? ' · ' + esc(lastM.why) : ''}</p>` : ''}</section>
`;
  if (isOff(p)) return h + `<section class="card rest">${(v => v ? `<span class="re">🎄</span><span><b>${esc(v[2])} !</b><small>Rien à faire jusqu’au ${esc(fmtDL(v[1]))}. Profite bien, et le jeu du jour est débloqué 🎮</small></span>` : `<span class="re">🎉</span><span><b>Vendredi : congé !</b><small>Rien à faire aujourd’hui. Profite, et le jeu du jour est débloqué 🎮</small></span>`)(vacOf())}</section>` + demainCard(p) + gameCard(p);
  h += `<section class="tlist">
  ${!started && hwT && nowT < hwT && toMin(hwT) - toMin(nowT) <= 60 ? `<div class="countdown" data-to="${TODAY}T${hwOf(p)}:00"><span class="ce">⏰</span><span><small>Devoirs dans</small><b>--:--</b><small>à ${hwOf(p).replace(':', 'h')}</small></span></div>` : ''}
  ${showStart ? `<button class="startbtn${hwNow ? ' now' : ''}" data-a="lStart" data-p="${p}"><span class="se">🚀</span><span><b>Je commence !</b><small>${hwNow ? 'C’est l’heure des devoirs' : 'Lance-toi quand tu veux'}</small></span><i>+${r.start}</i></button>` : ''}
  <label class="htile${ph ? ' done' : ' blink'}">${J.camera}<span>Photo du journal<small>${ph ? 'Faite ✓ · touche pour la refaire' : 'Chaque jour en rentrant'}</small></span>${ph ? '<i class="hok">✓</i>' : '<i class="hc">📸</i>'}<input type="file" accept="image/*" capture="environment" class="phin" data-p="${p}" hidden></label>
  <button class="htile${th ? ' done' : ''}" data-a="${th ? 'noop' : 'theoDone'}" data-p="${p}">${J.calc}<span>Relecture maths<small>${th ? 'Lue aujourd’hui ✓' : 'Relis-la, même 10 minutes'}</small></span>${th ? '<i class="hok">✓</i>' : `<i class="hc">+${r.theo}</i>`}</button>
  ${pISO(TODAY).getDay() === 0 ? (fd => `<button class="htile${fd ? ' done' : ' blink'}" data-a="${fd ? 'noop' : 'fardeDone'}" data-p="${p}">${J.book}<span>Classer mes cours dans la farde<small>${fd ? 'Rangés ✓' : 'Tous les dimanches 📂'}</small></span>${fd ? '<i class="hok">✓</i>' : '<i class="hc">📂</i>'}</button>`)(S.tasks.some(t => t.kind === 'farde' && t.who === p && t.due === TODAY && !t.z)) : ''}
  <div class="lbl lbig">${J.pen}Mes devoirs et leçons${open.length ? ` <b class="nb">${open.length}</b>` : ''}</div>
  ${items.length ? items.map(t => `<button class="htile dv${t.done ? ' done' : ''}" data-a="${t.done ? 'noop' : 'lDone'}" data-id="${esc(t.id)}"><span class="sico">${subI(t.subj)}</span><span>${esc(t.subj)}<small>${t.sess ? `Révision ${t.sess} · ${esc(t.steps[0].t)} · pour ${esc(fmtD(t.exam))}` : `${esc(TYPN[devType(t)])}${t.what && t.what !== t.subj && t.what !== TYPN[devType(t)] ? ' · ' + esc(t.what) : ''} · ${t.done ? 'fait' : esc(devDue(t))}`}</small></span>${t.done ? '<i class="hok">✓</i>' : `<i class="hc">+${ptsFor(t, r)}</i>`}</button>`).join('') : '<p class="empty">Rien de noté. Fais la photo ou écris-les 👇</p>'}
  <button class="addbig" data-a="lAdd" data-p="${p}">＋ Écrire un devoir ou une leçon</button>
  </section>
  <div class="combo${all ? ' on' : ''}"><small>${all ? '🔥 COMBO PARFAIT ! 🔥' : 'Combo du jour'}</small><div class="cbadges">${[['📸', ph, 'Photo'], ['📐', th, 'Relecture'], ['✏️', !open.length, 'Devoirs']].map(([e, ok, l]) => `<span class="cb${ok ? ' ok' : ''}"><i>${e}</i><b>${l}</b></span>`).join('<em>+</em>')}</div></div>`;
  if (Store.cloud && isKid() && !notifOn()) h = `<button class="notifbtn" data-a="kidPush"><span>🔔</span><span><b>Active mes rappels</b><small>Je te préviens 15 min et 5 min avant tes devoirs, puis GO à l’heure pile</small></span></button>` + h;
  const todoAll = S.tasks.filter(t => live(t) && t.kind === 'task' && !isDev(t) && t.who === p && t.due >= TODAY && diffD(TODAY, t.due) <= 1 && (!t.done || t.due === TODAY)).sort((a, b) => (a.done - b.done) || (a.due < b.due ? -1 : 1));
  if (todoAll.length) h += `<div class="lbl lbig">🎒 À préparer</div><section class="tlist">${todoAll.map(t => `<button class="htile dv${t.done ? ' done' : ''}" data-a="${t.done ? 'noop' : 'lTodo'}" data-id="${esc(t.id)}"><span class="temo">${todoEmo(t.label)}</span><span>${esc(t.label.replace(/ de (Liam|Tim)\b/, ''))}<small>${t.done ? 'prêt ✓' : t.due === TODAY ? 'pour aujourd’hui' : 'pour demain'}</small></span>${t.done ? '<i class="hok">✓</i>' : '<i class="hc">👍</i>'}</button>`).join('')}</section>`;
  h += demainCard(p) + gameCard(p);
  return h;
}
/* Ma journée de demain : événements et leçons (révisions, leçons à savoir). Pas l'heure des devoirs ni les devoirs. */
function demainCard(p) {
  const d = addD(TODAY, 1), off = isOff(p, d);
  const evs = S.events.filter(e => e.date === d && (e.who === p || e.who === 'Famille')).sort(byT);
  const rev = S.tasks.filter(t => isDev(t) && t.who === p && !t.done && t.sess && t.due === d);
  const rendre = S.tasks.filter(t => isDev(t) && t.who === p && !t.done && !t.sess && t.due === d && devType(t) !== 'ex');
  const row = (a, b, s) => `<div class="lev"><span class="ltm">${a}</span><div><b>${b}</b>${s ? `<small>${s}</small>` : ''}</div></div>`;
  let x = off ? (vacOf(d) ? row('🎄', 'Vacances', 'Rien à faire') : row('🎉', 'Congé', 'Rien à faire')) : '';
  x += evs.map(e => row(e.time ? fmtT(e.time) : 'Journée', esc(e.title), esc(e.place || (e.who === 'Famille' ? 'Toute la famille' : '')))).join('');
  if (!off && pISO(d).getDay() === 0) x += row('📂', 'Classer mes cours dans la farde', '');
  x += rev.map(t => row('📖', esc(t.subj) + ' · révision ' + esc(t.sess), esc(t.steps[0].t) + ' · pour ' + esc(fmtD(t.exam)))).join('');
  x += rendre.map(t => row('📖', esc(t.subj) + ' · leçon à savoir', esc(t.what && t.what !== t.subj ? t.what : TYPN[devType(t)]) + ' · à étudier aujourd’hui')).join('');
  return `<section class="card demain" style="--pc:${PEOPLE[p].c}"><h3>${hi(J.cal)}Demain · ${esc(fmtDL(d))}</h3>${x || '<p class="empty">Rien de spécial demain.</p>'}<button class="sbtn sm" data-a="lCal" data-m="${d.slice(0, 7)}" data-d="${d}" data-k="plan">Voir dans mon agenda</button></section>`;
}const gainsRow = c => c.gains.length ? `<div class="lbl lbig">🏅 Mes derniers gains</div><div class="gainrow">${c.gains.slice(0, 8).map(x => `<span class="gchip${x.a < 0 ? ' neg' : ''}"><i>${GEMO[x.i] || '⭐'}</i><b>${x.a > 0 ? '+' : ''}${x.a}</b><small>${esc(x.w.split(' · ')[0])}</small></span>`).join('')}</div>` : '';
function lAddSheet(p, fromPhoto) {
  const r = cagRules(p), subs = [...SUBJ.map(x => x[0]), 'Autre'];
  openModal(`<form data-f="ladd" data-p="${p}" class="ladd" style="--pc:${PEOPLE[p].c}"><h2>${fromPhoto ? 'Photo enregistrée ✓' : 'Nouveau'}</h2>${fromPhoto ? '<p class="small">Papa et Maman la voient. Maintenant, écris ce qu’il y a dans ton journal.</p>' : ''}
  <div class="tpick">${['ex', 'learn'].map((t, i) => `<label class="tbtn"><input type="radio" name="type" value="${t}"${i === 0 ? ' checked' : ''}><span>${J[t === 'ex' ? 'pen' : t === 'learn' ? 'bookr' : 'book']}<b>${TYPN[t]}</b><small>+${r[t]} pts</small></span></label>`).join('')}</div>
  <div class="lbl">Matière</div><div class="chips pick">${subs.map((n, i) => `<label class="chip"><input type="radio" name="subj" value="${esc(n)}"${i === 0 ? ' checked' : ''}><span class="sico sm">${subI(n)}</span>${esc(n)}</label>`).join('')}</div>
  <label>C’est quoi ? <small>(facultatif)</small><input name="what" autocomplete="off" placeholder="ex. exercices p. 42"></label>
  <div class="lbl">Pour quand ?</div><div class="chips pick">${[[1, 'Demain'], [2, 'Après-demain'], [7, 'Dans 1 semaine']].map(([n, l], i) => `<label class="chip"><input type="radio" name="dd" value="${addD(TODAY, n)}"${i === 0 ? ' checked' : ''}>${l}</label>`).join('')}</div>
  <label>Ou une date<input type="date" name="due" min="${TODAY}"></label>
  <div class="row"><button class="gobtn">Ajouter</button><button class="sbtn wide" name="more" value="1">Ajouter et en écrire un autre</button><button type="button" class="sbtn wide" data-a="close">Fermer</button></div></form>`);
}
function malusModal(k) {
  const tim = k === 'Tim', u = tim ? 'pièces' : 'points', ch = tim ? [1, 2, 5] : [5, 10, 20];
  openModal(`<h2>Retirer des ${u} · ${esc(k)}</h2><p class="small">${esc(k)} verra le retrait et la raison sur son écran.</p><form class="f" data-f="malus" data-p="${k}"><div class="chips pick">${ch.map((n, i) => `<label class="chip"><input type="radio" name="a" value="${n}"${i === 1 ? ' checked' : ''}>−${n}</label>`).join('')}</div><label>Autre nombre <small>(facultatif)</small><input name="o" type="number" inputmode="numeric" min="1" step="1"></label><label>Pourquoi ?<input name="why" placeholder="${tim ? 'ex. cartable pas préparé' : 'ex. devoir coché mais pas fait'}" required></label><div class="row"><button class="sbtn pri">Retirer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`);
}
function vKidHome(p) {
  const td = S.tasks.filter(t => live(t) && !isDev(t) && !isNote(t) && !isTheo(t) && t.kind !== 'trajet' && t.who === p && t.due >= TODAY && diffD(TODAY, t.due) <= 2).sort((a, b) => a.due < b.due ? -1 : 1);
  return heroLite(p) + hwBanner(p) + photoCard(p) + theoCard(p) + devCard(p) + `<section class="card"><h3>${hi(J.list)}Ma to-do</h3>${td.length ? td.map(t => taskRow(t, { noWho: true, noEv: true })).join('') : '<p class="empty">Rien à préparer. Tranquille.</p>'}</section>` + cagCard(p);
}
const dueRecs = () => S.recs.map(r => ({ ...r, next: addD(r.last, r.weeks * 7) })).filter(r => diffD(TODAY, r.next) <= 21).sort((a, b) => a.next < b.next ? -1 : 1);
const nextB = md => { const y = +TODAY.slice(0, 4); let d = y + '-' + md; if (d < TODAY) d = (y + 1) + '-' + md; return d; };
function header(title, sub, right, chips) { $('#hdr').innerHTML = `<div class="in"><div><h1>${title}</h1><small>${sub} · <span id="sync"></span></small></div><div class="hb">${right}</div></div>${chips ? `<div class="inw">${chips}</div>` : ''}`; setSync(); }
function render() {
  if (!S) return;
  TODAY = iso(new Date());
  const v = view(), kidV = v === 'liam' || v === 'tim', p = kidV ? (v === 'liam' ? 'Liam' : 'Tim') : null, me = moi();
  EV = {}; S.events.forEach(e => EV[e.id] = e);
  document.body.classList.remove('auth');
  document.body.classList.toggle('kid', kidV);
  document.body.classList.toggle('timv', p === 'Tim'); document.body.classList.toggle('hastabs', !!p);
  document.body.classList.toggle('liamv', p === 'Liam');
  $('.top').style.setProperty('--pc', kidV ? PEOPLE[p].c : 'var(--ink)');
  const hr = new Date().getHours(), hello = hr < 18 ? 'Bonjour' : 'Bonsoir';
  const meBtn = `<button class="mebtn" data-a="${Store.cloud ? 'settings' : 'switchMe'}" aria-label="${Store.cloud ? 'Réglages' : 'Changer de personne'}" style="--pc:${PEOPLE[me].c}">${PEOPLE[me].i}</button>`;
  if (kidV) header('Salut ' + p, esc(fmtDL(TODAY)), isKid() ? `<button class="hbtn" data-a="settings" aria-label="Réglages">${I.gear}</button>` : '<a class="hbtn" href="#enfants">Retour</a>');
  else {
    let chips = '';
    if (false) { const nT = S.tasks.filter(t => !t.done && t.kind === 'task' && t.due <= TODAY && t.who === me).length, tm = addD(TODAY, 1), nD = S.tasks.filter(t => !t.done && t.kind === 'trajet' && t.due === tm && t.who === me).length, nE = S.events.filter(e => e.date === tm).length;
      chips = `<div class="hchips"><span>${nT ? nT + ' chose' + (nT > 1 ? 's' : '') + ' pour toi' : 'Rien pour toi'}</span><span>${nD ? nD + ' trajet' + (nD > 1 ? 's' : '') + ' demain' : 'Pas de trajet demain'}</span><span>${nE} activité${nE > 1 ? 's' : ''} demain</span></div>`; }
    header(v === 'jour' ? hello + ' ' + me : VIEWS2[v], esc(fmtDL(TODAY)), `${meBtn}<button class="hbtn" data-a="settings" aria-label="Réglages">${I.gear}</button>`, chips);
  }
  $('#main').innerHTML = kidV ? vKid(p) : ({ jour: vJour, agenda: vAgenda, enfants: vEnfants, plus: vPlus })[v]();
  const al = alerts().filter(t => diffD(TODAY, t.due) <= 7).length;
  if (kidV) $('#tabs').innerHTML = p === 'Tim' ? '<div class="in">' + [['home', 'Ma journée', I.list], ['tables', 'Mes tables', I.calc]].map(([k, l, ico]) => `<button class="${(KTAB === 'tables') === (k === 'tables') ? 'on' : ''}" data-a="ktab" data-p="${k}">${ico}${l}</button>`).join('') + '</div>' : p === 'Liam' ? '<div class="in">' + [['home', 'Mes devoirs', I.list], ['plan', 'Mon agenda', I.cal]].map(([k, l, ico]) => `<button class="${KTAB === k ? 'on' : ''}" data-a="ktab" data-p="${k}" ${KTAB === k ? 'aria-current="page"' : ''}>${ico}${l}</button>`).join('') + '</div>' : '';
  else if (false) $('#tabs').innerHTML = '<div class="in">' + [['home', 'Mes devoirs', I.list], ['plan', 'Mon planning', I.cal]].map(([k, l, ico]) => `<button class="${KTAB === k ? 'on' : ''}" data-a="ktab" data-p="${k}" ${KTAB === k ? 'aria-current="page"' : ''}>${ico}${l}</button>`).join('') + '</div>';
  else $('#tabs').innerHTML = '<div class="in">' + [['jour', 'Aujourd’hui', I.moon], ['agenda', 'Agenda', I.cal], ['enfants', 'Enfants', I.ppl], ['plus', 'Plus', I.more]].map(([k, l, ico]) => `<a href="#${k}" class="${v === k ? 'on' : ''}" ${v === k ? 'aria-current="page"' : ''}>${ico}${l}${k === 'jour' && al ? `<b>${al}</b>` : ''}</a>`).join('') + '</div>';
  $('#fab').hidden = kidV;
  if (p === 'Liam' && KTAB === 'home') setTimeout(() => feteNotes(p), 500);
  if (v === 'agenda') { const on = document.querySelector('.dc.on'); if (on && on.scrollIntoView) try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
}

/* ---------- Ajout ---------- */
let P = null, DETAILS = false;
function cur() { const q = $('#qin'); const v = q ? q.value.trim() : ''; if (!v) { P = null; return null; } P = Object.assign(parse(v), OV); return P; }
function prevTasks(p) { const e = { id: 'x', title: p.title, date: p.date, time: p.time, place: p.place, who: p.who, cat: p.cat, raw: p.raw, dur: CATS[p.cat].d }; return genTasks(e); }
const EXAMPLES = ['anniv de Théo samedi 14h à Wavre', 'dentiste Tim jeudi 16h15', 'basket Liam mardi 18h chaque semaine', 'coiffeur Katia vendredi 10h', 'excursion Tim vendredi payer 8 €'];
function addSheet(prefill, voice) {
  OV = {}; DETAILS = false; PM = null;
  openModal(`<form data-f="qa" id="qa"><h2>Ajouter</h2><div class="qrow"><input id="qin" autocomplete="off" enterkeyhint="done" placeholder="Écris comme tu parles…" aria-label="Décris l’événement en une phrase"><button type="button" id="mic" class="mic" data-a="mic" aria-label="Parler">${I.mic}</button></div><p id="listen" class="listen">${voice ? '' : 'Écris, ou touche le micro pour parler.'}</p><div id="qprev"></div><div class="row"><button class="sbtn pri big2" id="addbtn">Ajouter</button><button type="button" class="sbtn" data-a="close">Annuler</button></div>${Store.cloud ? '<button type="button" class="linkbtn" data-a="voice">Poser une question à l’assistant</button>' : ''}</form>`);
  const q = $('#qin'); if (prefill) q.value = prefill; renderPrev(); if (!voice) setTimeout(() => { try { q.focus(); } catch (e) {} }, 60);
}
let PM = null;
const segs = v => v.split(/\s+(?:puis|ensuite|et aussi|et après|et puis|et ensuite)\s+|[.;\n]+\s*/i).map(x => x.trim()).filter(x => x.length > 2);
function sumCard(p, i) {
  const c = p.who ? (PEOPLE[p.who] || PEOPLE.Famille).c : 'var(--mute)';
  return `<div class="sum" style="--pc:${c}">${p.who ? av(p.who) : '<span class="dot" style="--pc:var(--mute)">?</span>'}<div class="tx"><b>${esc(p.title)}</b><small>${p.isTask ? 'Tâche · ' : ''}${esc(p.who || 'personne')} · ${p.date === TODAY ? 'aujourd’hui' : p.date === addD(TODAY, 1) ? 'demain' : esc(fmtD(p.date))}${p.time ? ' · ' + fmtT(p.time) : ''}${p.place ? ' · ' + esc(p.place) : ''}</small></div>${i != null ? `<button type="button" class="x" data-a="dropSeg" data-i="${i}" aria-label="Retirer">×</button>` : ''}</div>`;
}
function renderPrev() {
  const q = $('#qin'), box = $('#qprev'); if (!box) return;
  const sg = q ? segs(q.value.trim()) : [];
  if (sg.length > 1) { PM = sg.map(x => parse(x)); P = null; box.innerHTML = `<p class="hint">${PM.length} choses à ajouter :</p>${PM.map((p, i) => sumCard(p, i)).join('')}<p class="hint">Touche × pour retirer une ligne fausse, puis Ajouter.</p>`; return; }
  PM = null;
  const p = cur();
  if (!p) { box.innerHTML = `<p class="hint">Exemples, touche pour essayer :</p><div class="chips">${EXAMPLES.map(x => `<button type="button" class="chip" data-a="ex" data-p="${esc(x)}">${esc(x)}</button>`).join('')}</div>`; return; }
  if (p.isTask) {
    box.innerHTML = `<div class="sum" style="--pc:${p.who ? PEOPLE[p.who].c : 'var(--mute)'}">${p.who ? av(p.who) : '<span class="dot" style="--pc:var(--mute)">?</span>'}<div class="tx"><b>${esc(p.title)}</b><small>Tâche · ${esc(p.who || 'personne')} · ${p.date === TODAY ? 'aujourd’hui' : p.date === addD(TODAY, 1) ? 'demain' : esc(fmtD(p.date))}</small></div></div>
    <div class="lbl">Pour qui ?</div><div class="chips">${MEMBERS.map(m => `<button type="button" class="chip${m === p.who ? ' on' : ''}" data-a="ov" data-k="who" data-p="${m}">${av(m, ' sm')}${m}</button>`).join('')}</div>
    <div class="lbl">Pour quand ?</div><div class="chips">${[[TODAY, 'Aujourd’hui'], [addD(TODAY, 1), 'Demain'], [addD(TODAY, 2), fmtD(addD(TODAY, 2))]].map(([d, l]) => `<button type="button" class="chip${d === p.date ? ' on' : ''}" data-a="ov" data-k="date" data-p="${d}">${esc(l)}</button>`).join('')}<input type="date" class="chipdate" data-o="date" value="${p.date}" aria-label="Autre date"></div>
    <button type="button" class="linkbtn" data-a="ov" data-k="isTask" data-p="">C’est plutôt un événement (avec une heure)</button>`;
    return;
  }
  const T = prevTasks(p);
  box.innerHTML = `<div class="sum" style="--pc:${(PEOPLE[p.who] || PEOPLE.Famille).c}">${av(p.who)}<div class="tx"><b>${esc(p.title)}</b><small>${esc(p.who)} · ${esc(fmtD(p.date))}${p.time ? ' · ' + fmtT(p.time) : ''}${p.place ? ' · ' + esc(p.place) : ''}${p.weekly ? ' · chaque semaine' : ''}</small></div></div>
  ${T.length ? `<p class="hint">L’app créera aussi : ${T.map(t => esc(t.label.replace(/ \d{2}h\d{2}$/, ''))).join(', ')}.</p>` : ''}
  <button type="button" class="linkbtn" data-a="details">${DETAILS ? 'Masquer les détails' : 'Pas tout à fait ça ? Modifier'}</button> <button type="button" class="linkbtn" data-a="ov" data-k="isTask" data-p="1">C’est une tâche</button>
  ${DETAILS ? `<div class="pvr">
  <label>Pour<select data-o="who">${[...MEMBERS, 'Famille'].map(m => `<option${m === p.who ? ' selected' : ''}>${m}</option>`).join('')}</select></label>
  <label>Type<select data-o="cat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}"${k === p.cat ? ' selected' : ''}>${c.l}</option>`).join('')}</select></label>
  <label>Date<input type="date" data-o="date" value="${p.date}"></label>
  <label>Heure<input type="time" data-o="time" value="${p.time}"></label>
  <label class="wide">Lieu<input data-o="place" value="${esc(p.place)}" placeholder="Lieu"></label>
  <label class="wk"><input type="checkbox" data-o="weekly"${p.weekly ? ' checked' : ''}> Chaque semaine</label></div>` : ''}`;
}
function addEvent(p) {
  if (p.isTask) { S.tasks.push({ id: uid(), ev: null, label: p.title, due: p.date, who: p.who || null, done: false, kind: 'task', sub: '' }); return { n: 1, tk: 0, task: true }; }
  const n = p.weekly ? 8 : 1; let tk = 0;
  for (let i = 0; i < n; i++) { const e = { id: uid(), title: p.title, date: addD(p.date, i * 7), time: p.time || '', place: p.place || '', who: p.who, cat: p.cat, raw: p.raw, dur: CATS[p.cat].d }; S.events.push(e); const T = genTasks(e); S.tasks.push(...T); tk += T.length; }
  if (p.cat === 'annivC' && p.friend && !S.friends.some(f => f.name.toLowerCase() === p.friend.toLowerCase())) S.friends.push({ id: uid(), name: p.friend, child: KIDS.includes(p.who) ? p.who : 'Tim', bday: p.date.slice(5), approx: true, parents: '', ideas: [], gifts: [] });
  S.recs.forEach(r => { if (r.who === p.who && r.cat === p.cat && (p.raw + ' ' + p.title).toLowerCase().includes(r.key) && p.date > r.last) r.last = p.date; });
  return { n, tk };
}
function act(fn, msg) { const snap = JSON.stringify(S); fn(); save(); render(); if (msg) toast(msg, snap); }
let tT = null, UNDO = null;
function toast(msg, snap) { UNDO = snap || null; const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${snap ? '<button data-a="undo">Annuler</button>' : ''}`; t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 5000); }

/* ---------- Calendriers externes (SportEasy, Smartschool…) ---------- */
let SYNCING = false;
async function syncFeeds(force) {
  if (!Store.cloud || !S.feeds.length || SYNCING) { if (force && !Store.cloud) toast('L’import des calendriers fonctionne une fois l’app en ligne.'); return; }
  SYNCING = true; let added = 0, changed = 0, removed = 0;
  const tok = await Store.token();
  for (const f of S.feeds) {
    if (!force && f.last && Date.now() - f.last < 6 * 3600e3) continue;
    try {
      const r = await fetch('/api/ical?url=' + encodeURIComponent(f.url), { headers: { Authorization: 'Bearer ' + tok } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || ('erreur ' + r.status));
      const seen = new Set();
      for (const x of j.events || []) {
        if (x.date < TODAY) continue;
        const id = 'ics-' + f.id + '-' + hash(x.uid + '|' + x.date); seen.add(id);
        const e = S.events.find(e => e.id === id);
        if (!e) { const ne = { id, title: x.title || f.label, date: x.date, time: x.time || '', place: x.place || '', who: f.who, cat: f.cat, raw: x.title || '', dur: x.dur || CATS[f.cat].d, feed: f.id }; S.events.push(ne); S.tasks.push(...genTasks(ne)); added++; }
        else if (e.time !== (x.time || '') || e.title !== x.title || e.place !== (x.place || '')) { updateEvent(e, { title: x.title || e.title, time: x.time || '', place: x.place || '' }); changed++; }
      }
      for (const e of S.events.filter(e => e.feed === f.id && e.date >= TODAY && !seen.has(e.id))) { removeEvent(e.id); removed++; }
      f.last = Date.now(); f.err = '';
    } catch (err) { f.err = String(err.message || err).slice(0, 140); }
  }
  SYNCING = false; save(); render();
  if (force || added || changed || removed) toast(`Calendriers : ${added} ajouté${added > 1 ? 's' : ''}, ${changed} modifié${changed > 1 ? 's' : ''}, ${removed} retiré${removed > 1 ? 's' : ''}`);
}

/* ---------- Fenêtres ---------- */
function openModal(html) { $('#sheet').innerHTML = html; $('#modal').classList.add('open'); }
function closeModal() { hush(); $('#modal').classList.remove('open'); RESET = false; render(); }
const sel = (name, list, cur, labels) => `<select name="${name}">${list.map((v, i) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(labels ? labels[i] : v)}</option>`).join('')}</select>`;
function evModal(id) { const e = EV[id]; if (!e) return; const ts = S.tasks.filter(t => t.ev === id);
  openModal(`<h2>${esc(e.title)}</h2>${e.feed ? '<p class="small">Importé d’un calendrier externe : les changements d’horaire viendront de là-bas.</p>' : ''}<form class="f" data-f="ev" data-id="${esc(id)}">
  <label class="full">Titre<input name="title" value="${esc(e.title)}"></label>
  <label>Date<input type="date" name="date" value="${e.date}"></label><label>Heure<input type="time" name="time" value="${e.time}"></label>
  <label>Pour${sel('who', [...MEMBERS, 'Famille'], e.who)}</label><label>Type${sel('cat', Object.keys(CATS), e.cat, Object.values(CATS).map(c => c.l))}</label>
  <label class="full">Lieu<input name="place" value="${esc(e.place)}"></label>
  <div class="row full"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn del" data-a="delEv" data-id="${esc(id)}">Supprimer</button><button type="button" class="sbtn" data-a="close">Fermer</button></div></form>
  <h3 style="margin-top:18px">Tâches et trajets</h3><div id="evtasks">${ts.map(t => taskRow(t, { noEv: true })).join('') || '<p class="empty">Aucune.</p>'}</div>
  <form class="inl" data-f="evtask" data-id="${esc(id)}"><input name="v" placeholder="Ajouter une tâche (ex. préparer le sac)" aria-label="Nouvelle tâche pour cet événement"><button class="sbtn">Ajouter</button></form>`); }
function frModal(id) { const f = S.friends.find(x => x.id === id) || { name: '', child: 'Tim', bday: '', parents: '' }; const bd = f.bday ? nextB(f.bday) : '';
  openModal(`<h2>${id ? 'Modifier ' + esc(f.name) : 'Nouveau copain'}</h2><form class="f" data-f="fr" data-id="${esc(id || '')}">
  <label>Prénom<input name="name" value="${esc(f.name)}" required></label><label>Copain de${sel('child', KIDS, f.child)}</label>
  <label>Anniversaire<input type="date" name="bday" value="${bd}"></label><label>Parents<input name="parents" value="${esc(f.parents)}"></label>
  <div class="row full"><button class="sbtn pri">Enregistrer</button>${id ? `<button type="button" class="sbtn del" data-a="delFr" data-id="${esc(id)}">Supprimer</button>` : ''}<button type="button" class="sbtn" data-a="close">Fermer</button></div></form>`); }
function setModal() {
  const fam = ME && ME.family;
  const acct = `<h3 style="margin-top:14px">Mon compte</h3>
    ${Store.cloud ? `<p class="small">Connecté·e en tant que <b>${esc(ME.member)}</b> (${esc(ME.email || '')}).</p>` : '<p class="small">Mode démo : les données restent sur ce téléphone. Remplis config.js pour passer en ligne.</p>'}
    <div class="row"><button type="button" class="sbtn" data-a="ttsToggle">Réponses lues à voix haute : ${ttsOn() ? 'oui' : 'non'}</button></div>
    <div class="row"><button type="button" class="sbtn pri" data-a="push">Activer le rappel du soir</button>${Store.cloud ? '<button type="button" class="sbtn" data-a="logout">Se déconnecter</button>' : ''}</div><p class="err" id="pusherr"></p>`;
  if (isKid()) { openModal(`<h2>Réglages</h2>${acct}<div class="row"><button type="button" class="sbtn" data-a="close">Fermer</button></div>`); return; }
  openModal(`<h2>Réglages</h2>
  ${fam ? `<div class="card"><h3>Inviter la famille</h3><p class="small">Code à donner à Virg, Liam ou Tim : ils installent l’app, se connectent avec leur mail, choisissent « Rejoindre » et tapent ce code.</p><p class="code">${esc(fam.join_code)}</p></div>` : ''}
  <form class="f" data-f="set">
  <label>Budget cadeau copain (€)<input type="number" name="budget" min="0" step="1" value="${S.settings.budget}"></label>
  <label>Répondre aux invitations (jours avant)<input type="number" name="rsvp" min="1" max="60" value="${S.settings.rsvp}"></label>
  <h3 class="full" style="margin-top:10px">Rappels récurrents</h3>
  ${S.recs.map(r => `<div class="full rec"><div class="tx"><b>${esc(r.label)} · ${esc(r.who)}</b><small>Dernier : ${esc(fmtD(r.last))}</small></div><label style="width:120px">Toutes les (sem.)<input type="number" min="1" name="w_${esc(r.id)}" value="${r.weeks}"></label><button type="button" class="sbtn del" data-a="delRec" data-id="${esc(r.id)}">Retirer</button></div>`).join('')}
  <div class="full" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"><label>Nouveau rappel<input name="nl" placeholder="ex. Kiné"></label><label>Pour${sel('nw', MEMBERS, 'Katia')}</label><label>Toutes les (sem.)<input type="number" min="1" name="nn" placeholder="12"></label></div>
  <div class="row full"><button class="sbtn pri">Enregistrer</button></div></form>
  <h3 style="margin-top:18px">Calendriers externes</h3>
  <p class="small">SportEasy : calendrier de l’équipe > bouton de synchronisation > « Copier le lien ». Smartschool : Agenda scolaire > Exporter. Colle le lien ici.</p>
  ${S.feeds.map(f => `<div class="rec"><div class="tx"><b>${esc(f.label)} · ${esc(f.who)}</b><small>${CATS[f.cat].l} · ${f.last ? 'synchronisé ' + esc(new Date(f.last).toLocaleString('fr-BE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) : 'jamais synchronisé'}</small>${f.err ? `<small class="wtx">${esc(f.err)}</small>` : ''}</div><button type="button" class="sbtn del" data-a="delFeed" data-id="${esc(f.id)}">Retirer</button></div>`).join('')}
  <form class="f" data-f="feed"><label>Nom<input name="label" placeholder="ex. Basket Liam (SportEasy)" required></label><label>Lien du calendrier<input name="url" type="url" inputmode="url" placeholder="https://… ou webcal://…" required></label>
  <label>Pour${sel('who', [...MEMBERS, 'Famille'], 'Liam')}</label><label>Type${sel('cat', Object.keys(CATS), 'sportE', Object.values(CATS).map(c => c.l))}</label>
  <div class="row full"><button class="sbtn pri">Ajouter le calendrier</button>${S.feeds.length ? '<button type="button" class="sbtn" data-a="syncFeeds">Synchroniser maintenant</button>' : ''}</div></form>
  ${acct}
  <div class="row"><button type="button" class="sbtn del" data-a="reset">${RESET ? 'Confirmer : remplacer par les exemples' : 'Charger les données d’exemple'}</button><button type="button" class="sbtn" data-a="close">Fermer</button></div>`);
}

/* ---------- Connexion ---------- */
function authView() {
  document.body.classList.add('auth');
  header('Bienvenue', 'Organisation famille', '');
  let h = '';
  if (AUTH.step === 'email') h = `<section class="card"><h3>Connexion</h3><p class="small">Ton adresse mail et un mot de passe (6 caractères minimum). La première fois, ton compte est créé automatiquement.</p><form class="f" data-f="pw"><label>Adresse mail<input type="email" name="email" required autocomplete="email" placeholder="ton@mail.be" value="${esc(AUTH.email)}"></label><label>Mot de passe<input type="password" name="pw" required minlength="6" autocomplete="current-password"></label><div class="row full"><button class="sbtn pri">Se connecter</button></div></form>`;
  else if (AUTH.step === 'code') h = `<section class="card"><h3>Code reçu par mail</h3><p class="small">Envoyé à ${esc(AUTH.email)}. Regarde aussi dans les indésirables.</p><form class="inl" data-f="code"><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" required aria-label="Code"><button class="sbtn pri">Valider</button></form><button class="linkbtn" data-a="authBack">Changer d’adresse</button>`;
  else h = `<section class="card"><h3>Créer la famille</h3><p class="small">Pour le premier parent qui installe l’app.</p><form class="f" data-f="create"><label>Nom de la famille<input name="name" value="Famille Pil" required></label><label>Je suis${sel('member', ADULTS, 'Katia')}</label>
    <label class="radio full"><input type="radio" name="start" value="vide" checked> Démarrer vide</label><label class="radio full"><input type="radio" name="start" value="demo"> Démarrer avec les données d’exemple</label>
    <div class="row full"><button class="sbtn pri">Créer</button></div></form></section>
    <section class="card"><h3>Rejoindre la famille</h3><p class="small">Pour Virg, Liam ou Tim : demande le code à Katia (Réglages > Inviter la famille).</p><form class="f" data-f="join"><label>Code<input name="code" required autocapitalize="characters" placeholder="ABC123"></label><label>Je suis${sel('member', MEMBERS, 'Virg')}</label><div class="row full"><button class="sbtn pri">Rejoindre</button></div></form>`;
  h += `${AUTH.err ? `<p class="err">${esc(AUTH.err)}</p>` : ''}</section>`;
  $('#main').innerHTML = h; $('#tabs').innerHTML = '';
}
const errMsg = e => { const s = String((e && e.message) || e); return /code inconnu/.test(s) ? 'Ce code de famille n’existe pas.' : /password should|at least 6/i.test(s) ? 'Mot de passe trop court (6 caractères minimum).' : /expired|invalid/i.test(s) ? 'Code incorrect ou expiré. Redemande un code.' : /rate|seconds/i.test(s) ? 'Trop de demandes : réessaie dans une minute.' : s; };

/* ---------- Événements ---------- */
let REC = null;
function frView(id) {
  const f = S.friends.find(x => x.id === id); if (!f) return; const nb = nextB(f.bday), n = diffD(TODAY, nb);
  openModal(`<h2>${esc(f.name)}</h2><p class="small">Copain de ${esc(f.child)} · anniversaire le ${esc(pISO(nb).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long' }))} (${n === 0 ? 'aujourd’hui' : 'dans ' + n + ' jours'})${f.approx ? ', date de la fête à vérifier' : ''}</p>
  <p class="small">Parents : ${f.parents ? esc(f.parents) : 'à compléter'}</p>
  <div class="lbl">Idées de cadeau</div><div class="ideas">${f.ideas.map((x, i) => `<span class="idea">${esc(x)}<button data-a="delIdea" data-id="${esc(f.id)}" data-i="${i}" aria-label="Retirer ${esc(x)}">×</button></span>`).join('') || '<span class="empty">aucune pour l’instant</span>'}</div>
  <form class="inl" data-f="idea" data-id="${esc(f.id)}"><input name="v" placeholder="Une idée de cadeau" aria-label="Idée de cadeau"><button class="sbtn">Ajouter</button></form>
  <div class="lbl">Déjà offert</div><p class="small">${f.gifts.map(g => `${g.y} · ${esc(g.g)}`).join('<br>') || 'rien encore'}</p>
  <form class="inl" data-f="gift" data-id="${esc(f.id)}"><input name="v" placeholder="Cadeau offert cette année" aria-label="Cadeau offert"><button class="sbtn">Noter</button></form>
  <div class="row"><button class="sbtn" data-a="editFr" data-id="${esc(f.id)}">Modifier la fiche</button><button class="sbtn" data-a="close">Fermer</button></div>`);
}
function updSum() { const s = $('.sum .tx small'); if (s && P) s.textContent = `${P.who} · ${fmtD(P.date)}${P.time ? ' · ' + fmtT(P.time) : ''}${P.place ? ' · ' + P.place : ''}${P.weekly ? ' · chaque semaine' : ''}`; }
async function onClick(ev) {
  const b = ev.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, id = b.dataset.id, p = b.dataset.p;
  const T = id && S && S.tasks.find(t => t.id === id);
  const reM = () => { const et = $('#evtasks'); if ($('#modal').classList.contains('open') && et) { const ei = $('form[data-f=ev]').dataset.id; et.innerHTML = S.tasks.filter(t => t.ev === ei).map(t => taskRow(t, { noEv: true })).join(''); } };
  switch (a) {
    case 'fab': addSheet(''); break;
    case 'devAdd': devSheet(p); break;
    case 'devEx': { const q = $('#devin'); q.value = p; devPrev(); break; }
    case 'devmic': devVoice(); break;
    case 'devGo': devFocus(id); break;
    case 'devStep': if (T) { const i = nextStep(T); if (i >= 0) { const g0 = progOf(T.who), c0 = cagOf(T.who); act(() => { T.steps[i].done = true; T.steps[i].at = TODAY; T.steps[i].h = new Date().getHours(); if (nextStep(T) < 0) { T.done = true; T.doneAt = TODAY; } }); const g1 = progOf(T.who), nb = g1.badges.find((b, k) => b.ok && !g0.badges[k].ok); devFocus(id, nextStep(T) >= 0 ? 'Bien joué ! Étape suivante :' : '', { pts: cagOf(T.who).pts - c0.pts, cash: cagOf(T.who).won > c0.won ? c0.r.euros : 0, left: nextStep(T) >= 0 ? T.steps.filter(x => !x.done).length : 0, worth: ptsFor(T, c0.r), up: g1.lvl > g0.lvl ? g1.lvl : 0, badge: nb }); } } break;
    case 'badges': badgesModal(p); break;
    case 'habit': if (b.dataset.k === 'lect') { openLect(p); break; } { const h = HABITS.find(x => x.k === b.dataset.k); if (h && !S.tasks.some(t => isHab(t) && t.who === p && t.k === h.k && t.due === TODAY && !t.z)) { const r0 = b.getBoundingClientRect(), c0 = coinsOf(p), mk0 = c0.mil.filter(m => m.ok).map(m => m.key); act(() => { S.tasks.push({ id: uid(), kind: 'habit', who: p, k: h.k, due: TODAY, done: true, label: h.t }); }); const c1 = coinsOf(p); coinFly(r0.right - 50, r0.top + r0.height / 2, '+' + (c1.n - c0.n)); boom(r0.left + r0.width / 2, r0.top + r0.height / 2, timCheer(), c1.ready && !c0.ready); if (!(c1.ready && !c0.ready) && habsFor(TODAY).every(h => S.tasks.some(t => isHab(t) && t.who === p && t.k === h.k && t.due === TODAY && !t.z))) setTimeout(() => boom(innerWidth / 2, innerHeight / 2.5, '🌟 Journée parfaite ! 🌟', true), 700);
      { const nm = c1.mil.find(m => m.ok && !mk0.includes(m.key)); if (nm && !(c1.ready && !c0.ready)) setTimeout(() => { boom(innerWidth / 2, innerHeight / 2.5, nm.e + ' Gagné !', true); openModal(`<div class="focus"><div class="bigcash">${nm.e}</div><p class="small">${nm.at} pièces</p><h2>Tu as gagné : ${esc(nm.t)} !</h2><p class="small">Va le montrer à Papa ou Maman 🎉</p><button class="gobtn" style="--pc:${PEOPLE[p].c}" data-a="close">Miam !</button></div>`); }, 700); }
      if (c1.ready && !c0.ready) setTimeout(() => openModal(`<div class="focus"><div class="bigstar won solo">${STAR}</div><h2>Tu as gagné le trésor !</h2><p class="fnext">${esc(c1.tr.t)}</p><p class="small">Va le montrer à Papa ou Maman 🎉</p><button class="gobtn" style="--pc:${PEOPLE[p].c}" data-a="close">Youpi !</button></div>`), 700); } break; }
    case 'noop': break;
    case 'lDone': if (T && !T.done) { const [x, y] = centerOf(b), pts = ptsFor(T, cagRules(T.who)), w0 = cagOf(T.who).won, pf0 = perfectDay(T.who), pk0 = palKeys(T.who); act(() => { (T.steps || []).forEach(s => { if (!s.done) { s.done = true; s.at = TODAY; } }); T.done = true; T.doneAt = TODAY; }, cheer() + ' +' + pts + ' points'); gainFx(T.who, x, y, pts, w0, pf0, pk0); } break;
    case 'lAdd': lAddSheet(p); break;
    case 'tpalSet': { const ms = (((S.settings.tpal || {})[p]) || TPALDEF); openModal(`<h2>Récompenses de ${esc(p)}</h2><p class="small">Sur sa barre, avant la grande étoile. Des petites choses qui ne coûtent rien.</p><form class="f" data-f="tpal" data-p="${p}">${TPALDEF.map((d, i) => { const m = ms[i] || d; return `<div class="row0"><label style="flex:0 0 70px">Emoji<input name="e${i}" value="${esc(m.e)}" maxlength="4"></label><label>À ${d.at} pièces<input name="t${i}" value="${esc(m.t)}" required></label></div>`; }).join('')}<div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break; }
    case 'tpalGiven': { const k2 = b.dataset.k; act(() => { S.settings.tpalGiven = Object.assign({}, S.settings.tpalGiven); S.settings.tpalGiven[p] = [...(S.settings.tpalGiven[p] || []), k2].slice(-30); }, 'Récompense donnée ✓'); break; }
    case 'zeroAsk': openModal(`<h2>Remettre à 0 · ${esc(p)}</h2><p class="small">${p === 'Tim' ? 'Ses pièces' : 'Ses points et ses récompenses en cours'} repartent de zéro. Les devoirs à faire restent. Tu pourras annuler juste après.</p><div class="row"><button class="sbtn pri" data-a="zero" data-p="${p}">Remettre à 0</button><button class="sbtn" data-a="close">Annuler</button></div>`); break;
    case 'zero': act(() => { S.tasks.forEach(t => { if (t.who === p && ((isDev(t) && t.done) || ['theo', 'note', 'start', 'malus', 'habit'].includes(t.kind))) t.z = true; }); ['paid', 'tresorPaid'].forEach(k2 => { S.settings[k2] = Object.assign({}, S.settings[k2], { [p]: 0 }); }); S.settings.palGiven = Object.assign({}, S.settings.palGiven, { [p]: [] }); S.settings.tpalGiven = Object.assign({}, S.settings.tpalGiven, { [p]: [] }); S.settings.photoDay = Object.assign({}, S.settings.photoDay, { [p]: '' }); }, 'Compteur de ' + p + ' remis à 0'); closeModal(); break;
    case 'lTodo': if (T && !T.done) { const [x, y] = centerOf(b); act(() => { T.done = true; }); boom(x, y, timCheer()); } break;
    case 'kidPush': try { await Store.enablePush(); try { localStorage.setItem('famille-push', '1'); } catch (e) {} boom(innerWidth / 2, innerHeight / 3, '🔔 Rappels activés !', true); render(); } catch (e) { toast(String(e.message || e)); } break;
    case 'lStart': if (!S.tasks.some(t => t.kind === 'start' && t.who === p && t.due === TODAY && !t.z)) { const [x, y] = centerOf(b), c0 = cagOf(p), pk0 = palKeys(p), nx = S.tasks.filter(t => isDev(t) && t.who === p && !t.done && t.due <= addD(TODAY, 1)).sort(devUrg)[0]; act(() => { S.tasks.push({ id: uid(), kind: 'start', who: p, due: TODAY, done: true, label: 'Je commence' }); }, '🚀 C’est parti ! ' + (nx ? 'Commence par : ' + nx.subj : 'Commence par ta relecture maths')); gainFx(p, x, y, c0.r.start, c0.won, true, pk0); } break;
    case 'palGiven': { const k2 = b.dataset.k; act(() => { S.settings.palGiven = Object.assign({}, S.settings.palGiven); S.settings.palGiven[p] = [...(S.settings.palGiven[p] || []), k2].slice(-30); }, 'Récompense donnée ✓'); break; }
    case 'palSet': { const ps = palOf(p); openModal(`<h2>Récompenses en chemin · ${esc(p)}</h2><p class="small">Des petites récompenses gratuites avant les ${eur(cagRules(p).euros)}. ${esc(p)} les voit sur sa barre.</p><form class="f" data-f="pal" data-p="${p}">${ps.map(x => `<div class="row0"><label style="flex:0 0 70px">Emoji<input name="e${x.i}" value="${esc(x.e)}" maxlength="4"></label><label>À ${x.at} points<input name="t${x.i}" value="${esc(x.t)}" required></label></div>`).join('')}<p class="small">Idées gratuites : choisir le repas, joker « pas de vaisselle », choisir la musique en voiture, soirée jeu de société, inviter un copain.</p><div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break; }
    case 'game': playGame(p); break;
    case 'txPlay': playGame(b.dataset.p, txOfDay()); break;
    case 'txSel': { const n = +b.dataset.n, cur = tabSel('Tim'); let nx = cur.includes(n) ? cur.filter(x => x !== n) : cur.concat(n).sort((u, v) => u - v); if (!nx.length) nx = [n]; S.settings.tables = Object.assign({}, S.settings.tables, { Tim: nx }); save(); render(); } break;
    case 'txSee': txSheet(+b.dataset.n); break;
    case 'txSay': say(b.dataset.t); break;
    case 'gameLock': toast('🔒 ' + gameHint(p)); blip(400, 250, .15, 'triangle', .1); break;
    case 'motSet': { const m = (S.settings.mot || {})[p] || {}; openModal(`<h2>💌 Mot du jour pour ${esc(p)}</h2><p class="small">Il s’affiche en haut de son écran aujourd’hui, à la place du message automatique. Valorise un effort, pas un résultat.</p><form class="f" data-f="mot" data-p="${p}"><label>Ton message<input name="t" maxlength="120" value="${m.d === TODAY ? esc(m.t) : ''}" placeholder="ex. Fière de toi pour ton contrôle de math 💪" required></label><div class="row"><button class="sbtn pri">Envoyer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break; }
    case 'malus': malusModal(p); break;
    case 'phView': { const ph = S.tasks.find(t => t.id === id); if (ph) openModal(`<h2>Journal de classe · ${esc(ph.who)}</h2><p class="small">${esc(fmtDL(ph.due))}</p><img class="phbig" src="${ph.img}" alt="Journal de classe"><div class="row"><button class="sbtn" data-a="close">Fermer</button></div>`); break; }
    case 'lSyl': try { localStorage.setItem('famille-syl', SYLC() ? '0' : '1'); } catch (e) {} if (LECT) lectView(); break;
    case 'lSay': if (LECT) { const T = TEXTS[LECT.i]; if (LECT.step === 'read') say(T.t + '. ' + T.x); else { const q = T.q[LECT.step]; say(q.q + ' ' + lectOpts(q, LECT.step).map(x => x.o).join(' ? ') + ' ?'); } } break;
    case 'lRead': hush(); if (LECT) { LECT.step = 0; LECT.bad = null; lectView(); } break;
    case 'lShow': if (LECT) { LECT.show = true; lectView(); } break;
    case 'lAns': if (LECT) { if (b.dataset.ok === '1') { const T = TEXTS[LECT.i]; LECT.bad = null; LECT.show = false; if (LECT.step < T.q.length - 1) { LECT.step++; lectView(); } else { const pp = LECT.p, c0 = coinsOf(pp); hush(); lectSeen(pp, LECT.i); if (!S.tasks.some(t => isHab(t) && t.who === pp && t.k === 'lect' && t.due === TODAY && !t.z)) act(() => { S.tasks.push({ id: uid(), kind: 'habit', who: pp, k: 'lect', due: TODAY, done: true, label: 'Lecture du jour' }); }); else save(); const c1 = coinsOf(pp); LECT = null;
      setTimeout(() => boom(innerWidth / 2, innerHeight / 3, '🥳 Bien lu !', true), 80); openModal(`<div class="focus"><div class="bigcoin">${COIN}</div><h2>Bravo, tu as bien lu ! 😄</h2>${c1.n > c0.n ? `<div class="chips2"><span class="xpchip eurchip">+${c1.n - c0.n} pièces</span></div>` : '<p class="small">Lecture bonus ! Demain, une nouvelle histoire t’attend 📚</p>'}${c1.ready && !c0.ready ? `<div class="bigstar won solo">${STAR}</div><p class="fnext"><b>Tu as gagné le trésor !</b></p>` : ''}<button class="gobtn" style="--pc:${PEOPLE[pp].c}" data-a="close">Super !</button></div>`); } } else { LECT.bad = b.dataset.o; lectView(); } } break;
    case 'starInfo': { const c = coinsOf(p); openModal(`<div class="focus"><div class="bigstar solo${c.ready ? ' won' : ''}">${STAR}</div><h2>Le trésor</h2><p class="fnext"><b>${esc(c.tr.t)}</b></p><p class="small">${c.ready ? 'Tu l’as gagné ! Va voir Papa ou Maman 🎉' : `Encore ${c.tr.n - c.into} pièces pour l’attraper.`}</p><button class="gobtn" style="--pc:${PEOPLE[p].c}" data-a="close">OK</button></div>`); break; }
    case 'starSet': { const c = coinsOf(p); openModal(`<h2>Le trésor de ${esc(p)}</h2><p class="small">Ce que ${esc(p)} gagne quand il attrape l’étoile.</p><form class="f" data-f="tresor" data-p="${p}"><label>Le trésor<input name="t" value="${esc(c.tr.t)}" placeholder="ex. une sortie au cinéma" required></label><label>Nombre de pièces<input name="n" type="number" inputmode="numeric" min="5" step="1" value="${c.tr.n}" required></label><div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break; }
    case 'starGiven': { const c = coinsOf(p); act(() => { S.settings.tresorPaid = Object.assign({}, S.settings.tresorPaid, { [p]: c.won }); }, 'Trésor donné à ' + p + ' 🌟'); break; }
    case 'ktab': KTAB = p; render(); try { scrollTo(0, 0); } catch (e) {} { const mm = $('#main'); if (mm) { mm.classList.remove('enter'); void mm.offsetWidth; mm.classList.add('enter'); } } break;
    case 'hwTime': if (hwDays(p)) { const hd = hwDays(p); openModal(`<h2>⏰ Heure des devoirs · ${esc(p)}</h2><p class="small">Le bouton « Je commence » apparaît à cette heure-là, avec un compte à rebours avant et des rappels 15 min et 5 min avant. Laisse vide les jours sans devoirs.</p><form class="f" data-f="hwd" data-p="${p}">${[1, 2, 3, 4, 5, 6, 0].map(i => `<label class="hwrow">${DAYN[i]}<input type="time" name="d${i}" value="${hd[i] || ''}"></label>`).join('')}<div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break; }
      openModal(`<h2>${J.clock.replace('<svg ', '<svg class="h2i" ')}Ton heure des devoirs</h2><p class="small">Rappel sur le téléphone 15 min et 5 min avant.</p><form class="f" data-f="hw" data-p="${p}"><label>Heure<input type="time" name="t" value="${hwOf(p)}" required></label><div class="row"><button class="sbtn pri">Enregistrer</button><button type="button" class="sbtn" data-a="close">Annuler</button></div></form>`); break;
    case 'fardeDone': if (!S.tasks.some(t => t.kind === 'farde' && t.who === p && t.due === TODAY && !t.z)) { const [fx, fy] = centerOf(b); act(() => { S.tasks.push({ id: uid(), kind: 'farde', who: p, due: TODAY, done: true, label: 'Cours classés dans la farde' }); }, '📂 Farde rangée, bravo !'); boom(fx, fy, '📂 Bravo !'); } break;
    case 'lCal': LCAL = { m: (b.dataset.m || LCAL.m), d: b.dataset.d || LCAL.d }; if (b.dataset.k) { KTAB = b.dataset.k; scrollTo(0, 0); } render(); break;
    case 'lEvAdd': lEvSheet(p, b.dataset.d); break;
    case 'lEvDel': { const e = S.events.find(x => x.id === b.dataset.id); if (e) act(() => { S.events = S.events.filter(x => x.id !== e.id); S.tasks = S.tasks.filter(t => t.ev !== e.id); }, e.title + ' supprimé'); } break;
    case 'theoDone': if (!S.tasks.some(t => isTheo(t) && t.who === p && t.due === TODAY && !t.z)) { const [tx, ty] = centerOf(b), c0 = cagOf(p), pf0 = perfectDay(p), pk0 = palKeys(p); act(() => { S.tasks.push({ id: uid(), kind: 'theo', who: p, due: TODAY, done: true, label: 'Relecture maths' }); }, cheer() + ' +' + c0.r.theo + ' points'); const c1 = cagOf(p);
      if (p === 'Liam') { gainFx(p, tx, ty, c1.pts - c0.pts, c0.won, pf0, pk0); break; }
      openModal(`<div class="focus" style="--pc:${PEOPLE[p].c}"><span class="sico big">${J.grade}</span><p class="small">Théorie du jour</p><h2>Bien joué !</h2><div class="chips2"><span class="xpchip">+${c1.pts - c0.pts} points</span></div>${c1.won > c0.won ? `<p class="lvup">${J.coin}<b>Tu as gagné ${eur(c1.r.euros)} !</b></p>` : ''}<button class="gobtn" data-a="close">Trop bien !</button></div>`); } break;
    case 'claim': { const q = questsOf(p).find(x => x.k === b.dataset.k); if (q && q.done && !q.got) { const z0 = progOf(p).zi, w0 = cagOf(p).won; act(() => { S.settings.claims = Object.assign({}, S.settings.claims); S.settings.claims[p] = Object.assign({}, S.settings.claims[p], { [q.k]: { pts: q.pts, t: q.t, d: TODAY } }); }); const z1 = progOf(p).zi, w1 = cagOf(p).won;
      openModal(`<div class="focus" style="--pc:${PEOPLE[p].c}"><span class="sico big">${J[q.i] || J.star}</span><p class="small">Quête réussie</p><h2>${esc(q.t)}</h2><div class="chips2"><span class="xpchip">+${q.pts} points</span></div>${w1 > w0 ? `<p class="lvup">${J.chest}<b>Tu as gagné ${eur(cagRules(p).euros)} !</b></p>`  : ''}<button class="gobtn" data-a="close">Trop bien !</button></div>`); } break; }
    case 'cagHow': cagHow(p); break;
    case 'goalSet': goalModal(p); break;
    case 'noteAdd': noteModal(p); break;
    case 'cagRules': rulesModal(p); break;
    case 'cagPaid': { const c = cagOf(p); act(() => { S.settings.paid = Object.assign({}, S.settings.paid, { [p]: Math.floor(c.pts / c.r.seuil) }); }, eur(c.toGive) + ' donnés à ' + p); break; }
    case 'delNote': act(() => { S.tasks = S.tasks.filter(t => t.id !== id); }, 'Note supprimée'); break;
    case 'devList': devList(p); break;
    case 'devDetail': devDetail(id); break;
    case 'devTog': if (T) { const i = +b.dataset.i; act(() => { T.steps[i].done = !T.steps[i].done; if (T.steps[i].done) T.steps[i].at = TODAY; else delete T.steps[i].at; T.done = nextStep(T) < 0; T.doneAt = T.done ? TODAY : null; }); devDetail(id); } break;
    case 'devDelStep': if (T && T.steps.length > 1) { act(() => { T.steps.splice(+b.dataset.i, 1); T.done = nextStep(T) < 0; T.doneAt = T.done ? TODAY : null; }); devDetail(id); } else toast('Il faut au moins une étape'); break;
    case 'devDel': if (T) { act(() => { S.tasks = S.tasks.filter(t => t.id !== id); }, 'Devoir supprimé'); closeModal(); } break;
    case 'ex': { const q = $('#qin'); q.value = p; renderPrev(); break; }
    case 'details': DETAILS = !DETAILS; renderPrev(); break;
    case 'toggle': if (T) { act(() => { T.done = !T.done; }); reM(); } break;
    case 'cycle': if (T) pickWho(T); break;
    case 'pick': if (T) { const back = PICKBACK; act(() => { T.who = p || null; }, p ? (T.kind === 'trajet' ? 'Trajet' : 'Tâche') + ' pour ' + p : 'Plus personne n’est assigné'); if (back) evModal(back); else closeModal(); } break;
    case 'ov': { const k = b.dataset.k; OV[k] = k === 'isTask' ? !!p : p; renderPrev(); break; }
    case 'delTask': act(() => { S.tasks = S.tasks.filter(t => t.id !== id); }, 'Tâche supprimée'); if (PICKBACK) evModal(PICKBACK); else closeModal(); break;
    case 'assignTo': if (T) { act(() => { T.who = p; }, (T.kind === 'trajet' ? 'Trajet' : 'Tâche') + ' pour ' + p); if ($('#modal').classList.contains('open')) allFix(); } break;
    case 'allFix': allFix(); break;
    case 'showAll': SHOWALL = !SHOWALL; render(); break;
    case 'openEv': evModal(id); break;
    case 'openFr': frView(id); break;
    case 'close': closeModal(); break;
    case 'delEv': act(() => removeEvent(id), 'Événement supprimé'); closeModal(); break;
    case 'day': DAY = p; render(); break;
    case 'fil': FIL = p; render(); break;
    case 'ch': CH = p; render(); break;
    case 'cf': CF = p; render(); break;
    case 'switchMe': { const n = autre(moi()); try { localStorage.setItem('famille-moi', n); } catch (e) {} render(); toast('Tu vois maintenant l’app comme ' + n); break; }
    case 'planRec': { const r = S.recs.find(x => x.id === id); if (r) { addSheet(r.label.replace(/\s*\(.*\)/, '') + ' ' + r.who + ' '); OV = { who: r.who, cat: r.cat }; renderPrev(); } break; }
    case 'doneRec': { const r = S.recs.find(x => x.id === id); if (r) act(() => { r.last = TODAY; }, r.label + ' · ' + r.who + ' : noté comme fait'); break; }
    case 'delRec': act(() => { S.recs = S.recs.filter(r => r.id !== id); }); setModal(); break;
    case 'delFeed': act(() => { S.feeds = S.feeds.filter(f => f.id !== id); for (const e of S.events.filter(e => e.feed === id && e.date >= TODAY)) removeEvent(e.id); }, 'Calendrier retiré'); setModal(); break;
    case 'syncFeeds': closeModal(); await syncFeeds(true); break;
    case 'newFr': frModal(null); break;
    case 'editFr': frModal(id); break;
    case 'delFr': act(() => { S.friends = S.friends.filter(f => f.id !== id); }, 'Copain supprimé'); closeModal(); break;
    case 'delIdea': { const f = S.friends.find(x => x.id === id); if (f) { act(() => { f.ideas.splice(+b.dataset.i, 1); }); frView(id); } break; }
    case 'settings': setModal(); break;
    case 'reset': if (!RESET) { RESET = true; setModal(); } else { const snap = JSON.stringify(S); const feeds = S.feeds; seed(); S.feeds = feeds; save(); closeModal(); toast('Données d’exemple chargées', snap); } break;
    case 'undo': if (UNDO) { S = JSON.parse(UNDO); UNDO = null; save(); render(); $('#toast').classList.remove('show'); } break;
    case 'push': try { await Store.enablePush(); $('#pusherr').textContent = ''; toast('Rappel du soir activé sur ce téléphone'); } catch (e) { $('#pusherr').textContent = String(e.message || e); } break;
    case 'logout': await Store.flushNow(); Store.signOut(); break;
    case 'authBack': AUTH = { step: 'email', email: AUTH.email, err: '' }; authView(); break;
    case 'voice': unlockTTS(); if (Store.cloud) { openAsk(); startAsk(); } else { addSheet('', true); startVoice(); } break;
    case 'askmic': unlockTTS(); if (REC) REC.stop(); else startAsk(); break;
    case 'applyAct': applyActs(); break;
    case 'ttsToggle': { const on = !ttsOn(); try { localStorage.setItem('famille-voix', on ? '1' : '0'); } catch (e) {} b.textContent = on ? 'Réponses lues à voix haute : oui' : 'Réponses lues à voix haute : non'; if (!on && window.speechSynthesis) speechSynthesis.cancel(); break; }
    case 'dropSeg': { const q = $('#qin'), sg = segs(q.value.trim()); sg.splice(+b.dataset.i, 1); q.value = sg.join(' puis '); renderPrev(); break; }
    case 'mic': if (REC) { REC.stop(); } else startVoice(); break;
    case 'mic0': {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return;
      if (REC) { REC.stop(); return; }
      REC = new SR(); REC.lang = 'fr-BE'; REC.interimResults = false;
      REC.onresult = e => { const txt = Array.from(e.results).map(r => r[0].transcript).join(' '); const q = $('#qin'); q.value = (q.value.trim() + ' ' + txt).trim() + ' '; renderPrev(); };
      REC.onend = () => { REC = null; const m = $('#mic'); if (m) m.classList.remove('on'); };
      $('#mic').classList.add('on'); try { REC.start(); } catch (e) { REC = null; $('#mic').classList.remove('on'); }
      break;
    }
  }
}
let PICKBACK = null;
function pickWho(t) {
  const em = $('#modal').classList.contains('open') && $('form[data-f=ev]');
  PICKBACK = em ? em.dataset.id : null;
  const opts = t.kind === 'trajet' ? ADULTS : MEMBERS, e = EV[t.ev];
  openModal(`<h2>Qui s’en occupe ?</h2><p class="small">${esc(t.label)}${e ? ' · ' + esc(e.title) : ''}${t.kind === 'trajet' ? ' · un trajet, donc un adulte' : ''}</p>
  <div class="pick">${opts.map(m => { const w = t.kind === 'trajet' ? busy(m, Object.assign({}, t, { who: m })) : null; return `<button class="pk${t.who === m ? ' on' : ''}" data-a="pick" data-id="${esc(t.id)}" data-p="${m}" style="--pc:${PEOPLE[m].c}">${av(m)}<span><b>${m}</b>${w ? `<small class="wtx">déjà pris·e : ${esc(w)}</small>` : ''}</span></button>`; }).join('')}
  <button class="pk" data-a="pick" data-id="${esc(t.id)}" data-p=""><span class="dot" style="--pc:var(--mute)">–</span><span><b>Personne</b></span></button></div>
  <div class="row">${t.ev ? '' : `<button class="sbtn del" data-a="delTask" data-id="${esc(t.id)}">Supprimer la tâche</button>`}<button class="sbtn" data-a="${PICKBACK ? 'openEv' : 'close'}" ${PICKBACK ? `data-id="${esc(PICKBACK)}"` : ''}>Retour</button></div>`);
}
function voiceHint(msg) { const l = $('#listen'); if (l) { l.className = 'listen hintv'; l.innerHTML = msg; } const q = $('#qin'); if (q) try { q.focus(); } catch (e) {} }
function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const kb = 'Touche le <b>micro de ton clavier</b> et parle : « Liam préparer sac foot demain puis coiffeur vendredi 10h ».';
  if (!SR) { voiceHint(kb); return; }
  const q = $('#qin'), base = q.value.trim();
  try {
    REC = new SR(); REC.lang = 'fr-BE'; REC.interimResults = true; REC.continuous = false; REC.maxAlternatives = 1;
    let fin = '';
    REC.onresult = e => { let inter = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else inter += e.results[i][0].transcript; } q.value = (base + ' ' + fin + ' ' + inter).trim(); renderPrev(); };
    REC.onerror = e => { REC = null; $('#mic')?.classList.remove('on'); voiceHint(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Le micro est bloqué ici. ' + kb : e.error === 'no-speech' ? 'Je n’ai rien entendu. Touche le micro pour réessayer.' : kb); };
    REC.onend = () => { REC = null; $('#mic')?.classList.remove('on'); const l = $('#listen'); if (l && l.classList.contains('on')) { l.className = 'listen'; l.innerHTML = q.value.trim() ? 'Vérifie puis touche Ajouter.' : 'Touche le micro pour parler.'; } renderPrev(); };
    REC.start(); $('#mic')?.classList.add('on'); const l = $('#listen'); if (l) { l.className = 'listen on'; l.innerHTML = '<i></i>Je t’écoute…'; }
  } catch (e) { REC = null; voiceHint(kb); }
}
/* ---------- Assistant (questions et commandes à la voix) ---------- */
let HIST = [], ACTS = [];
const ttsOn = () => { try { return localStorage.getItem('famille-voix') !== '0'; } catch (e) { return true; } };
function unlockTTS() { try { if (window.speechSynthesis && ttsOn()) { const u = new SpeechSynthesisUtterance(''); speechSynthesis.speak(u); } } catch (e) {} }
function speak(txt) {
  if (!ttsOn() || !window.speechSynthesis) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = 'fr-FR'; const vs = speechSynthesis.getVoices(); const v = vs.find(v => /fr[-_]BE/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)); if (v) u.voice = v; u.rate = 1.05; speechSynthesis.speak(u); } catch (e) {}
}
function buildCtx() {
  const a = addD(TODAY, -1), b = addD(TODAY, 21), now = new Date();
  return {
    aujourdhui: TODAY, jour: pISO(TODAY).toLocaleDateString('fr-BE', { weekday: 'long' }), heure: pad(now.getHours()) + ':' + pad(now.getMinutes()), moi: moi(),
    evenements: S.events.filter(e => e.date >= a && e.date <= b).sort(byT).map(e => ({ id: e.id, titre: e.title, date: e.date, heure: e.time, pour: e.who, lieu: e.place, type: e.cat })),
    taches: S.tasks.filter(t => !t.done && t.due <= b).map(t => ({ id: t.id, quoi: t.label, pour_le: t.due, qui: t.who, trajet: t.kind === 'trajet', evenement: t.ev || null, probleme: trWarn(t) || undefined })),
    anniversaires_copains: S.friends.map(f => ({ prenom: f.name, copain_de: f.child, date: nextB(f.bday), idees: f.ideas })).filter(f => diffD(TODAY, f.date) <= 60),
    rendez_vous_a_prendre: dueRecs().map(r => ({ quoi: r.label, pour: r.who, vers: r.next }))
  };
}
function openAsk() {
  ACTS = [];
  openModal(`<h2>Assistant</h2><div id="chat">${HIST.slice(-4).map(m => `<p class="${m.role === 'user' ? 'qq' : 'aa'}">${esc(m.content)}</p>`).join('')}</div>
  <form data-f="ask"><div class="qrow"><input id="askin" autocomplete="off" enterkeyhint="send" placeholder="Qu’est-ce qu’on a demain ?" aria-label="Ta question ou ta demande"><button type="button" id="mic" class="mic" data-a="askmic" aria-label="Parler">${I.mic}</button></div></form>
  <p id="listen" class="listen">Exemples : « Qui conduit Tim samedi ? », « Liam doit préparer son sac de foot pour demain », « Déplace le coiffeur à jeudi 17h ».</p>
  <div id="askres"></div><div class="row"><button type="button" class="sbtn" data-a="close">Fermer</button></div>`);
}
function startAsk() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, q = $('#askin'), l = $('#listen');
  const kb = 'Touche le <b>micro de ton clavier</b> pour dicter, puis envoie.';
  if (!SR) { if (l) { l.className = 'listen hintv'; l.innerHTML = kb; } try { q.focus(); } catch (e) {} return; }
  try {
    REC = new SR(); REC.lang = 'fr-BE'; REC.interimResults = true; REC.continuous = false; let fin = '';
    REC.onresult = e => { let it = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else it += e.results[i][0].transcript; } q.value = (fin + ' ' + it).trim(); };
    REC.onerror = e => { REC = null; $('#mic')?.classList.remove('on'); if (l) { l.className = 'listen hintv'; l.innerHTML = e.error === 'no-speech' ? 'Je n’ai rien entendu. Touche le micro pour réessayer.' : kb; } };
    REC.onend = () => { REC = null; $('#mic')?.classList.remove('on'); if (l && l.classList.contains('on')) { l.className = 'listen'; l.textContent = ''; } if (q.value.trim()) sendAsk(q.value.trim()); };
    REC.start(); $('#mic')?.classList.add('on'); if (l) { l.className = 'listen on'; l.innerHTML = '<i></i>Je t’écoute…'; }
  } catch (e) { REC = null; if (l) { l.className = 'listen hintv'; l.innerHTML = kb; } }
}
const okDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d || ''), okTime = t => !t || /^\d{2}:\d{2}$/.test(t);
function validAct(a) {
  if (!a || typeof a !== 'object') return false;
  const t = a.id && S.tasks.find(x => x.id === a.id), e = a.id && S.events.find(x => x.id === a.id);
  switch (a.type) {
    case 'add_event': return !!a.title && okDate(a.date) && okTime(a.time) && [...MEMBERS, 'Famille'].includes(a.who) && !!CATS[a.cat];
    case 'add_task': return !!a.label && okDate(a.date) && (a.who == null || MEMBERS.includes(a.who));
    case 'assign': return !!t && (a.who == null || (t.kind === 'trajet' ? ADULTS : MEMBERS).includes(a.who));
    case 'done': return !!t;
    case 'update_event': return !!e && (!a.date || okDate(a.date)) && okTime(a.time);
  }
  return false;
}
function descAct(a) {
  const t = a.id && S.tasks.find(x => x.id === a.id), e = a.id && S.events.find(x => x.id === a.id), d = x => x === TODAY ? 'aujourd’hui' : x === addD(TODAY, 1) ? 'demain' : fmtD(x);
  switch (a.type) {
    case 'add_event': return `Ajouter : ${a.title} · ${a.who} · ${d(a.date)}${a.time ? ' ' + fmtT(a.time) : ''}${a.place ? ' · ' + a.place : ''}${a.weekly ? ' · chaque semaine' : ''}`;
    case 'add_task': return `Tâche pour ${a.who || 'personne'} : ${a.label} · ${d(a.date)}`;
    case 'assign': return `${t.label} → ${a.who || 'personne'}`;
    case 'done': return `Marquer comme fait : ${t.label}`;
    case 'update_event': return `Déplacer ${e.title} → ${d(a.date || e.date)}${(a.time ?? e.time) ? ' ' + fmtT(a.time ?? e.time) : ''}`;
  }
}
async function sendAsk(q) {
  const box = $('#askres'), chat = $('#chat'), inp = $('#askin'); if (!box) return;
  if (inp) inp.value = '';
  chat.insertAdjacentHTML('beforeend', `<p class="qq">${esc(q)}</p>`);
  box.innerHTML = '<p class="listen">Je regarde le planning…</p>';
  if (!Store.cloud) { box.innerHTML = '<p class="listen hintv">L’assistant fonctionnera une fois l’app en ligne. En attendant, utilise le bouton + pour ajouter.</p>'; return; }
  try {
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await Store.token() }, body: JSON.stringify({ q, ctx: buildCtx(), hist: HIST.slice(-4) }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Assistant indisponible');
    HIST.push({ role: 'user', content: q }, { role: 'assistant', content: j.answer });
    if ($('#chat')) $('#chat').insertAdjacentHTML('beforeend', `<p class="aa">${esc(j.answer)}</p>`);
    speak(j.answer);
    ACTS = (j.actions || []).filter(validAct);
    $('#askres').innerHTML = ACTS.length ? `<div class="acts">${ACTS.map((a, i) => `<label class="act"><input type="checkbox" data-i="${i}" checked><span>${esc(descAct(a))}</span></label>`).join('')}</div><div class="row"><button type="button" class="sbtn pri big2" data-a="applyAct">Valider</button></div>` : '';
  } catch (e) { const b2 = $('#askres'); if (b2) b2.innerHTML = `<p class="err">${esc(e.message || e)}</p>`; }
}
function applyActs() {
  const picked = [...document.querySelectorAll('.act input')].filter(c => c.checked).map(c => ACTS[+c.dataset.i]).filter(Boolean);
  if (!picked.length) { closeModal(); return; }
  act(() => {
    for (const a of picked) {
      if (!validAct(a)) continue;
      const t = a.id && S.tasks.find(x => x.id === a.id), e = a.id && S.events.find(x => x.id === a.id);
      if (a.type === 'add_event') { const fm = a.cat === 'annivC' ? (a.title.match(/(?:de|d’|d')\s*([A-ZÀ-Ý][\wÀ-ÿ-]+)/) || [])[1] : null; addEvent({ title: a.title, date: a.date, time: a.time || '', place: a.place || '', who: a.who, cat: a.cat, raw: a.title, weekly: !!a.weekly, friend: fm }); }
      else if (a.type === 'add_task') addEvent({ isTask: true, title: a.label, date: a.date, who: a.who || null });
      else if (a.type === 'assign') t.who = a.who || null;
      else if (a.type === 'done') t.done = true;
      else if (a.type === 'update_event') updateEvent(e, { date: a.date || e.date, time: a.time != null ? a.time : e.time });
    }
  }, picked.length + ' modification' + (picked.length > 1 ? 's' : '') + ' faite' + (picked.length > 1 ? 's' : ''));
  ACTS = []; closeModal();
}
function allFix() { const al = alerts(); if (!al.length) { closeModal(); return; } openModal(`<h2>À caler</h2>${al.map(fixRow).join('')}<div class="row"><button class="sbtn" data-a="close">Fermer</button></div>`); }
async function onSubmit(ev) {
  const f = ev.target; if (!f.dataset || !f.dataset.f) return; ev.preventDefault(); const k = f.dataset.f, id = f.dataset.id, fd = new FormData(f); if (ev.submitter && ev.submitter.name) fd.set(ev.submitter.name, ev.submitter.value);
  const btn = f.querySelector('button:not([type=button])');
  const busyBtn = async (fn) => { if (btn) btn.disabled = true; try { await fn(); } catch (e) { AUTH.err = errMsg(e); authView(); } finally { if (btn) btn.disabled = false; } };
  if (k === 'pw') return busyBtn(async () => { AUTH.email = String(fd.get('email')).trim(); AUTH.err = ''; await Store.passLogin(AUTH.email, String(fd.get('pw'))); await afterLogin(); });
  if (k === 'email') return busyBtn(async () => { AUTH.email = String(fd.get('email')).trim(); AUTH.err = ''; await Store.sendCode(AUTH.email); AUTH.step = 'code'; authView(); });
  if (k === 'code') return busyBtn(async () => { await Store.verifyCode(AUTH.email, String(fd.get('code')).trim()); AUTH.err = ''; await afterLogin(); });
  if (k === 'create') return busyBtn(async () => { ME = await Store.createFamily(String(fd.get('name')).trim(), String(fd.get('member'))); S = Store.empty(); S.recs = defaultRecs(); if (fd.get('start') === 'demo') seed(); save(); start(); });
  if (k === 'join') return busyBtn(async () => { ME = await Store.joinFamily(String(fd.get('code')).trim(), String(fd.get('member'))); S = await Store.load(); start(); });
  if (k === 'qa' && PM && PM.length > 1) { const snap = JSON.stringify(S); let tk = 0; PM.forEach(p => { tk += addEvent(p).tk; }); const n = PM.length; PM = null; save(); closeModal(); toast(`${n} éléments ajoutés${tk ? ' · ' + tk + ' tâches créées' : ''}`, snap); OV = {}; return; }
  if (k === 'qa') { const p = cur(); if (!p) { const q = $('#qin'); if (q) q.focus(); return; } const snap = JSON.stringify(S); const r = addEvent(p); save(); closeModal(); if (r.task) { toast(`Tâche pour ${p.who || 'personne'} : ${p.title}`, snap); OV = {}; return; } toast(`${p.title} ajouté${r.n > 1 ? ' pour ' + r.n + ' semaines' : ''}${r.tk ? ' · ' + r.tk + ' tâche' + (r.tk > 1 ? 's' : '') + ' créée' + (r.tk > 1 ? 's' : '') : ''}`, snap); OV = {}; return; }
  if (k === 'dev') { const v = String(($('#devin') || {}).value || '').trim(); if (!v) { $('#devin')?.focus(); return; } const d = parseDev(v), who = f.dataset.p || 'Liam';
    const t = { id: uid(), kind: 'devoir', type: d.type, who, subj: d.subj, what: d.what, label: d.subj + (d.what && d.what !== d.subj ? ' : ' + d.what : ''), due: d.due, test: d.test, steps: d.steps.map(x => ({ t: x, done: false })), done: false, doneAt: null };
    const snap = JSON.stringify(S); if (t.type === 'learn') S.tasks.push(...mkDevs(who, { type: 'learn', subj: d.subj, what: d.what, due: d.due })); else S.tasks.push(t); save(); closeModal(); toast(`${d.subj} noté ${devDue(t)}`, snap); return; }
  if (k === 'lev') {
    const pp = f.dataset.p, t = String(fd.get('t') || '').trim(), d = String(fd.get('d') || ''), who = String(fd.get('w') || pp);
    if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
    let cat = parse(t).cat; if (cat === 'sportA') cat = 'sportE'; if (!CATS[cat] || cat === 'boulot') cat = 'amis'; if (who === 'Famille' && cat === 'sportE') cat = 'amis';
    act(() => { const e = { id: uid(), title: capF(t), date: d, time: String(fd.get('h') || ''), place: String(fd.get('o') || '').trim(), who, cat, raw: t, dur: CATS[cat].d, by: moi(), lc: 1 }; S.events.push(e); S.tasks.push(...genTasks(e)); }, 'Ajouté à l’agenda 📅');
    LCAL = { m: d.slice(0, 7), d }; closeModal(); return;
  }
  if (k === 'hwd') { const pp = f.dataset.p, v = {}; [0, 1, 2, 3, 4, 5, 6].forEach(i => { const t = String(fd.get('d' + i) || ''); v[i] = /^\d{2}:\d{2}$/.test(t) ? t : ''; }); act(() => { S.settings.hwDays = Object.assign({}, S.settings.hwDays, { [pp]: v }); }, 'Heures des devoirs enregistrées ⏰'); closeModal(); return; }
  if (k === 'hw') { const pp = f.dataset.p, t = String(fd.get('t') || ''); if (!/^\d{2}:\d{2}$/.test(t)) return; act(() => { S.settings.hw = Object.assign({}, S.settings.hw, { [pp]: t }); }, 'Heure des devoirs : ' + t.replace(':', 'h') + ' ⏰'); closeModal(); return; }
  if (k === 'tpal') { const pp = f.dataset.p, v = TPALDEF.map((d, i) => ({ at: d.at, t: String(fd.get('t' + i) || '').trim() || d.t, e: String(fd.get('e' + i) || '').trim() || d.e })); act(() => { S.settings.tpal = Object.assign({}, S.settings.tpal, { [pp]: v }); }, 'Récompenses enregistrées 🎁'); closeModal(); return; }
  if (k === 'pal') { const pp = f.dataset.p, v = PALDEF.map((x, i) => ({ t: String(fd.get('t' + i) || '').trim(), e: String(fd.get('e' + i) || '').trim() })); act(() => { S.settings.pal = Object.assign({}, S.settings.pal, { [pp]: v }); }, 'Récompenses enregistrées 🎁'); closeModal(); return; }
  if (k === 'mot') { const pp = f.dataset.p, t = String(fd.get('t') || '').trim(); if (!t) return; act(() => { S.settings.mot = Object.assign({}, S.settings.mot, { [pp]: { t, d: TODAY, by: moi() } }); }, 'Message envoyé à ' + pp + ' 💌'); closeModal(); return; }
  if (k === 'malus') { const pp = f.dataset.p, a = Math.abs(Math.round(+fd.get('o') || +fd.get('a') || 0)), why = String(fd.get('why') || '').trim(); if (!a) return; act(() => { S.tasks.push({ id: uid(), kind: 'malus', who: pp, a, why, due: TODAY, by: moi(), done: true, label: 'Retrait' }); }, '−' + a + (pp === 'Tim' ? ' pièce' + (a > 1 ? 's' : '') : ' points') + ' pour ' + pp); closeModal(); return; }
  if (k === 'ladd') { const pp = f.dataset.p, d = { type: fd.get('type'), subj: fd.get('subj'), what: String(fd.get('what') || '').trim(), due: fd.get('due') || fd.get('dd') }; if (!d.what) d.what = TYPN[d.type] || 'Devoir'; act(() => { S.tasks.push(...mkDevs(pp, d)); }, 'Noté ✓'); ding(1); if (fd.get('more')) { lAddSheet(pp); } else closeModal(); return; }
  if (k === 'tresor') { const pp = f.dataset.p, t = String(fd.get('t') || '').trim(), n = Math.max(5, +fd.get('n') || 50); if (!t) return; act(() => { S.settings.tresor = Object.assign({}, S.settings.tresor, { [pp]: { t, n } }); }, 'Trésor enregistré 🌟'); closeModal(); return; }
  if (k === 'goal') { const pp = f.dataset.p, t = String(fd.get('t') || '').trim(), a = +fd.get('a') || 0; if (!t || !a) return; act(() => { S.settings.goal = Object.assign({}, S.settings.goal, { [pp]: { t, a } }); }, 'Objectif enregistré 🎯'); closeModal(); return; }
  if (k === 'note') { const pp = f.dataset.p, sc = +fd.get('score'), mx = +fd.get('max') || 20; if (isNaN(sc)) return; const subj = String(fd.get('subj')); const before = cagOf(pp).pts;
    act(() => { S.tasks.push({ id: uid(), kind: 'note', who: pp, subj, score: sc, max: mx, due: String(fd.get('d') || TODAY), done: true, label: `Note ${subj} ${sc}/${mx}` }); }); const g = cagOf(pp).pts - before; closeModal(); toast(g > 0 ? `Résultat ajouté : +${g} points pour ${pp} 🎉` : 'Résultat ajouté'); return; }
  if (k === 'rules') { const pp = f.dataset.p, r = {}; ['ex', 'learn', 'test', 'theo', 'start', 'g60', 'g80', 'seuil', 'euros'].forEach(n => { const v = +fd.get(n); if (v >= 0 && fd.get(n) !== '') r[n] = v; }); act(() => { S.settings.cag = Object.assign({}, S.settings.cag, { [pp]: Object.assign({}, cagRules(pp), r) }); }, 'Règles enregistrées'); closeModal(); return; }
  if (k === 'photo') { const add = []; PH_ITEMS.forEach((x, i) => { if (!fd.get('on' + i)) return; add.push(...mkDevs(PH_WHO, { subj: fd.get('subj' + i), what: fd.get('what' + i), type: fd.get('type' + i), due: fd.get('due' + i) })); });
    if (!add.length) { closeModal(); return; } const snap = JSON.stringify(S); S.tasks.push(...add); save(); closeModal(); toast(`${add.length} devoir${add.length > 1 ? 's' : ''} ajouté${add.length > 1 ? 's' : ''} 📸`, snap); return; }
  if (k === 'devstep') { const v = String(fd.get('v') || '').trim(), t = S.tasks.find(x => x.id === id); if (!v || !t) return; act(() => { t.steps.push({ t: capF(v), done: false }); t.done = false; t.doneAt = null; }); devDetail(id); return; }
  if (k === 'ask') { const v = String(($('#askin') || {}).value || '').trim(); if (v) sendAsk(v); return; }
  if (k === 'evtask') { const v = String(fd.get('v') || '').trim(), e = S.events.find(x => x.id === id); if (!v || !e) return; const t = { id: uid(), ev: id, label: v[0].toUpperCase() + v.slice(1), due: e.date > TODAY ? addD(e.date, -1) : TODAY, who: KIDS.includes(e.who) && e.who === 'Liam' ? 'Liam' : null, done: false, kind: 'task', sub: '' }; act(() => S.tasks.push(t)); EV[id] = e; pickWho(t); return; }
  if (k === 'idea' || k === 'gift') { const v = String(fd.get('v') || '').trim(), fr = S.friends.find(x => x.id === id); if (!v || !fr) return; act(() => { if (k === 'idea') fr.ideas.push(v); else fr.gifts.push({ y: +TODAY.slice(0, 4), g: v }); }); frView(id); return; }
  if (k === 'ev') { const e = S.events.find(x => x.id === id); if (!e) return; act(() => updateEvent(e, { title: String(fd.get('title') || e.title).trim(), date: String(fd.get('date') || e.date), time: String(fd.get('time') || ''), place: String(fd.get('place') || '').trim(), who: String(fd.get('who')), cat: String(fd.get('cat')) }), 'Événement modifié'); closeModal(); return; }
  if (k === 'fr') { const name = String(fd.get('name') || '').trim(); if (!name) return; const bd = String(fd.get('bday') || ''); let fid = id; act(() => { let fr = S.friends.find(x => x.id === id); if (!fr) { fr = { id: uid(), ideas: [], gifts: [] }; S.friends.push(fr); } fid = fr.id; Object.assign(fr, { name, child: String(fd.get('child')), parents: String(fd.get('parents') || '').trim() }); if (bd) { fr.bday = bd.slice(5); fr.approx = false; } else if (!fr.bday) fr.bday = TODAY.slice(5); }, 'Fiche enregistrée'); frView(fid); return; }
  if (k === 'set') { act(() => { S.settings.budget = Math.max(0, +fd.get('budget') || 0); S.settings.rsvp = Math.max(1, +fd.get('rsvp') || 15); S.recs.forEach(r => { const w = +fd.get('w_' + r.id); if (w > 0) r.weeks = w; }); const nl = String(fd.get('nl') || '').trim(), nn = +fd.get('nn'); if (nl && nn > 0) { const key = nl.toLowerCase().split(/\s/)[0]; S.recs.push({ id: uid(), label: nl, key, cat: /coiff/.test(key) ? 'coiffeur' : 'medical', who: String(fd.get('nw')), weeks: nn, last: TODAY }); } }, 'Réglages enregistrés'); closeModal(); return; }
  if (k === 'feed') { const url = String(fd.get('url') || '').trim().replace(/^webcal:\/\//i, 'https://'); if (!/^https:\/\//i.test(url)) { toast('Le lien doit commencer par https:// ou webcal://'); return; }
    act(() => { S.feeds.push({ id: uid(), label: String(fd.get('label')).trim(), url, who: String(fd.get('who')), cat: String(fd.get('cat')), last: 0, err: '' }); }); closeModal(); await syncFeeds(true); return; }
}
function onInput(ev) {
  const t = ev.target;
  if (t.classList && t.classList.contains('phin') && ev.type === 'change') { const fl = t.files && t.files[0]; const who = t.dataset.p; t.value = ''; if (fl) onPhoto(fl, who); return; }
  if (t.id === 'devin') { devPrev(); return; }
  if (t.dataset && t.dataset.dd && ev.type === 'change') { const x = S.tasks.find(y => y.id === t.dataset.dd); if (x && t.value) act(() => { x.due = t.value; }); return; }
  if (t.id === 'qin') { if (!t.value.trim()) OV = {}; renderPrev(); return; }
  if (t.dataset && t.dataset.o && P) { const k = t.dataset.o; OV[k] = t.type === 'checkbox' ? t.checked : t.value; P = Object.assign(P, OV); updSum(); }
}

/* ---------- Démarrage ---------- */
function shell() {
  $('#root').innerHTML = `<header class="top" id="hdr"></header><main class="wrap" id="main"></main><div class="fabs" id="fab"><button class="fab" data-a="fab" aria-label="Ajouter en écrivant">+</button></div><nav class="tabs" id="tabs" aria-label="Vues"></nav><div class="modal" id="modal"><div class="sheet" id="sheet" role="dialog" aria-modal="true"></div></div><div id="toast" role="status"></div>`;
  document.addEventListener('click', onClick);
  document.addEventListener('submit', onSubmit);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onInput);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal').classList.contains('open')) closeModal(); });
  addEventListener('hashchange', () => { render(); const mm = $('#main'); if (mm) { mm.classList.remove('enter'); void mm.offsetWidth; mm.classList.add('enter'); } try { scrollTo(0, 0); } catch (e) {} });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S) { render(); syncFeeds(false); } });
}
function start() {
  try { if (Store.cloud && !S.settings.lecon6) { const c = Object.assign({}, S.settings.cag); c.Liam = Object.assign({}, c.Liam, { ex: 3, learn: 6 }); S.settings.cag = c; S.settings.lecon6 = 1; save(); }
    if (Store.cloud && !S.settings.notes57) { const c = Object.assign({}, S.settings.cag); c.Liam = Object.assign({}, c.Liam, { g60: 5, g80: 7 }); S.settings.cag = c; S.settings.notes57 = 1; save(); } } catch (e) {}
  S.tasks.forEach(t => { if (t.subj === 'Histoire' || t.subj === 'Géo') t.subj = 'Histoire/Géo'; });
  try { if (!Store.cloud && !localStorage.getItem('famille-tim-demo')) { localStorage.setItem('famille-tim-demo', '1');
    S.settings.tresor = Object.assign({}, S.settings.tresor, { Tim: { t: 'Une sortie au cinéma', n: 50 } });
    [[-3, ['dev', 'linge', 'sac']], [-2, ['dev', 'sac']], [-1, ['dev', 'linge', 'sac']]].forEach(([o, ks]) => ks.forEach(k => S.tasks.push({ id: uid(), kind: 'habit', who: 'Tim', k, due: addD(TODAY, o), done: true, label: k }))); save(); } } catch (e) {}
  try { if (!Store.cloud && !localStorage.getItem('famille-cag-demo')) { localStorage.setItem('famille-cag-demo', '1');
    S.settings.goal = Object.assign({}, S.settings.goal, { Liam: { t: 'Écouteurs sans fil', a: 30 } });
    S.tasks.push({ id: uid(), kind: 'note', who: 'Liam', subj: 'Néerlandais', score: 11, max: 20, due: addD(TODAY, -12), done: true, label: 'Note Néerlandais 11/20' }, { id: uid(), kind: 'note', who: 'Liam', subj: 'Néerlandais', score: 14, max: 20, due: addD(TODAY, -2), done: true, label: 'Note Néerlandais 14/20' }); save(); } } catch (e) {}
  try { if (!Store.cloud && !localStorage.getItem('famille-dev-demo2')) { localStorage.setItem('famille-dev-demo2', '1');
    const past = (txt, due, ats) => { const d = parseDev(txt); S.tasks.push({ id: uid(), kind: 'devoir', who: 'Liam', subj: d.subj, what: d.what, label: d.subj + ' : ' + d.what, due, test: d.test, steps: d.steps.map((x, k) => ({ t: x, done: true, at: ats[Math.min(k, ats.length - 1)] })), done: true, doneAt: ats[ats.length - 1] }); };
    past('contrôle de géo', addD(TODAY, -1), [addD(TODAY, -4), addD(TODAY, -3), addD(TODAY, -2)]); past('anglais exercices page 12', addD(TODAY, -1), [addD(TODAY, -2)]); past('étudier la leçon de sciences', TODAY, [addD(TODAY, -1), addD(TODAY, -1)]); save(); } } catch (e) {}
  try { if (!Store.cloud && !localStorage.getItem('famille-dev-demo')) { localStorage.setItem('famille-dev-demo', '1');
    const mk = (who, txt) => { const d = parseDev(txt); S.tasks.push({ id: uid(), kind: 'devoir', who, subj: d.subj, what: d.what, label: d.subj + ' : ' + d.what, due: d.due, test: d.test, steps: d.steps.map(x => ({ t: x, done: false })), done: false, doneAt: null }); };
    mk('Liam', 'contrôle de maths demain'); mk('Liam', 'néerlandais exercices page 18 pour jeudi'); mk('Liam', 'étudier la leçon d’histoire pour vendredi'); mk('Tim', 'dictée lundi'); save(); } } catch (e) {}
  S.feeds = S.feeds || []; S.recs = S.recs || []; S.friends = S.friends || [];
  const old = addD(TODAY, -90), oldEv = new Set(S.events.filter(e => e.date < old).map(e => e.id));
  if (oldEv.size) { S.events = S.events.filter(e => !oldEv.has(e.id)); S.tasks = S.tasks.filter(t => !oldEv.has(t.ev)); save(); }
  render();
  const u = new URL(location.href), shared = [u.searchParams.get('title'), u.searchParams.get('text')].filter(Boolean).join(' ').trim();
  if (shared && !isKid()) { history.replaceState(null, '', location.pathname + location.hash); addSheet(shared.slice(0, 200)); }
  syncFeeds(false);
}
async function afterLogin() {
  const m = await Store.membership();
  if (!m) { AUTH = { step: 'email', email: '', err: '' }; return authView(); }
  if (m.none) { AUTH.step = 'family'; return authView(); }
  ME = m;
  const cached = Store.cached(); if (cached) { S = cached; start(); }
  try { S = await Store.load(); start(); } catch (e) { if (!S) { S = Store.empty(); start(); } }
}
async function boot() {
  shell();
  if (!Store.cloud) { S = Store.cached(); if (!S) { seed(); save(); } start(); return; }
  try { const ses = await Store.session(); if (!ses) return authView(); await afterLogin(); }
  catch (e) { const c = Store.cached(); if (c && ME) { S = c; start(); } else { AUTH.err = errMsg(e); authView(); } }
}
boot();
})();
