/**
 * Synchronisation contrôlée GitHub → Google Drive pour Le Langage du Vivant.
 * Exécuter dans script.google.com avec le service avancé « Drive API » (v3).
 * Ne crée aucun doublon : remplace uniquement les IDs explicitement autorisés.
 */
const LV_SYNC = {
  repo: 'cabanasuzy-cpu/le-langage-du-vivant',
  branch: 'main',
  files: [
    {path: 'daniel-8.html', driveId: '1CFGXy9p-EFyz5CnC08vVGeZmyEes7Q-r',
     name: 'daniel-8.html', expected: 'Daniel 8',
     driveFingerprint: '481b83a6'}
  ]
};
function lvEmpreinte_(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}
function verifierSynchronisation() { return lvSynchroniser_(false); }
function synchroniserGithubVersDrive() { return lvSynchroniser_(true); }
function lvSynchroniser_(write) {
  const log = [];
  for (const item of LV_SYNC.files) {
    const url = 'https://raw.githubusercontent.com/' + LV_SYNC.repo + '/' +
      LV_SYNC.branch + '/' + item.path.split('/').map(encodeURIComponent).join('/');
    const response = UrlFetchApp.fetch(url, {muteHttpExceptions: true});
    if (response.getResponseCode() !== 200)
      throw new Error('GitHub HTTP ' + response.getResponseCode() + ': ' + item.path);
    const html = response.getContentText('UTF-8');
    if (html.length < 1000 || !/^\s*<!doctype html/i.test(html) ||
        !html.includes(item.expected) || !html.includes('</html>'))
      throw new Error('Contenu HTML non valide: ' + item.path);
    const file = DriveApp.getFileById(item.driveId);
    if (file.getName() !== item.name || file.getMimeType() !== 'text/html')
      throw new Error('Fichier Drive inattendu: ' + item.driveId);
    const before = file.getBlob().getDataAsString('UTF-8');
    if (before === html) { log.push(item.path + ': identique'); continue; }
    if (!write) {
      log.push(item.path + ': mise à jour nécessaire (' + before.length + ' → ' + html.length + ' caractères)');
      continue;
    }
    if (lvEmpreinte_(before) !== item.driveFingerprint)
      throw new Error('Drive a changé depuis la vérification : écriture annulée pour ' + item.path);
    Drive.Files.update({}, item.driveId,
      Utilities.newBlob(html, 'text/html', item.name),
      {fields: 'id,name,mimeType,size'});
    const after = DriveApp.getFileById(item.driveId).getBlob().getDataAsString('UTF-8');
    if (after !== html) throw new Error('Échec vérification après écriture: ' + item.path);
    log.push(item.path + ': synchronisé et vérifié');
  }
  Logger.log(log.join('\n'));
  return log;
}
