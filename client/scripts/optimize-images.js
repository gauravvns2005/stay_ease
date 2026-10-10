import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '../src/assets');
const publicDir = path.resolve(__dirname, '../public');

async function optimize() {
  const images = ['hero1', 'hero', 'hero2'];
  for (const name of images) {
    const input = path.join(assetsDir, `${name}.jpg`);
    if (!fs.existsSync(input)) continue;

    const outWebp = path.join(assetsDir, `${name}.webp`);
    const outJpg = path.join(assetsDir, `${name}.jpg.bak`);
    
    // Backup original if not yet backed up
    if (!fs.existsSync(outJpg)) {
      fs.copyFileSync(input, outJpg);
    }

    // Generate webp (ultra fast, modern format)
    await sharp(outJpg)
      .resize(1920, null, { withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(outWebp);

    // Overwrite jpg with high-quality optimized version
    const tempJpg = path.join(assetsDir, `${name}_temp.jpg`);
    await sharp(outJpg)
      .resize(1920, null, { withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(tempJpg);

    fs.copyFileSync(tempJpg, input);
    fs.unlinkSync(tempJpg);

    // Also put a copy in public for direct preloading if needed
    fs.copyFileSync(outWebp, path.join(publicDir, `${name}.webp`));

    const webpSize = fs.statSync(outWebp).size;
    const jpgSize = fs.statSync(input).size;
    console.log(`${name}: WebP = ${(webpSize / 1024).toFixed(1)} KB, JPG = ${(jpgSize / 1024).toFixed(1)} KB`);
  }
}

optimize().catch(console.error);
