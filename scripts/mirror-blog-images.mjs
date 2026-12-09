// One-off: descarga las imágenes del blog alojadas en cdn.marblism.com,
// las guarda en public/images/blog/ con nombres descriptivos (WebP ≤1600 px)
// y reemplaza las URLs en src/data/blogs.ts.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const FILE = 'src/data/blogs.ts';
const OUT = 'public/images/blog';
let src = fs.readFileSync(FILE, 'utf-8');
fs.mkdirSync(OUT, { recursive: true });

const slugify = (t) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').slice(0, 8).join('-');

const names = new Map(); // url -> name
const used = new Set();
const take = (base) => { let n = base || 'imagen-blog', i = 2; while (used.has(n)) n = `${base}-${i++}`; used.add(n); return n; };

// 1) imágenes dentro del contenido: usar su alt
for (const m of src.matchAll(/<img[^>]*?src="(https:\/\/cdn\.marblism\.com\/[^"]+)"[^>]*?alt="([^"]*)"/g)) {
  if (!names.has(m[1])) names.set(m[1], take(slugify(m[2])));
}
for (const m of src.matchAll(/<img[^>]*?alt="([^"]*)"[^>]*?src="(https:\/\/cdn\.marblism\.com\/[^"]+)"/g)) {
  if (!names.has(m[2])) names.set(m[2], take(slugify(m[1])));
}
// 2) portadas (imageUrl): usar el slug del artículo
for (const m of src.matchAll(/slug:\s*'([^']+)'[\s\S]*?imageUrl:\s*'(https:\/\/cdn\.marblism\.com\/[^']+)'/g)) {
  if (!names.has(m[2])) names.set(m[2], take(`portada-${m[1]}`.split('-').slice(0, 9).join('-')));
}
// 3) cualquier otra
for (const m of src.matchAll(/https:\/\/cdn\.marblism\.com\/[A-Za-z0-9_.-]+/g)) {
  if (!names.has(m[0])) names.set(m[0], take('imagen-blog'));
}

let ok = 0, fail = 0;
for (const [url, name] of names) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const out = path.join(OUT, `${name}.webp`);
    await sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    src = src.split(url).join(`/images/blog/${name}.webp`);
    ok++;
    console.log(`OK  ${url} -> ${out} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
  } catch (e) {
    fail++;
    console.log(`ERR ${url}: ${e.message}`);
  }
}
fs.writeFileSync(FILE, src);
console.log(`Listo: ${ok} imágenes copiadas, ${fail} errores.`);
