/**
 * SUPERFIGHTS — Les Gaulois MMA
 * Serveur de l'appli (Google Apps Script), relié à la feuille Google Sheets « Superfights ».
 *
 * 1. Dans la feuille : Extensions > Apps Script, colle tout ce fichier à la place du contenu.
 * 2. Remplace CODE ci-dessous par un code à toi (il sera demandé une seule fois dans l'appli).
 * 3. Enregistre, choisis la fonction « setup » et clique sur Exécuter. Accepte les autorisations.
 * 4. Déployer > Nouveau déploiement > type Application Web
 *    - Exécuter en tant que : Moi
 *    - Qui peut accéder : Tout le monde
 *    Copie l'URL obtenue et envoie-la à Claude.
 */

// ====== À RÉGLER ======
const CODE = 'change-moi';
// =======================

const TABLES = {
  Eleves:      ['id', 'prenom', 'nom', 'ajoute_le'],
  SuperFights: ['id', 'date', 'discipline', 'format', 'statut', 'nb_eleves', 'equipe_gagnante', 'vainqueur', 'donnees'],
  Combats:     ['super_fight_id', 'date', 'discipline', 'ordre', 'etape', 'bleu', 'rouge', 'resultat'],
  Reglages:    ['cle', 'valeur']
};

function setup() {
  if (!CODE || CODE === 'change-moi') throw new Error('Remplace CODE par un code à toi (en haut du script), enregistre, puis relance setup.');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  migrerEleves(ss);
  Object.keys(TABLES).forEach(function (nom) {
    let sh = ss.getSheetByName(nom);
    if (!sh) sh = ss.insertSheet(nom);
    const cols = TABLES[nom];
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#1f1f1f').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  ['Feuille 1', 'Sheet1', 'Feuille1'].forEach(function (n) {
    const f = ss.getSheetByName(n);
    if (f && f.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(f);
  });
  ss.getSheetByName('Reglages').hideSheet();
  Logger.log('Installation terminée.');
}

function doGet() {
  return sortie({ ok: true, appli: 'Superfights' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return sortie({ ok: false, error: 'Requête invalide.' }); }
  if (String(req.code || '') !== CODE) return sortie({ ok: false, error: 'code' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = req.data || {};
    switch (req.action) {
      case 'tout': return sortie(tout());
      case 'eleve':
        if (d.suppr) supprimer('Eleves', 'id', d.id);
        else ecrire('Eleves', 'id', { id: d.id, prenom: d.prenom != null ? d.prenom : d.nom, nom: d.nom_famille || '', ajoute_le: d.ajoute_le || '' });
        return sortie({ ok: true });
      case 'superfight':
        if (d.suppr) { supprimer('SuperFights', 'id', d.id); supprimer('Combats', 'super_fight_id', d.id); }
        else {
          ecrire('SuperFights', 'id', {
            id: d.id, date: d.date, discipline: d.discipline, format: d.format, statut: d.statut,
            nb_eleves: String(d.nb_eleves), equipe_gagnante: d.equipe_gagnante || '', vainqueur: d.vainqueur || '',
            donnees: JSON.stringify(d.donnees)
          });
          supprimer('Combats', 'super_fight_id', d.id);
          const rows = (d.combats || []).map(function (c, i) {
            return [d.id, d.date, d.discipline, String(i + 1), c.etape || '', c.bleu, c.rouge, c.resultat || ''];
          });
          if (rows.length) {
            const sh = feuille('Combats');
            sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setNumberFormat('@').setValues(rows);
          }
        }
        return sortie({ ok: true });
      case 'reglages':
        ecrire('Reglages', 'cle', { cle: 'app', valeur: JSON.stringify(d.valeur) });
        return sortie({ ok: true });
    }
    return sortie({ ok: false, error: 'Action inconnue.' });
  } catch (err) {
    return sortie({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function tout() {
  const eleves = lire('Eleves').map(function (r) { return { id: r.id, first: r.prenom, last: r.nom, name: (r.prenom + ' ' + r.nom).trim(), created: Number(r.ajoute_le) || 0 }; });
  const events = [];
  lire('SuperFights').forEach(function (r) { try { events.push(JSON.parse(r.donnees)); } catch (e) {} });
  const reg = lire('Reglages').find(function (r) { return r.cle === 'app'; });
  let settings = null;
  try { settings = reg ? JSON.parse(reg.valeur) : null; } catch (e) {}
  return { ok: true, eleves: eleves, events: events, settings: settings };
}

// Ancienne version : une seule colonne « nom » avec prénom et nom ensemble.
function migrerEleves(ss) {
  const sh = ss.getSheetByName('Eleves');
  if (!sh || sh.getLastColumn() < 2) return;
  const h = sh.getRange(1, 1, 1, 3).getValues()[0];
  if (h[1] !== 'nom' || h[2] !== 'ajoute_le') return;
  sh.insertColumnBefore(2);
  const n = sh.getLastRow() - 1;
  if (n < 1) return;
  const vals = sh.getRange(2, 3, n, 1).getValues().map(function (r) {
    const t = String(r[0]).trim(), i = t.indexOf(' ');
    return i < 0 ? [t, ''] : [t.slice(0, i), t.slice(i + 1)];
  });
  sh.getRange(2, 2, n, 2).setNumberFormat('@').setValues(vals);
}

/* ---------- Outils feuille ---------- */
function feuille(nom) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nom);
  if (!sh) throw new Error('Onglet manquant : ' + nom + '. Lance setup.');
  return sh;
}
function lire(nom) {
  const sh = feuille(nom), cols = TABLES[nom], n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, cols.length).getValues().map(function (v, i) {
    const o = { _ligne: i + 2 };
    cols.forEach(function (c, j) { o[c] = String(v[j]); });
    return o;
  });
}
function ecrire(nom, cle, obj) {
  const sh = feuille(nom), cols = TABLES[nom];
  const ligne = cols.map(function (c) { return obj[c] == null ? '' : String(obj[c]); });
  const ex = lire(nom).find(function (r) { return r[cle] === String(obj[cle]); });
  const row = ex ? ex._ligne : sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, cols.length).setNumberFormat('@').setValues([ligne]);
}
function supprimer(nom, cle, val) {
  const sh = feuille(nom);
  const rows = lire(nom).filter(function (r) { return r[cle] === String(val); }).map(function (r) { return r._ligne; });
  rows.sort(function (a, b) { return b - a; }).forEach(function (r) { sh.deleteRow(r); });
}
function sortie(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
