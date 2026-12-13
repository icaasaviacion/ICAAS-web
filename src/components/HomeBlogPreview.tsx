import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { fechaCorta } from '../lib/fecha';
import { BLOGS_RESUMEN } from '../data/blogs-resumen';

/** Últimos artículos del blog para la página de inicio (la lista completa vive en /blog). */
export default function HomeBlogPreview({ count = 3 }: { count?: number }) {
  const latest = BLOGS_RESUMEN.slice(0, count);
  if (latest.length === 0) return null;

  return (
    <section className="py-24 bg-neutral border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center justify-center gap-4 mb-14">
          <div className="flex items-center justify-center gap-2 mb-2 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Artículos y Actualizaciones</span>
          </div>
          <h2 className="text-4xl md:text-[48px] font-black tracking-tighter leading-none mb-2 text-black">
            <span className="text-primary italic">Blog</span> de la Escuela.
          </h2>
          <p className="max-w-2xl text-base sm:text-[18px] leading-relaxed text-center mx-auto font-light text-gray-500">
            Novedades de la aviación, consejos para tu carrera y noticias de nuestra comunidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latest.map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.slug}`}
              className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col group text-secondary h-full"
            >
              <div className="h-56 relative overflow-hidden bg-gray-100">
                <img
                  src={blog.thumbUrl}
                  alt={blog.title}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {(blog.categories || [blog.category]).slice(0, 2).map((cat) => (
                    <span key={cat} className="bg-white/90 backdrop-blur-sm text-secondary px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Tag size={10} className="text-primary" /> {cat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Calendar size={12} className="text-primary" /> {fechaCorta(blog.date)}
                </div>
                <h3 className="text-xl font-black leading-snug mb-4 text-secondary group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-sm font-light line-clamp-3 leading-relaxed mb-6">{blog.excerpt}</p>
                <span className="mt-auto text-[11px] font-black uppercase tracking-widest text-primary flex items-center gap-2 group-hover:gap-3 transition-all">
                  Leer artículo <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-primary transition-colors shadow-xl"
          >
            Ver todos los artículos <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
