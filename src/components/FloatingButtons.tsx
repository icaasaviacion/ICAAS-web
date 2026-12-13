import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../lib/analytics';

export default function FloatingButtons() {
  const location = useLocation();
  const pathname = location.pathname;
  const [isVisible, setIsVisible] = useState(false);

  // Hide on contact page
  const isContactPage = pathname === '/contacto' || pathname.startsWith('/contacto');

  // Check if a blog post is open
  const searchParams = new URLSearchParams(location.search);
  const isBlogOpen = (pathname.startsWith('/blog/') && pathname.length > 6) || (pathname.startsWith('/blog') && !!searchParams.get('id'));

  useEffect(() => {
    if (isContactPage) {
      setIsVisible(false);
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const thresholdTop = 200; // Hide when in the top viewport section of each page
      const thresholdBottom = 340; // Hide when we reach the footer at the bottom
      
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      
      const isNearTop = scrollY < thresholdTop;
      const isNearBottom = (docHeight - scrollY - winHeight) < thresholdBottom;

      setIsVisible(!isNearTop && !isNearBottom);
    };

    // Run initially & bind listeners
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isContactPage, pathname]);

  if (isContactPage) {
    return null;
  }

  let whatsappUrl = "https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n.";
  let careerLabel = "general";
  if (pathname === '/sobrecargo') {
    whatsappUrl = "https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n%20de%20la%20carrera%20de%20Sobrecargo%20de%20Aviaci%C3%B3n.";
    careerLabel = "sobrecargo";
  } else if (pathname === '/oficial') {
    whatsappUrl = "https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n%20de%20la%20carrera%20de%20Oficial%20de%20Operaciones.";
    careerLabel = "oficial";
  }

  const handleSocialClick = (platform: string) => {
    trackEvent('floating_button', 'click_social', `${platform}_${careerLabel}`);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 15 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`fixed bottom-5 right-5 z-[100] ${isBlogOpen ? 'hidden md:flex' : 'flex'} flex-row md:flex-col gap-2.5 select-none items-center`}
        >
          {/* Facebook Button */}
          <a 
            href="https://www.facebook.com/profile.php?id=61587870480575&mibextid=wwXIfr" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => handleSocialClick('facebook')}
            className="bg-[#1877F2] hover:bg-[#166FE0] text-white size-11 rounded-full shadow-lg transition-colors flex items-center justify-center group relative border border-white/5 active:scale-95"
            aria-label="Facebook"
          >
            <Facebook className="size-5" fill="currentColor" />
            <span className="absolute right-full mr-3 bg-secondary text-white text-[13px] font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none hidden md:block">
              Síguenos en Facebook
            </span>
          </a>

          {/* Instagram Button */}
          <a 
            href="https://www.instagram.com/icaascancun" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => handleSocialClick('instagram')}
            className="bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:brightness-110 text-white size-11 rounded-full shadow-lg transition flex items-center justify-center group relative border border-white/5 active:scale-95"
            aria-label="Instagram"
          >
            <Instagram className="size-5" />
            <span className="absolute right-full mr-3 bg-secondary text-white text-[13px] font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none hidden md:block">
              Síguenos en Instagram
            </span>
          </a>

          {/* WhatsApp Button */}
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => handleSocialClick('whatsapp')}
            className="bg-[#25D366] hover:bg-[#20BD5A] text-white size-[52px] rounded-full shadow-[0_6px_16px_rgba(0,0,0,0.3)] transition-colors flex items-center justify-center group relative border border-white/5 active:scale-95"
            aria-label="WhatsApp"
          >
            <MessageCircle className="size-[26px]" fill="currentColor" />
            <span className="absolute right-full mr-3 bg-secondary text-white text-[13px] font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none hidden md:block">
              Chatea con nosotros
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
