// Pont natif : expose window.MNE_NATIVE pour l'ouverture/l'enregistrement des fichiers.
// Bureau (Tauri) : boîtes de dialogue natives. Mobile (Capacitor) : dossier Documents + partage.
// Dans un simple navigateur, MNE_NATIVE reste absent et la page utilise le téléchargement classique.
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { open, save } from '@tauri-apps/plugin-dialog';
import { readFile, writeFile } from '@tauri-apps/plugin-fs';

const ext = name => (name.match(/\.(\w+)$/) || [, 'xlsx'])[1].toLowerCase();
const base64 = blob => new Promise((ok, ko) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = () => ko(r.error);
  r.readAsDataURL(blob);
});

if (window.__TAURI_INTERNALS__) {
  window.MNE_NATIVE = {
    kind: 'desktop',
    async openFile() {
      const path = await open({ multiple: false, directory: false, filters: [{ name: 'Excel', extensions: ['xlsx', 'xls', 'xlsm'] }] });
      if (!path) return null;
      const data = await readFile(path);
      return { path, name: path.split(/[\\/]/).pop(), buf: data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) };
    },
    async saveFile(blob, name, path) {
      const target = await save({ defaultPath: path || name, filters: [{ name: 'Excel', extensions: [ext(name)] }] });
      if (!target) return { cancel: true };
      await writeFile(target, new Uint8Array(await blob.arrayBuffer()));
      return { where: target };
    },
  };
} else if (Capacitor.isNativePlatform()) {
  const ios = Capacitor.getPlatform() === 'ios';
  window.MNE_NATIVE = {
    kind: Capacitor.getPlatform(),
    async saveFile(blob, name) {
      const data = await base64(blob);
      let uri, where = '';
      try {
        uri = (await Filesystem.writeFile({ path: 'MassarNoteEdit/' + name, data, directory: Directory.Documents, recursive: true })).uri;
        where = ios ? 'Fichiers › Sur mon iPhone › Massar Note Edit › MassarNoteEdit' : 'Documents/MassarNoteEdit';
      } catch {
        // Android ≤ 10 ou fichier d'une ancienne installation : on passe par le cache puis le partage
        uri = (await Filesystem.writeFile({ path: name, data, directory: Directory.Cache })).uri;
      }
      try { await Share.share({ title: name, files: [uri] }); } catch { /* partage fermé par l'utilisateur */ }
      return { where };
    },
  };
}
