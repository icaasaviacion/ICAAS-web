import { useState, useEffect, MouseEvent } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../assets/images/small/logo-icaas-aviacion-cancun-112.webp';
import logoAnioNuevo from '../assets/images/small/logo-icaas-2027-anio-nuevo.webp';
import { anioNuevoVigente, TEMPORADA_ANIO_NUEVO } from '../data/aviso-temporal';

export default function Navbar({ id }: { id: string }) {
  // Logo de temporada (Año Nuevo): se decide una vez al cargar
  const [anioNuevo] = useState(() => anioNuevoVigente());
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (currentPath === '/cursos' || currentPath === '/sobrecargo' || currentPath === '/oficial') {
      setActiveSection('oferta');
    } else if (currentPath === '/nosotros') {
      setActiveSection('nosotros');
    } else if (currentPath === '/contacto') {
      setActiveSection('contacto');
    } else if (currentPath === '/blog') {
      setActiveSection('blog');
    } else if (currentPath === '/' || currentPath === '') {
      setActiveSection('inicio');
    } else {
      setActiveSection('');
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    setIsOpen(false);
    if (path.startsWith('#')) {
      if (currentPath !== '' && currentPath !== '/') {
        navigate('/' + path);
        return;
      }
      e.preventDefault();
      const id = path.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else if (path.includes('#')) {
      const [route, hash] = path.split('#');
      if (currentPath === route) {
        e.preventDefault();
        const element = document.getElementById(hash);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      } else {
        e.preventDefault();
        navigate(path);
      }
    } else {
      e.preventDefault();
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    }
  };

  const navLinks = [
    { name: 'Inicio', id: 'inicio', path: '/' },
    { 
      name: 'Oferta académica', 
      id: 'oferta', 
      path: '#carreras',
      subItems: [
        { name: 'Sobrecargo de Aviación', path: '/sobrecargo' },
        { name: 'Oficial de Operaciones', path: '/oficial' },
        { name: 'Cursos y especialización', path: '/cursos' },
      ]
    },
    { 
      name: 'Nosotros', 
      id: 'nosotros', 
      path: '/nosotros'
    },
    { name: 'Contacto', id: 'contacto', path: '/contacto' },
    { name: 'Blog', id: 'blog', path: '/blog' },
  ];

  // Con el menú de celular abierto, la barra se ve blanca como al bajar por la página
  const solid = isScrolled || isOpen;

  const isBlogOpen = currentPath.startsWith('/blog/') && currentPath.length > 6 || currentPath.startsWith('/blog') && new URLSearchParams(location.search).has('id');

  return (
    <>
      {/* Backdrop for closing when clicking outside (independent of transformed nav parent) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <nav
        id={id}
        style={{ top: 'calc(0.75rem + var(--aviso-h, 0px))' }}
        className={`fixed left-1/2 -translate-x-1/2 w-[95%] max-w-5xl transition-all duration-500 ${
          isBlogOpen ? 'z-10 pointer-events-none opacity-0 invisible' : 'z-50'
        }`}
      >
      <div 
        className={`w-full flex justify-between items-center pl-4 pr-2.5 py-2 rounded-2xl transition-all duration-500 border ${
          solid 
            ? 'bg-white/90 backdrop-blur-xl border-gray-200 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.2)]' 
            : 'bg-black/35 backdrop-blur-md border-white/15 shadow-lg'
        }`}
      >
        <a 
          href="#inicio" 
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="flex items-center gap-2 lg:gap-3 group shrink-0 relative z-10"
        >
          {anioNuevo ? (
            <img
              src={logoAnioNuevo}
              alt="ICAAS 2027 · Feliz año nuevo"
              width={354}
              height={168}
              className="h-11 lg:h-14 w-auto object-contain"
              fetchPriority="high"
              decoding="async"
            />
          ) : (
            <img 
              src={logoImg} 
              alt="ICAAS Logo" 
              className="w-10 h-10 lg:w-[52px] lg:h-[52px] object-contain"
              fetchPriority="high"
              decoding="async"
            />
          )}
          <div className="leading-tight md:hidden lg:block">
            <p className={`font-black tracking-tight text-base lg:text-lg uppercase transition-colors ${solid ? 'text-secondary' : 'text-white'}`}>ICAAS</p>
            <p className={`text-[11px] tracking-[0.06em] font-semibold uppercase ${solid ? 'text-gray-600' : 'text-white/80'}`}>{anioNuevo ? TEMPORADA_ANIO_NUEVO.saludo : 'Escuela de aviación'}</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4 lg:gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            const hasSubItems = link.subItems && link.subItems.length > 0;
            
            return (
              <div 
                key={link.path} 
                className="relative group/item"
                onMouseEnter={() => setHoveredLink(link.id)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <a
                  href={link.path}
                   onClick={(e) => handleLinkClick(e, link.path)}
                  className={`text-sm lg:text-[15px] font-semibold transition-colors flex items-center gap-1 min-h-11 ${
                    isActive
                      ? `shadow-[inset_0_-2px_0_#EE3E3A] ${solid ? 'text-primary-dark' : 'text-white'}`
                      : solid
                        ? 'text-gray-700 hover:text-primary-dark'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.name}
                  {hasSubItems && <ChevronDown size={16} className="group-hover/item:rotate-180 transition-transform" />}
                </a>

                {hasSubItems && (
                  <AnimatePresence>
                    {hoveredLink === link.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl border border-gray-100 min-w-[260px] p-2"
                      >
                         {link.subItems.map((subItem) => (
                           <a
                             key={subItem.path}
                             href={subItem.path}
                             onClick={(e) => handleLinkClick(e, subItem.path)}
                             className="flex items-center min-h-11 px-3.5 text-[15px] font-semibold text-secondary hover:bg-neutral hover:text-primary-dark rounded-[10px] transition-colors whitespace-nowrap"
                           >
                              {subItem.name}
                           </a>
                         ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
          <a
            href="https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white inline-flex items-center min-h-11 px-4 lg:px-5 rounded-xl text-sm lg:text-[15px] font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Inscríbete
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden size-11 flex items-center justify-center rounded-xl ${solid ? 'text-secondary bg-neutral' : 'text-white bg-white/10'}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full mt-3 inset-x-0 bg-white rounded-[20px] shadow-2xl px-5 pt-2 pb-5 flex flex-col md:hidden border border-gray-100 max-h-[80vh] overflow-y-auto"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const hasSubItems = link.subItems && link.subItems.length > 0;

              return (
                <div key={link.path} className="flex flex-col">
                  {hasSubItems ? (
                    <button
                      className={`text-[17px] font-semibold transition-colors min-h-[52px] border-b border-gray-100 flex justify-between items-center w-full text-left ${
                        isActive ? 'text-primary-dark font-bold' : 'text-secondary hover:text-primary-dark'
                      }`}
                      onClick={() => setMobileExpanded(mobileExpanded === link.id ? null : link.id)}
                    >
                      {link.name}
                      <ChevronDown 
                        size={20}
                        className={`transition-transform duration-300 ${mobileExpanded === link.id ? 'rotate-180' : ''}`} 
                      />
                    </button>
                  ) : (
                    <a
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      className={`text-[17px] font-semibold transition-colors min-h-[52px] border-b border-gray-100 flex justify-between items-center ${
                        isActive ? 'text-primary-dark font-bold' : 'text-secondary hover:text-primary-dark'
                      }`}
                    >
                      {link.name}
                    </a>
                  )}
                  
                  <AnimatePresence>
                    {hasSubItems && mobileExpanded === link.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-3.5 border-b border-gray-100"
                      >
                        <div className="flex flex-col py-1">
                           {link.subItems.map((subItem) => (
                             <a
                               key={subItem.path}
                               href={subItem.path}
                               onClick={(e) => handleLinkClick(e, subItem.path)}
                               className="flex items-center min-h-11 text-[15px] font-medium text-gray-700 hover:text-primary-dark transition-colors"
                             >
                                {subItem.name}
                             </a>
                           ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <a
              href="https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white min-h-[52px] flex items-center justify-center rounded-xl font-bold text-base mt-3"
              onClick={() => setIsOpen(false)}
            >
              Inscríbete por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
