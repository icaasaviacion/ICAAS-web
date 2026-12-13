import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/small/logo-icaas-aviacion-cancun-112.webp';
import AvisoPrivacidadContenido from './AvisoPrivacidadContenido';

export default function Footer({ id }: { id: string }) {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  return (
    <footer id={id} className="bg-secondary text-white pt-12 md:pt-16 pb-7">
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr] gap-x-5 gap-y-8 lg:gap-12 items-start">
        <div className="col-span-2 lg:col-span-1">
          <a href="/#inicio" className="flex items-center gap-3 mb-4">
            <img
              src={logoImg}
              alt="ICAAS Logo"
              className="w-12 h-12 lg:w-[52px] lg:h-[52px] object-contain"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <div className="leading-tight">
              <span className="text-xl font-extrabold tracking-tight block">ICAAS</span>
              <span className="text-xs text-[#FF6B67] uppercase tracking-[0.08em] font-bold">Escuela de aviación</span>
            </div>
          </a>
          <p className="text-gray-300 text-[15px] leading-[1.55] mb-5">
            Formamos sobrecargos y oficiales de operaciones en Cancún. Centro de capacitación aeronáutica con Permiso AFAC F-213.
          </p>
          <div className="flex gap-2.5">
            <a href="https://www.facebook.com/share/1EKhWHx9uT/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="size-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="https://www.instagram.com/icaascancun" target="_blank" rel="noopener noreferrer" className="size-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="https://maps.app.goo.gl/hC8aT9iViyz498NV7" target="_blank" rel="noopener noreferrer" className="size-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors" aria-label="Google Maps"><MapPin size={20} /></a>
          </div>
        </div>

        <nav aria-label="Carreras">
          <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-2.5 md:mb-3">Carreras</h4>
          <ul>
            <li><Link to="/sobrecargo" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Sobrecargo de Aviación</Link></li>
            <li><Link to="/oficial" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Oficial de Operaciones</Link></li>
            <li><Link to="/cursos" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Cursos</Link></li>
          </ul>
        </nav>

        <nav aria-label="Secciones">
          <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-2.5 md:mb-3">Secciones</h4>
          <ul>
            <li><Link to="/" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Inicio</Link></li>
            <li><Link to="/nosotros" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Nosotros</Link></li>
            <li><Link to="/contacto" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Contacto</Link></li>
            <li><Link to="/blog" className="block py-1.5 text-[15px] text-gray-300 hover:text-white transition-colors">Blog</Link></li>
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-2.5 md:mb-3">Contacto</h4>
          <ul className="flex flex-col text-[15px] leading-normal text-gray-300">
            <li>
              <a href="tel:+529987510172" className="flex gap-3 py-2 hover:text-white transition-colors">
                <Phone size={20} className="text-primary shrink-0 mt-0.5" />
                <span>998 751 0172<span className="block text-[13px] text-gray-400">WhatsApp y teléfono · todos los días, 8:00 a 18:00</span></span>
              </a>
            </li>
            <li>
              <a href="mailto:hola@vuela-caas.com" className="flex gap-3 py-2 hover:text-white transition-colors">
                <Mail size={20} className="text-primary shrink-0 mt-0.5" />
                <span>hola@vuela-caas.com</span>
              </a>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/hC8aT9iViyz498NV7" target="_blank" rel="noopener noreferrer" className="flex gap-3 py-2 hover:text-white transition-colors">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <span>Av. Sayil SM 6, Mz 5, Lt 2, Locales 205 y 206, Pabellón Bonampak, Cancún, Q. Roo 77500<span className="block text-[13px] text-gray-400">Lunes a viernes, 8:00 a 15:00</span></span>
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-2 lg:hidden">
          <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-2.5">Aviso de privacidad</h4>
          <p className="text-gray-400 text-sm leading-[1.55] mb-1">Comprometidos con la protección de tus datos personales.</p>
          <button
            onClick={() => setIsPrivacyModalOpen(true)}
            className="inline-flex items-center min-h-11 text-[15px] font-semibold text-[#FF6B67] hover:text-white transition-colors cursor-pointer"
          >
            Leer aviso de privacidad →
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-6 mt-8 lg:mt-12 pt-5 border-t border-gray-800 text-[13px] leading-normal text-gray-400 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-1.5 lg:gap-6">
        <span>© {new Date().getFullYear()} ICAAS Aviación S.A.S. de C.V. Todos los derechos reservados.</span>
        <span className="flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-6">
          <Link to="/aviso-de-privacidad" className="hidden lg:inline text-gray-300 font-semibold underline underline-offset-[3px] hover:text-white">Aviso de privacidad</Link>
          <span className="text-[#FF6B67] font-bold">Permiso AFAC F-213</span>
        </span>
      </div>

      <AnimatePresence>
        {isPrivacyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrivacyModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-secondary border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-neutral/10">
                <h3 className="text-xl font-bold uppercase tracking-tight text-white">Aviso de Privacidad</h3>
                <button 
                  onClick={() => setIsPrivacyModalOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="prose prose-invert prose-sm max-w-none text-gray-400">
                  <AvisoPrivacidadContenido />
                </div>
              </div>
              <div className="p-6 border-t border-gray-800 bg-neutral/5 flex justify-end">
                <button 
                  onClick={() => setIsPrivacyModalOpen(false)}
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-bold text-sm uppercase transition-all tracking-wider"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
