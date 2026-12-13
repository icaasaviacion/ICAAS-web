import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Calendar, X, Link as LinkIcon, Check, Share2 } from 'lucide-react';
import { Link, useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

function toIsoDate(d: string): string {
  const t = Date.parse(d);
  return isNaN(t) ? d : new Date(t).toISOString().slice(0, 10);
}
import { BLOGS_RESUMEN, BlogResumen } from '../data/blogs-resumen';
import { fechaCorta } from '../lib/fecha';

interface BlogProps {
  id?: string;
  isStandalone?: boolean;
}

const ShareButtons = ({ blog, isSmall = false, onlyIcons = false }: { blog: BlogResumen, isSmall?: boolean, onlyIcons?: boolean }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`https://vuela-icaas.com/blog/${blog.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareNativeOrCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `https://vuela-icaas.com/blog/${blog.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.excerpt,
          url: url
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      handleCopyLink(e);
    }
  };

  if (onlyIcons) {
    return (
      <div className="flex items-center gap-2">
        <button 
          onClick={shareNativeOrCopy}
          className="bg-gray-100 text-gray-500 p-2 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center justify-center size-10"
          title="Compartir"
        >
          <Share2 size={20} />
        </button>
        <button 
          onClick={handleCopyLink}
          className="bg-gray-100 text-gray-500 p-2 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center justify-center size-10"
          title="Copiar enlace"
        >
          {copied ? <Check size={20} className="text-green-500" /> : <LinkIcon size={20} />}
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center ${isSmall ? 'gap-2' : 'gap-3'}`}>
      <button 
        onClick={shareNativeOrCopy}
        className={`px-4 ${isSmall ? 'h-8 text-[12px]' : 'h-10 text-sm'} rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors gap-2 font-medium border border-gray-200`}
        title="Compartir"
      >
        <Share2 size={isSmall ? 14 : 16} />
        Compartir
      </button>
      <button 
        onClick={handleCopyLink}
        className={`px-4 ${isSmall ? 'h-8 text-[12px]' : 'h-10 text-sm'} rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors ml-auto sm:ml-4 gap-2 font-medium border border-gray-200`}
        title="Copiar enlace"
      >
        {copied ? <Check size={isSmall ? 14 : 16} className="text-green-500" /> : <LinkIcon size={isSmall ? 14 : 16} />}
        {copied ? 'Copiado' : 'Copiar enlace'}
      </button>
    </div>
  );
};

export default function Blog({ id = "page-blog", isStandalone = true }: BlogProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogResumen | null>(null);
  // El texto completo se descarga solo al abrir un artículo
  const [content, setContent] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isStandalone) {
      const blogId = searchParams.get('id');
      
      let blog: BlogResumen | undefined;
      
      if (slug) {
        blog = BLOGS_RESUMEN.find(b => b.slug === slug);
      } else if (blogId) {
        blog = BLOGS_RESUMEN.find(b => b.id === blogId);
      }

      if (blog) {
        setSelectedBlog(blog);
      } else {
        setSelectedBlog(null);
      }
    }
  }, [isStandalone, searchParams, slug]);

  useEffect(() => {
    setContent(null);
    if (!selectedBlog) return;
    let cancelled = false;
    import('../data/blogs').then(({ DEFAULT_BLOGS }) => {
      if (cancelled) return;
      setContent(DEFAULT_BLOGS.find((b) => b.id === selectedBlog.id)?.content ?? '');
    });
    return () => { cancelled = true; };
  }, [selectedBlog]);

  useEffect(() => {
    if (selectedBlog) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedBlog]);

  const blogSEO = {
    title: selectedBlog 
      ? (selectedBlog.seoTitle ? selectedBlog.seoTitle : `${selectedBlog.title} | Blog ICAAS Aviación`) 
      : "Blog de Aviación y Consejos del Sector Aéreo | ICAAS",
    description: selectedBlog 
      ? (selectedBlog.seoDescription || selectedBlog.excerpt) 
      : "Lee artículos, noticias y guías de aviación con temática para Sobrecargos (Asistentes de Vuelo), Oficiales de Operación de Aeronaves y aspirantes de aviación en Cancún.",
    keywords: selectedBlog?.keywords,
    ogImage: selectedBlog?.imageUrl,
    path: selectedBlog 
      ? `/blog/${selectedBlog.slug}` 
      : "/blog",
    structuredData: selectedBlog 
      ? {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": selectedBlog.title,
          "description": selectedBlog.seoDescription || selectedBlog.excerpt,
          "image": selectedBlog.imageUrl,
          "datePublished": toIsoDate(selectedBlog.date),
          "author": {
            "@type": "Organization",
            "name": "ICAAS Aviación"
          },
          "publisher": {
            "@type": "Organization",
            "name": "ICAAS Aviación",
            "logo": {
              "@type": "ImageObject",
              "url": "https://vuela-icaas.com/logo.png"
            }
          }
        }
      : {
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Blog de Aviación | ICAAS",
          "description": "Publicaciones educativas, guías operacionales del sector aeronáutico y noticias de la escuela de aviación ICAAS.",
          "url": "https://vuela-icaas.com/blog"
        }
  };

  useSEO(blogSEO);

  const handleClose = () => {
    setSelectedBlog(null);
    if (isStandalone) {
      if (searchParams.has('id')) {
        setSearchParams({}, { replace: true });
      } else if (slug) {
        navigate('/blog');
      }
    }
  };

  return (
    <div id={id} className={`relative overflow-hidden ${isStandalone ? 'min-h-screen pt-28 md:pt-[152px] pb-16 md:pb-24 bg-[#0F1115] text-white' : 'py-24 bg-neutral border-t border-gray-100'}`}>
      
      <div className="max-w-5xl mx-auto px-5 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center justify-center mb-8 md:mb-12">
          <span className="mb-4 px-3.5 py-1.5 rounded-full border border-primary/35 bg-primary/[0.12] text-[#FF6B67] text-xs font-bold uppercase tracking-[0.12em]">
            Artículos y novedades
          </span>
          <h1 className={`text-[38px] sm:text-5xl md:text-6xl leading-[1.05] font-extrabold tracking-tight uppercase mb-3.5 ${isStandalone ? 'text-white' : 'text-black'}`}>
            <span className="text-primary">Blog</span> de la escuela
          </h1>
          <p className={`max-w-2xl text-[17px] md:text-[19px] leading-[1.55] text-center mx-auto ${isStandalone ? 'text-gray-300' : 'text-gray-600'}`}>
            Mantente informado con las novedades de la aviación, consejos profesionales y actualizaciones de nuestra comunidad educativa.
          </p>
        </div>

        {/* Read Blog Detail Modal */}
        {mounted && createPortal(
          <AnimatePresence>
            {selectedBlog && (
              <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={handleClose}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  onClick={e => e.stopPropagation()}
                  className="bg-white max-w-4xl w-full rounded-2xl sm:rounded-[32px] overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
                >
                  <div className="absolute top-4 right-4 sm:top-5 sm:right-6 flex items-center gap-2 z-20">
                    <ShareButtons blog={selectedBlog} onlyIcons={true} />
                    <button onClick={handleClose} className="bg-gray-100 text-gray-600 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center justify-center size-11" title="Cerrar" aria-label="Cerrar artículo">
                      <X size={22} />
                    </button>
                  </div>
                  
                  {/* Scrollable content area */}
                  <div className="p-6 sm:p-12 pt-16 sm:pt-20 overflow-y-auto flex-grow">
                    <div className="flex items-center flex-wrap gap-4 mb-8 pb-4 border-b border-gray-100">
                      <div className="flex flex-wrap gap-2">
                        {(selectedBlog.categories || [selectedBlog.category]).map((cat) => (
                           <span key={cat} className="bg-primary/10 text-primary-dark px-3 py-1 rounded-full text-[13px] font-semibold">{cat}</span>
                        ))}
                      </div>
                       <span className="flex items-center gap-1.5 text-gray-600 text-sm"><Calendar size={14} /> {fechaCorta(selectedBlog.date)}</span>
                    </div>
                    <div className="prose prose-sm sm:prose-base max-w-none text-gray-600 leading-relaxed space-y-4">
                       {content === null ? (
                         <div className="space-y-4 animate-pulse" aria-label="Cargando artículo">
                           <div className="h-8 bg-gray-100 rounded w-3/4" />
                           <div className="h-4 bg-gray-100 rounded" />
                           <div className="h-4 bg-gray-100 rounded w-5/6" />
                           <div className="h-4 bg-gray-100 rounded w-2/3" />
                         </div>
                       ) : (
                         <div dangerouslySetInnerHTML={{ __html: content }} />
                       )}
                    </div>

                    {/* Share Section */}
                    <div className="mt-12 pt-8 border-t border-gray-100">
                      <h4 className="text-base font-bold tracking-normal text-secondary mb-4 flex items-center gap-2">
                        <Share2 size={16} /> Compartir artículo
                      </h4>
                      <ShareButtons blog={selectedBlog} />
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

        {/* Blog Grid */}
        {BLOGS_RESUMEN.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-[32px] py-24 text-center text-gray-500 px-6">
            <Calendar className="mx-auto text-gray-300 size-16 mb-6" />
            <p className="text-xl font-bold mb-2">No hay artículos publicados</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {BLOGS_RESUMEN.map((blog, index) => (
              <Link
                key={blog.id}
                to={`/blog/${blog.slug}`}
                className="group flex flex-col h-full rounded-3xl overflow-hidden bg-white/[0.04] border border-white/[0.12] hover:border-white/25 transition-colors text-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                  <img
                    src={blog.thumbUrl}
                    alt={blog.title}
                    width={640}
                    height={400}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-white text-xs font-bold">
                    {(blog.categories || [blog.category])[0]}
                  </span>
                </div>
                <div className="p-5 md:p-[22px] flex flex-col flex-grow">
                  <p className="text-[13px] text-gray-400 mb-2">{fechaCorta(blog.date)}</p>
                  <h2 className="text-[19px] md:text-xl font-extrabold tracking-tight leading-[1.3] text-white mb-2.5 group-hover:text-[#FF6B67] transition-colors">
                    {blog.title}
                  </h2>
                  <p className="text-[15px] leading-[1.55] text-gray-300 line-clamp-3 mb-4">
                    {blog.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 min-h-11 text-[15px] font-bold text-[#FF6B67]">
                    Leer artículo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
