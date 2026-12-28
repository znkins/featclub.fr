// Prépare une photo pour le site : la convertit en WebP à plusieurs largeurs
// dans assets/img/, puis remet à jour _data/images.yml (dimensions lues par
// l'inclusion « img.html »).
//
//   node tools/images.mjs <photo> <nom> [--rogner x,y,largeur,hauteur] [--largeurs 640,1280,1920]
//
// Sans argument, le script se contente de régénérer _data/images.yml à partir
// de ce qui se trouve dans assets/img/.
import { readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dossier = path.join(racine, 'assets', 'img');
const [source, nom, ...options] = process.argv.slice(2);

const option = (cle) => {
  const i = options.indexOf(`--${cle}`);
  return i === -1 ? null : options[i + 1].split(',').map(Number);
};

if (source && nom) {
  if (!/^[a-z0-9-]+$/.test(nom)) throw new Error('Le nom ne contient que des minuscules, des chiffres et des tirets.');
  let image = sharp(source, { limitInputPixels: false }).rotate();
  const rognage = option('rogner');
  if (rognage) {
    const [left, top, width, height] = rognage;
    image = image.extract({ left, top, width, height });
  }
  const tampon = await image.toBuffer();
  const { width: largeurSource } = await sharp(tampon).metadata();
  const demandees = option('largeurs') ?? [640, 1280, 1920];
  const largeurs = [...new Set(demandees.map((l) => Math.min(l, largeurSource)))];
  for (const largeur of largeurs) {
    await sharp(tampon)
      .resize({ width: largeur })
      .webp({ quality: 76, effort: 5 })
      .toFile(path.join(dossier, `${nom}-${largeur}.webp`));
  }
  console.log(`${nom} : ${largeurs.join(', ')} px`);
}

// Index des images : une ligne par photo, largeurs croissantes.
const images = new Map();
for (const fichier of (await readdir(dossier)).sort()) {
  const trouve = fichier.match(/^(.+)-(\d+)\.webp$/);
  if (!trouve) continue;
  const { width, height } = await sharp(path.join(dossier, fichier)).metadata();
  const entree = images.get(trouve[1]) ?? [];
  entree.push({ largeur: width, hauteur: height });
  images.set(trouve[1], entree);
}
let yaml = '# Fichier généré par tools/images.mjs : ne pas modifier à la main.\n';
for (const [cle, tailles] of images) {
  tailles.sort((a, b) => a.largeur - b.largeur);
  const plusGrande = tailles.at(-1);
  yaml += `${cle}: { w: ${plusGrande.largeur}, h: ${plusGrande.hauteur}, l: [${tailles.map((t) => t.largeur).join(', ')}] }\n`;
}
await writeFile(path.join(racine, '_data', 'images.yml'), yaml);
