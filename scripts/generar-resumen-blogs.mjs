/**
 * Genera src/data/blogs-resumen.ts a partir de src/data/blogs.ts.
 *
 * El índice del blog y el bloque de Inicio solo necesitan título, resumen,
 * fecha, categorías e imagen. El texto completo de los artículos (~170 KB)
 * se descarga únicamente al abrir un artículo.
 *
 * Corre solo antes de `npm run build` y `npm run dev` (prebuild / predev).
 * Sin dependencias: Node puro.
 */
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve('src/data/blogs.ts');
const OUT = path.resolve('src/data/blogs-resumen.ts');
const PUBLIC_SMALL = path.resolve('public/images/blog/small');
const ASSETS_SMALL = path.resolve('src/assets/images/small');

const src = fs.readFileSync(SRC, 'utf-8');

function readField(block, name) {
  const m = block.match(new RegExp(`\\b${name}:\\s*(['"\`])`));
  if (!m) return null;
  const quote = m[1];
  let i = m.index + m[0].length;
  let out = '';
  while (i < block.length) {
    const ch = block[i];
    if (ch === '\\') { out += block[i + 1]; i += 2; continue; }
    if (ch === quote) break;
    out += ch;
    i++;
  }
  return out;
}

function readArray(block, name) {
  const m = block.match(new RegExp(`\\b${name}:\\s*\\[([^\\]]*)\\]`));
  return m ? [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]) : null;
}

// imageUrl puede ser texto ('/images/blog/x.webp') o una imagen importada (imgCancun)
function readImage(block) {
  const m = block.match(/\bimageUrl:\s*([^,\n]+)/);
  if (!m) return { kind: 'text', value: '/logo.png' };
  const v = m[1].trim();
  if (/^['"]/.test(v)) return { kind: 'text', value: v.slice(1, -1) };
  return { kind: 'import', value: v };
}

const imports = Object.fromEntries(
  [...src.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"];?/g)].map((m) => [m[1], m[2]])
);

const listMatch = src.match(/const ALL_BLOGS:\s*BlogPost\[\]\s*=\s*\[([\s\S]*)\];/);
if (!listMatch) throw new Error('No se encontró ALL_BLOGS en src/data/blogs.ts');

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const dateValue = (d) => {
  const p = (d || '').split(' ');
  return p.length === 3 ? new Date(+p[2], MONTHS[p[1]] ?? 0, +p[0]).getTime() : 0;
};

const posts = listMatch[1]
  .split(/\n\s{2}\{\s*\n\s*id:/)
  .slice(1)
  .map((raw) => {
    const block = 'id:' + raw;
    const slug = readField(block, 'slug');
    const title = readField(block, 'title');
    if (!slug || !title) return null;
    return {
      id: readField(block, 'id'),
      slug,
      title,
      seoTitle: readField(block, 'seoTitle'),
      seoDescription: readField(block, 'seoDescription'),
      keywords: readField(block, 'keywords'),
      excerpt: readField(block, 'excerpt') || '',
      date: readField(block, 'date') || '',
      category: readField(block, 'category') || 'Aviación',
      categories: readArray(block, 'categories'),
      image: readImage(block),
    };
  })
  .filter(Boolean)
  // Mismo orden que DEFAULT_BLOGS (más reciente primero; sort estable)
  .sort((a, b) => dateValue(b.date) - dateValue(a.date));

// Miniatura: versión de 640 px si existe
const neededImports = new Map();
function imageExpr(img, forThumb) {
  if (img.kind === 'text') {
    if (forThumb && img.value.startsWith('/images/blog/')) {
      const small = path.join(PUBLIC_SMALL, path.basename(img.value));
      if (fs.existsSync(small)) return JSON.stringify('/images/blog/small/' + path.basename(img.value));
    }
    return JSON.stringify(img.value);
  }
  const file = imports[img.value];
  if (!file) throw new Error(`Imagen importada sin import: ${img.value}`);
  if (forThumb) {
    const base = path.basename(file, path.extname(file));
    const smallName = `${base}-640.webp`;
    if (fs.existsSync(path.join(ASSETS_SMALL, smallName))) {
      const id = img.value + 'Thumb';
      neededImports.set(id, `../assets/images/small/${smallName}`);
      return id;
    }
  }
  neededImports.set(img.value, file);
  return img.value;
}

const str = (v) => (v == null ? 'undefined' : JSON.stringify(v));
const rows = posts.map((p) => {
  const imageUrl = imageExpr(p.image, false);
  const thumbUrl = imageExpr(p.image, true);
  return `  {
    id: ${str(p.id)},
    slug: ${str(p.slug)},
    title: ${str(p.title)},
    seoTitle: ${str(p.seoTitle)},
    seoDescription: ${str(p.seoDescription)},
    keywords: ${str(p.keywords)},
    excerpt: ${str(p.excerpt)},
    imageUrl: ${imageUrl},
    thumbUrl: ${thumbUrl},
    date: ${str(p.date)},
    category: ${str(p.category)},
    categories: ${p.categories ? JSON.stringify(p.categories) : 'undefined'},
  }`;
});

const out = `// ARCHIVO GENERADO por scripts/generar-resumen-blogs.mjs a partir de src/data/blogs.ts.
// No lo edites a mano: edita blogs.ts; este archivo se regenera en cada build.
${[...neededImports].map(([id, file]) => `import ${id} from '${file}';`).join('\n')}

export interface BlogResumen {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
  excerpt: string;
  imageUrl: string;
  thumbUrl: string;
  date: string;
  category: string;
  categories?: string[];
}

export const BLOGS_RESUMEN: BlogResumen[] = [
${rows.join(',\n')}
];
`;

fs.writeFileSync(OUT, out);
console.log(`blogs-resumen.ts: ${posts.length} artículos`);
