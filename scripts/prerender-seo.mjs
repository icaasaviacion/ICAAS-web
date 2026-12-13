/**
 * Post-build SEO step for vuela-icaas.com
 *
 * GitHub Pages only serves real files. Without this step every route
 * (/sobrecargo, /blog, …) is answered with 404.html, so Google treats
 * them as missing pages. This script writes one HTML file per route with:
 *   - its own <title>, description, canonical, Open Graph and JSON-LD
 *   - the page's main text inside #root (React replaces it when it loads,
 *     so the visible design does not change)
 * It also regenerates sitemap.xml and a noindex 404.html.
 *
 * No dependencies: runs with plain Node after `vite build`.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://vuela-icaas.com';
const DIST = path.resolve('dist');
const TODAY = new Date().toISOString().slice(0, 10);

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const HIDDEN =
  'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:normal;border:0;';

const NAV_LINKS = [
  ['/', 'Inicio'],
  ['/sobrecargo', 'Carrera de Sobrecargo de Aviación'],
  ['/oficial', 'Carrera de Oficial de Operaciones'],
  ['/cursos', 'Cursos, entrenador sintético y simulador VR'],
  ['/nosotros', 'Nosotros e instalaciones'],
  ['/blog', 'Blog de aviación'],
  ['/contacto', 'Contacto y admisiones'],
];

const CONTACT_HTML = `<address>ICAAS Aviación · Av. Sayil, Supermanzana 6, Manzana 5, Lote 2, Locales 205 y 206, Pabellón Bonampak, Cancún, Quintana Roo, México · WhatsApp y teléfono: <a href="https://wa.me/529987510172">998 751 0172</a> · Atención presencial lunes a viernes de 8:00 a 15:00 · WhatsApp y teléfono todos los días de 8:00 a 18:00 · Correo: <a href="mailto:hola@vuela-caas.com">hola@vuela-caas.com</a> · Instagram y Facebook: @icaascancun · <a href="/aviso-de-privacidad">Aviso de privacidad</a></address>`;

function navHtml() {
  return `<nav aria-label="Secciones"><ul>${NAV_LINKS.map(
    ([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`
  ).join('')}</ul></nav>`;
}

function setMeta(html, { title, description, url, image, ogType = 'website', jsonLd, noindex }) {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${ogType}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  if (image) {
    out = out
      .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${image}" />`)
      .replace(/\s*<meta property="og:image:(width|height)" content="[^"]*"\s*\/?>/g, '');
  }
  if (noindex) {
    out = out
      .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />')
      .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '');
  }
  if (jsonLd) {
    out = out.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`
    );
  }
  return out;
}

function setBody(html, inner) {
  const block = `<!--SEO_PRERENDER--><div class="seo-prerender" style="${HIDDEN}">${inner}</div><!--/SEO_PRERENDER-->`;
  if (/<!--SEO_PRERENDER-->[\s\S]*?<!--\/SEO_PRERENDER-->/.test(html)) {
    return html.replace(/<!--SEO_PRERENDER-->[\s\S]*?<!--\/SEO_PRERENDER-->/, block);
  }
  // Fallback if the bundler stripped the comments
  return html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script|<\/body>)/, `<div id="root">${block}</div>\n    `);
}

// ---------------------------------------------------------------------------
// Precarga: cada HTML pide desde el inicio el código de su página (y en Inicio,
// la foto de portada) para no esperar a que el JS principal lo descubra.
// ---------------------------------------------------------------------------
const MANIFEST_PATH = path.join(DIST, '.vite', 'manifest.json');
const manifest = fs.existsSync(MANIFEST_PATH) ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8')) : null;
const entryFiles = new Set();
if (manifest) {
  const walk = (key, set) => {
    const c = manifest[key];
    if (!c || set.has(c.file)) return;
    set.add(c.file);
    (c.imports || []).forEach((k) => walk(k, set));
  };
  Object.keys(manifest).filter((k) => manifest[k].isEntry).forEach((k) => walk(k, entryFiles));
}

function chunkFilesFor(srcKey) {
  if (!manifest || !manifest[srcKey]) return [];
  const out = new Set();
  const walk = (key) => {
    const c = manifest[key];
    if (!c || out.has(c.file) || entryFiles.has(c.file)) return;
    out.add(c.file);
    (c.imports || []).forEach(walk);
  };
  walk(srcKey);
  return [...out].filter((f) => f.endsWith('.js'));
}

function pageSourcesFor(route) {
  if (route === '/') return ['src/pages/Home.tsx'];
  if (route === '/sobrecargo' || route === '/oficial') return ['src/pages/CareerLanding.tsx'];
  if (route === '/cursos' || route.startsWith('/cursos/')) return ['src/pages/Cursos.tsx'];
  if (route === '/nosotros') return ['src/pages/Nosotros.tsx'];
  if (route === '/contacto') return ['src/pages/Contacto.tsx'];
  if (route === '/blog') return ['src/pages/Blog.tsx'];
  if (route.startsWith('/blog/')) return ['src/pages/Blog.tsx', 'src/data/blogs.ts'];
  if (route === '/aviso-de-privacidad') return ['src/pages/AvisoPrivacidad.tsx'];
  return [];
}

const assetFiles = fs.existsSync(path.join(DIST, 'assets')) ? fs.readdirSync(path.join(DIST, 'assets')) : [];
const findAsset = (base) => assetFiles.find((f) => new RegExp(`^${base}-[A-Za-z0-9_-]{8}\\.webp$`).test(f));
const heroSmall = findAsset('sobrecargos-de-aviacion-en-plataforma-960');
const heroLarge = findAsset('sobrecargos-de-aviacion-en-plataforma');

function addPreloads(route, html) {
  const files = [...new Set(pageSourcesFor(route).flatMap(chunkFilesFor))];
  const tags = files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`);
  if (route === '/' && heroSmall && heroLarge) {
    tags.unshift(
      `<link rel="preload" as="image" href="/assets/${heroSmall}" imagesrcset="/assets/${heroSmall} 960w, /assets/${heroLarge} 1920w" imagesizes="100vw" fetchpriority="high" />`
    );
  }
  if (!tags.length) return html;
  return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`);
}

function writeRoute(route, rawHtml) {
  const html = addPreloads(route, rawHtml);
  if (route === '/') {
    fs.writeFileSync(path.join(DIST, 'index.html'), html);
    return;
  }
  const clean = route.replace(/^\//, '');
  // GitHub Pages serves /ruta from ruta.html (200, no redirect) …
  fs.mkdirSync(path.dirname(path.join(DIST, `${clean}.html`)), { recursive: true });
  fs.writeFileSync(path.join(DIST, `${clean}.html`), html);
  // … and /ruta/ from ruta/index.html (covers other hosts and trailing slashes)
  fs.mkdirSync(path.join(DIST, clean), { recursive: true });
  fs.writeFileSync(path.join(DIST, clean, 'index.html'), html);
}

// FAQs leídas del código de cada página (mismas preguntas que ve el usuario)
function readFaqs(file, from = null, to = null) {
  let src = fs.readFileSync(path.resolve(file), 'utf-8');
  if (from) src = src.slice(src.indexOf(from));
  if (to && src.indexOf(to) > 0) src = src.slice(0, src.indexOf(to));
  const out = [];
  const re = /(?:question|q):\s*"((?:[^"\\]|\\.)*)",\s*(?:answer|a):\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(src))) out.push({ q: m[1].replace(/\\"/g, '"'), a: m[2].replace(/\\"/g, '"') });
  return out;
}
const faqHtml = (faqs) =>
  faqs.length ? `<h2>Preguntas frecuentes</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : '';
const faqLd = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })),
});


// ---------------------------------------------------------------------------
// Static pages (keep titles/descriptions in sync with useSEO() in src/pages)
// ---------------------------------------------------------------------------
const PAGES = [
  {
    route: '/',
    faqs: readFaqs('src/pages/Home.tsx'),
    priority: '1.0',
    changefreq: 'weekly',
    title: 'ICAAS Aviación | Escuela de Aviación en Cancún ✈️',
    description:
      'Fórmate como Sobrecargo u Oficial de Operaciones en Cancún con ICAAS. Programas profesionales con altos estándares y simuladores. ¡Inicia tu carrera hoy!',
    body: `<h1>ICAAS Escuela de aviación en Cancún.</h1>
<p>Fórmate en ICAAS con programas diseñados para jóvenes que quieren trabajar en la industria aérea, crecer profesionalmente y construir una carrera con futuro.</p>
<h2>Carreras de aviación en Cancún</h2>
<ul>
<li><a href="/sobrecargo">Sobrecargo de Aviación</a>: el corazón de la seguridad y el servicio en el cielo. Modalidad escolarizada (6 meses) y sabatina (10 meses).</li>
<li><a href="/oficial">Oficial de Operaciones con capacidad RTAR</a> (despachador de vuelo): la precisión y estrategia detrás de cada vuelo.</li>
</ul>
<h2>Entrenamiento práctico</h2>
<p>Horas de <a href="/cursos">entrenador sintético de vuelo</a>, simulador de realidad virtual inmersivo, mockup de cabina de pasajeros y el curso de especialización Sobrecargo Ejecutivo VIP.</p>`,
  },
  {
    route: '/sobrecargo',
    faqs: readFaqs('src/pages/CareerLanding.tsx', 'sobrecargo: {', 'oficial: {'),
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Carrera de Sobrecargo de Aviación en Cancún | ICAAS',
    description:
      'Estudia la carrera de Sobrecargo de Aviación en Cancún. Modalidad escolarizada o sabatina y prácticas en mockup de cabina. ¡Solicita informes!',
    course: 'Sobrecargo de Aviación',
    body: `<h1>Sobrecargo de Aviación</h1>
<p>El corazón de la seguridad y el servicio en el cielo.</p>
<h2>¿Qué es un Sobrecargo de Aviación?</h2>
<p>El Sobrecargo de Aviación (oficialmente Tripulante de Cabina de Pasajeros o TCP) es el profesional aeronáutico encargado primordialmente de salvaguardar la seguridad de los pasajeros a bordo de una aeronave y, de manera complementaria, de asegurar su máximo confort y servicio a bordo.</p>
<h2>Entrenamiento en mockup de cabina de pasajeros</h2>
<p>Vigilancia de seguridad a bordo, evacuación y manejo de crisis, primeros auxilios y servicio a bordo, practicados en un mockup de cabina con 12 asientos y half galley en Cancún.</p>
<h2>Modalidades</h2>
<ul><li>Escolarizada: 6 meses, lunes a viernes de 9:00 a 13:00.</li><li>Sabatina: 10 meses, sábados de 8:00 a 16:30.</li></ul>`,
  },
  {
    route: '/oficial',
    faqs: readFaqs('src/pages/CareerLanding.tsx', 'oficial: {'),
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Oficial de Operaciones (Despachador) en Cancún | ICAAS',
    description:
      'Estudia para Oficial de Operaciones (despachador de vuelo) con capacidad RTAR en Cancún. Práctica en entrenador sintético de vuelo. ¡Solicita informes!',
    course: 'Oficial de Operaciones',
    body: `<h1>Oficial de Operaciones</h1>
<p>La precisión matemática y estrategia detrás de cada vuelo.</p>
<h2>¿Qué es un Oficial de Operaciones con Capacidad RTAR?</h2>
<p>El Oficial de Operaciones con Capacidad RTAR (internacionalmente conocido como Flight Dispatcher o Despachador de Vuelo) es el profesional en tierra responsable de la planificación y la seguridad de los vuelos a su cargo.</p>
<h2>Entrenador sintético de vuelo</h2>
<p>Planificación y rutas de navegación, cálculos de peso y balance, monitoreo del clima y meteorología, autorización y despacho operativo, practicados en nuestro entrenador sintético de vuelo en Cancún.</p>`,
  },
  {
    route: '/cursos',
    faqs: readFaqs('src/pages/Cursos.tsx'),
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Cursos de Aviación y Simulador de Vuelo en Cancún | ICAAS',
    description:
      'Cursos de aviación en Cancún: Sobrecargo Ejecutivo VIP, horas de entrenador sintético de vuelo y simulador de realidad virtual. Pide informes por WhatsApp.',
    body: `<h1>Cursos y especialización</h1>
<p>Prepárate para los filtros de reclutamiento de aerolínea o especialízate en aviación ejecutiva. En Cancún contamos con entrenador sintético de vuelo y simulador de realidad virtual.</p>
<ul>
<li>Sobrecargo Ejecutivo VIP</li>
<li>Horas de entrenador sintético de vuelo</li>
<li>Simulador VR inmersivo</li>
</ul>`,
  },
  {
    route: '/nosotros',
    faqs: readFaqs('src/pages/Nosotros.tsx'),
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Nosotros: Escuela de Aviación en Cancún | ICAAS',
    description:
      'Conoce ICAAS, escuela de aviación en Cancún con Permiso AFAC F-213: historia, valores, instalaciones, mockup de cabina y convenios para alumnos.',
    body: `<h1>Nuestra Historia &amp; Excelencia.</h1>
<p>ICAAS abrió sus puertas en 2026 en Cancún, donde se encuentra uno de los principales aeropuertos internacionales del país, para responder a la creciente demanda de adiestramiento aeronáutico que cumpla con los estándares de seguridad de la industria.</p>
<p>Nuestros instructores tienen experiencia en aerolíneas como Mexicana de Aviación, Volaris, Viva e Interjet.</p>
<h2>Ventajas al Ser Alumno</h2><h2>Pilares de ICAAS</h2><h2>Nuestras Instalaciones en Cancún</h2><h2>Preguntas Frecuentes</h2>`,
  },
  {
    route: '/contacto',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Contacto e Inscripciones | Escuela de Aviación ICAAS Cancún',
    description:
      'Ponte en contacto con ICAAS Aviación. Inicia tu proceso de inscripción para Sobrecargo u Oficial de Operaciones en Cancún. Llámanos o envíanos un mensaje.',
    body: `<h1>Escríbenos &amp; Despega.</h1>
<p>¿Tienes dudas sobre los costos, inscripciones o fechas de inicio? Escríbenos o agenda una cita en nuestras instalaciones de Cancún.</p>`,
  },
  {
    route: '/aviso-de-privacidad',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Aviso de Privacidad | ICAAS Aviación Cancún',
    description:
      'Aviso de privacidad integral de ICAAS AVIACIÓN S.A.S. de C.V.: datos que recabamos, finalidades, uso de cookies y cómo ejercer tus derechos ARCO.',
    body: `<h1>Aviso de Privacidad</h1>
<p>ICAAS AVIACIÓN S.A.S. de C.V., con domicilio en Av. Sayil, Supermanzana 6, Manzana 5, Lote 2, Locales 205 y 206, Pabellón Bonampak, C.P. 77500, Cancún, Quintana Roo, es responsable del tratamiento de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Para ejercer sus derechos ARCO escriba a hola@vuela-caas.com.</p>`,
  },
  {
    route: '/blog',
    priority: '0.7',
    changefreq: 'weekly',
    title: 'Blog de Aviación y Consejos del Sector Aéreo | ICAAS',
    description:
      'Lee artículos, noticias y guías de aviación con temática para Sobrecargos (Asistentes de Vuelo), Oficiales de Operación de Aeronaves y aspirantes de aviación en Cancún.',
    body: null, // filled with the blog list below
  },
];

// ---------------------------------------------------------------------------
// Blog posts (parsed from src/data/blogs.ts without a TypeScript compiler)
// ---------------------------------------------------------------------------
const blogsSrc = fs.readFileSync(path.resolve('src/data/blogs.ts'), 'utf-8');
const listMatch = blogsSrc.match(/const ALL_BLOGS:\s*BlogPost\[\]\s*=\s*\[([\s\S]*)\];/);
if (!listMatch) {
  console.error('[prerender-seo] Could not find ALL_BLOGS in src/data/blogs.ts');
  process.exit(1);
}

function readField(block, name) {
  const re = new RegExp(`\\b${name}:\\s*(['"\`])`);
  const m = block.match(re);
  if (!m) return null;
  const quote = m[1];
  let i = m.index + m[0].length;
  let out = '';
  while (i < block.length) {
    const ch = block[i];
    if (ch === '\\') { out += block[i + 1]; i += 2; continue; }
    if (ch === quote) break;
    out += ch; i++;
  }
  return out;
}

function resolveImage(block) {
  const m = block.match(/\bimageUrl:\s*([^,\n]+)/);
  if (!m) return `${SITE}/logo.png`;
  let v = m[1].trim();
  if (/^['"]/.test(v)) v = v.slice(1, -1);
  if (/^https?:/.test(v)) return v;
  if (v.startsWith('/')) return SITE + v;
  // Imported variable -> find the hashed file in dist/assets
  const imp = blogsSrc.match(new RegExp(`import\\s+${v}\\s+from\\s+['"]([^'"]+)['"]`));
  if (imp) {
    const base = path.basename(imp[1], path.extname(imp[1]));
    const ext = path.extname(imp[1]);
    try {
      const esc_ = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`^${esc_}-[A-Za-z0-9_-]{8}\\${ext}$`);
      const hit = fs.readdirSync(path.join(DIST, 'assets')).find((f) => re.test(f));
      if (hit) return `${SITE}/assets/${hit}`;
    } catch { /* ignore */ }
  }
  return `${SITE}/logo.png`;
}

const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
function isoDate(d) {
  const m = d && d.match(/(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})/);
  return m ? `${m[3]}-${MONTHS[m[2]] || '01'}-${m[1].padStart(2, '0')}` : TODAY;
}

const blogs = listMatch[1]
  .split(/\n\s{2}\{\s*\n\s*id:/)
  .slice(1)
  .map((block) => {
    const slug = readField(block, 'slug');
    const title = readField(block, 'title');
    if (!slug || !title) return null;
    return {
      slug,
      title,
      seoTitle: readField(block, 'seoTitle'),
      seoDescription: readField(block, 'seoDescription'),
      excerpt: readField(block, 'excerpt') || '',
      content: readField(block, 'content') || '',
      category: readField(block, 'category') || 'Aviación',
      date: isoDate(readField(block, 'date')),
      image: resolveImage(block),
    };
  })
  .filter(Boolean)
  .sort((a, b) => b.date.localeCompare(a.date));

const clip = (s, n = 158) => {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
};

// Blog index body
PAGES.find((p) => p.route === '/blog').body = `<h1>Blog de aviación ICAAS</h1>
<ul>${blogs.map((b) => `<li><a href="/blog/${b.slug}">${esc(b.title)}</a> — ${esc(clip(b.excerpt, 200))}</li>`).join('')}</ul>`;

// ---------------------------------------------------------------------------
// Fichas de cursos: /cursos/<slug> (la página de Cursos abre la ficha al cargar)
// ---------------------------------------------------------------------------
const cursosSeo = JSON.parse(fs.readFileSync(path.resolve('src/data/cursos-seo.json'), 'utf-8'));
const cursosSrc = fs.readFileSync(path.resolve('src/pages/Cursos.tsx'), 'utf-8');
const strField = (block, name) => {
  const m = block.match(new RegExp(`\\b${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return m ? m[1].replace(/\\"/g, '"') : '';
};
const COURSES = cursosSrc
  .split(/\n\s*\{\s*\n\s*id:\s*"/)
  .slice(1)
  .map((block) => {
    const id = block.slice(0, block.indexOf('"'));
    const seo = cursosSeo[id];
    if (!seo) return null;
    const paquetes = [...block.matchAll(/\{\s*label:\s*"([^"]+)",\s*price:\s*"([^"]+)"\s*\}/g)].map((m) => ({ label: m[1], price: m[2] }));
    const listField = (name) => {
      const m = block.match(new RegExp(`\\b${name}:\\s*\\[([\\s\\S]*?)\\]`));
      return m ? [...m[1].matchAll(/"((?:[^"\\\\]|\\\\.)*)"/g)].map((x) => x[1]) : [];
    };
    return {
      id, ...seo,
      name: strField(block, 'title'),
      tagline: strField(block, 'tagline'),
      overview: strField(block, 'overviewDescription'),
      audience: strField(block, 'targetAudience'),
      format: strField(block, 'format'),
      duracion: strField(block, 'duracion'),
      requirements: listField('requirements'),
      plan: listField('planEstudios'),
      paquetes,
      proximamente: /\bproximamente:\s*true/.test(block),
    };
  })
  .filter(Boolean);

const priceNumber = (p) => (p.match(/[\d,]+/) || ['0'])[0].replace(/,/g, '');

for (const c of COURSES) {
  PAGES.push({
    route: `/cursos/${c.slug}`,
    priority: c.proximamente ? '0.5' : '0.8',
    changefreq: 'monthly',
    title: c.title,
    description: c.description,
    jsonLdExtra: [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: c.name,
        description: c.overview || c.description,
        url: `${SITE}/cursos/${c.slug}`,
        inLanguage: 'es-MX',
        provider: { '@type': 'EducationalOrganization', name: 'ICAAS Aviación', sameAs: SITE },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'Cancún, Quintana Roo, México' },
        ...(c.paquetes.length && !c.proximamente
          ? {
              offers: c.paquetes.map((p) => ({
                '@type': 'Offer',
                name: p.label,
                price: priceNumber(p.price),
                priceCurrency: 'MXN',
                category: 'Paid',
                availability: 'https://schema.org/InStock',
                url: `${SITE}/cursos/${c.slug}`,
              })),
            }
          : {}),
      },
      breadcrumb([['Inicio', `${SITE}/`], ['Cursos', `${SITE}/cursos`], [c.name, `${SITE}/cursos/${c.slug}`]]),
    ],
    body: `<h1>${esc(c.name)}${c.proximamente ? ' (próximamente)' : ''}</h1>
<p>${esc(c.tagline)}</p>
<p>${esc(c.overview)}</p>
<h2>¿Para quién es?</h2><p>${esc(c.audience)}</p>
<h2>Formato y duración</h2><p>${esc(c.format)}. ${esc(c.duracion)}.</p>
${c.requirements.length ? `<h2>Requisitos</h2><ul>${c.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
${c.plan.length ? `<h2>Contenido</h2><ul>${c.plan.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
${c.paquetes.length ? `<h2>Paquetes y precios</h2><ul>${c.paquetes.map((p) => `<li>${esc(p.label)}: ${esc(p.price)}</li>`).join('')}</ul>` : ''}
<p><a href="https://wa.me/529987510172">Solicita información por WhatsApp: 998 751 0172</a> · <a href="/cursos">Ver todos los cursos</a></p>`,
  });
}
const cursosPage = PAGES.find((p) => p.route === '/cursos');
cursosPage.body += `\n<h2>Fichas de cursos</h2><ul>${COURSES.map((c) => `<li><a href="/cursos/${c.slug}">${esc(c.name)}</a></li>`).join('')}</ul>`;

// ---------------------------------------------------------------------------
// Write files
// ---------------------------------------------------------------------------
const sitemap = [];

for (const p of PAGES) {
  const url = p.route === '/' ? `${SITE}/` : `${SITE}${p.route}`;
  let jsonLd;
  if (p.course) {
    jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: p.course,
        description: p.description,
        url,
        inLanguage: 'es-MX',
        provider: { '@type': 'EducationalOrganization', name: 'ICAAS Aviación', sameAs: SITE },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'Cancún, Quintana Roo, México' },
      },
      breadcrumb([['Inicio', `${SITE}/`], [p.course, url]]),
    ];
  } else if (p.route !== '/' && !p.jsonLdExtra) {
    jsonLd = breadcrumb([['Inicio', `${SITE}/`], [p.title.split('|')[0].trim(), url]]);
  }
  if (p.jsonLdExtra) jsonLd = [...(jsonLd ? [].concat(jsonLd) : []), ...p.jsonLdExtra];
  const faqs = p.faqs || [];
  if (faqs.length) jsonLd = [...(jsonLd ? [].concat(jsonLd) : []), faqLd(faqs)];
  const html = setBody(
    setMeta(template, { title: p.title, description: p.description, url, jsonLd }),
    `${p.body}\n${faqHtml(faqs)}\n${navHtml()}\n${CONTACT_HTML}`
  );
  writeRoute(p.route, html);
  sitemap.push({ loc: url, lastmod: TODAY, changefreq: p.changefreq, priority: p.priority });
}

for (const b of blogs) {
  const url = `${SITE}/blog/${b.slug}`;
  const title = b.seoTitle || `${b.title} | Blog ICAAS Aviación`;
  const description = b.seoDescription || clip(b.excerpt);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: b.title.slice(0, 110),
      description,
      image: b.image,
      datePublished: b.date,
      dateModified: b.date,
      inLanguage: 'es-MX',
      mainEntityOfPage: url,
      articleSection: b.category,
      author: { '@type': 'Organization', name: 'ICAAS Aviación', url: SITE },
      publisher: { '@type': 'Organization', name: 'ICAAS Aviación', logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
    },
    breadcrumb([['Inicio', `${SITE}/`], ['Blog', `${SITE}/blog`], [b.title, url]]),
  ];
  const content = /<h1[\s>]/i.test(b.content) ? b.content : `<h1>${esc(b.title)}</h1>${b.content}`;
  const html = setBody(
    setMeta(template, { title, description, url, image: b.image, ogType: 'article', jsonLd }),
    `<article>${content}</article>\n${navHtml()}\n${CONTACT_HTML}`
  );
  writeRoute(`/blog/${b.slug}`, html);
  sitemap.push({ loc: url, lastmod: b.date, changefreq: 'yearly', priority: '0.6' });
  console.log(`[prerender-seo] blog: /blog/${b.slug}`);
}

// 404 page: keeps the SPA working for unknown links but tells Google not to index it
const notFound = setBody(
  setMeta(template, {
    title: 'Página no encontrada | ICAAS Aviación',
    description: 'La página que buscas no existe. Visita ICAAS, escuela de aviación en Cancún.',
    url: `${SITE}/`,
    noindex: true,
  }),
  `<h1>Página no encontrada</h1>${navHtml()}`
);
fs.writeFileSync(path.join(DIST, '404.html'), notFound);

// Cursos retirados: su dirección lleva a /cursos y le pide a Google quitarla del índice
const cursosRetirados = JSON.parse(fs.readFileSync(path.resolve('src/data/cursos-retirados.json'), 'utf-8'));
for (const slug of cursosRetirados) {
  const redirect = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Cursos | ICAAS Aviación</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/cursos">
<meta http-equiv="refresh" content="0; url=/cursos"></head>
<body><p>Este curso ya no está disponible. <a href="/cursos">Ver los cursos de ICAAS</a>.</p>
<script>location.replace('/cursos')</script></body></html>
`;
  fs.mkdirSync(path.join(DIST, 'cursos', slug), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'cursos', `${slug}.html`), redirect);
  fs.writeFileSync(path.join(DIST, 'cursos', slug, 'index.html'), redirect);
  console.log(`[prerender-seo] curso retirado: /cursos/${slug} → /cursos`);
}

// sitemap.xml
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap
  .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml);

// El manifest solo sirve durante el build; no se publica
fs.rmSync(path.join(DIST, '.vite'), { recursive: true, force: true });

console.log(`[prerender-seo] ${PAGES.length} páginas + ${blogs.length} artículos + 404.html + sitemap.xml (${sitemap.length} URLs)`);
