import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fechaCorta } from '../lib/fecha';
import { BLOGS_RESUMEN } from '../data/blogs-resumen';

/** Últimos artículos del blog para la página de inicio (la lista completa vive en /blog). */
export default function HomeBlogPreview({ count = 3 }: { count?: number }) {
  const latest = BLOGS_RESUMEN.slice(0, count);
  if (latest.length === 0) return null;

  return (
    <section className="py-[72px] md:py-28 bg-neutral">
      <div className="max-w-5xl mx-auto px-5 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <div className="pill-label">Artículos y novedades</div>
          <h2 className="text-[30px] leading-[1.15] sm:text-5xl sm:leading-[1.08] font-extrabold tracking-tight text-secondary mb-3">
            <span className="text-primary">Blog</span> de la escuela
          </h2>
          <p className="max-w-2xl mx-auto text-base md:text-lg leading-[1.55] text-gray-600">
            Novedades de la aviación, consejos para tu carrera y noticias de nuestra comunidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {latest.map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.slug}`}
              className="group flex flex-col h-full rounded-3xl overflow-hidden bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-[border-color,box-shadow]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={blog.thumbUrl}
                  alt={blog.title}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-white text-xs font-bold">
                  {(blog.categories || [blog.category])[0]}
                </span>
              </div>
              <div className="p-5 md:p-[22px] flex flex-col flex-grow">
                <p className="text-[13px] text-gray-500 mb-2">{fechaCorta(blog.date)}</p>
                <h3 className="text-[19px] md:text-xl font-extrabold tracking-tight leading-[1.3] text-secondary mb-2.5 group-hover:text-primary-dark transition-colors">
                  {blog.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-gray-600 line-clamp-3 mb-4">{blog.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 min-h-11 text-[15px] font-bold text-primary-dark">
                  Leer artículo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-7 md:mt-10 text-center">
          <Link
            to="/blog"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[52px] px-7 rounded-xl bg-secondary hover:bg-primary text-white text-base font-bold transition-colors"
          >
            Ver todos los artículos <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
