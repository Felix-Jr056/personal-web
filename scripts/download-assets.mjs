import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const assets = [
  // SVG logos and icons
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/4_33_bianco.svg', dest: 'public/images/logo-loading-white.svg' },
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/insule_bianco.svg', dest: 'public/images/logo-white.svg' },
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/insule.svg', dest: 'public/images/logo-dark.svg' },
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/icon.svg', dest: 'public/images/icon-arrow.svg' },
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/icon-bianca.svg', dest: 'public/images/icon-arrow-white.svg' },
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/tasto.svg', dest: 'public/images/tasto.svg' },
  // Video
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/img/canvas.mp4', dest: 'public/videos/canvas.mp4' },
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/01/video.mp4', dest: 'public/videos/presentation.mp4' },
  // Photos
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/03/1-cropped.jpg', dest: 'public/images/community-photo.jpg' },
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/03/7.jpg', dest: 'public/images/insulae-photo.jpg' },
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/03/foto-ok.jpg', dest: 'public/images/research-photo.jpg' },
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/03/5-cropped.jpg', dest: 'public/images/project-photo.jpg' },
  // Favicon and certification
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/04/favicon-512-300x300.png', dest: 'public/seo/favicon-512.png' },
  { url: 'https://www.insulaesrl.it/wp-content/uploads/2026/04/LOGO-SGS-ACCREDIA.png', dest: 'public/images/logo-accredia.png' },
  // Font
  { url: 'https://www.insulaesrl.it/wp-content/themes/insulae/fonts/barlow-sc-400.woff2', dest: 'public/fonts/barlow-sc-400.woff2' },
];

async function download(url, destRel) {
  const dest = join(ROOT, destRel);
  await mkdir(dirname(dest), { recursive: true });
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(30000)
    });
    if (!res.ok) {
      console.warn(`  SKIP ${url} → ${res.status}`);
      return;
    }
    const buf = await res.arrayBuffer();
    await writeFile(dest, Buffer.from(buf));
    console.log(`  ✓ ${destRel} (${(buf.byteLength / 1024).toFixed(0)}KB)`);
  } catch (err) {
    console.warn(`  ✗ ${url} → ${err.message}`);
  }
}

// Download 4 at a time
async function batchDownload(assets) {
  for (let i = 0; i < assets.length; i += 4) {
    const batch = assets.slice(i, i + 4);
    await Promise.all(batch.map(a => download(a.url, a.dest)));
  }
}

console.log('Downloading assets...');
await batchDownload(assets);
console.log('Done.');
