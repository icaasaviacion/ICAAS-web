import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import {
  Award, Shield, CheckCircle2, Zap, HelpCircle, ChevronDown, School, Phone, MapPin
} from 'lucide-react';
import { LazyMap } from '../components/LazyMap';

// Import local assets for building layout correctly
import fac1Img from '../assets/images/aula-escuela-de-aviacion-cancun.webp'; 
import fac2Img from '../assets/images/entrenador-sintetico-de-vuelo-1.webp';
import fac3Img from '../assets/images/recepcion-icaas-escuela-de-aviacion.webp';
import fac4Img from '../assets/images/laboratorio-de-computo-icaas-cancun.webp';
import fachadaImg from '../assets/images/fachada-escuela-de-aviacion-icaas-cancun.webp';
import fac5Img from '../assets/images/mockup-cabina-panel-de-servicio-pasajeros.webp';
import fac6Img from '../assets/images/mockup-cabina-chaleco-salvavidas.webp';
import fac1Thumb from '../assets/images/small/aula-escuela-de-aviacion-cancun-640.webp';
import fac2Thumb from '../assets/images/small/entrenador-sintetico-de-vuelo-1-640.webp';
import fac3Thumb from '../assets/images/small/recepcion-icaas-escuela-de-aviacion-640.webp';
import fac4Thumb from '../assets/images/small/laboratorio-de-computo-icaas-cancun-640.webp';
import fachadaSmall from '../assets/images/small/fachada-escuela-de-aviacion-icaas-cancun-640.webp';
import fac5Thumb from '../assets/images/small/mockup-cabina-panel-de-servicio-pasajeros-640.webp';
import fac6Thumb from '../assets/images/small/mockup-cabina-chaleco-salvavidas-640.webp';

export default function Nosotros({ id }: { id: string }) {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  useSEO({
    title: "Nosotros: Escuela de Aviación en Cancún | ICAAS",
    description: "Conoce ICAAS, escuela de aviación en Cancún con Permiso AFAC F-213: historia, valores, instalaciones, mockup de cabina y convenios para alumnos.",
    path: "/nosotros",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "Acerca de ICAAS Escuela de Aviación",
      "description": "Historia, valores, instalaciones y convenios de ICAAS, escuela de aviación en Cancún con Permiso AFAC F-213.",
      "url": "https://vuela-icaas.com/nosotros"
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, []);

  const coreValues = [
    {
      title: "Seguridad",
      desc: "Nuestra máxima directriz operacional. Capacitamos para prevenir y dominar cualquier contingencia con calma y precisión técnica.",
      icon: Shield
    },
    {
      title: "Eficiencia",
      desc: "Optimizamos cada proceso operativo y de aprendizaje para brindar un adiestramiento estructurado, puntual y de excelencia.",
      icon: Zap
    },
    {
      title: "Liderazgo",
      desc: "Desarrollamos el carácter, la disciplina y las habilidades de mando necesarias para tomar decisiones estratégicas en el ámbito aeronáutico.",
      icon: Award
    }
  ];

  const benefits = [
    {
      title: "SkyMedik",
      benefit: "15% de descuento",
      desc: "En tu examen médico de aptitud psicofísica, con especialistas."
    },
    {
      title: "Inglés Individual",
      benefit: "50% de descuento",
      desc: "En el curso completo de 12 meses de inglés conversacional."
    },
    {
      title: "Sindicato CTM",
      benefit: "Descuento especial",
      desc: "Para agremiados y familiares directos, en carreras y cursos."
    },
    {
      title: "Sindicato CROC",
      benefit: "Descuento especial",
      desc: "Tarifas preferenciales para miembros agremiados."
    }
  ];

  const galleryImages = [
    { id: 1, title: "Recepción", label: "Área de atención para alumnos y aspirantes.", img: fac3Img, thumb: fac3Thumb },
    { id: 2, title: "Aulas", label: "Salones para las clases teóricas.", img: fac1Img, thumb: fac1Thumb },
    { id: 3, title: "Entrenador sintético", label: "Entrenador sintético de vuelo.", img: fac2Img, thumb: fac2Thumb },
    { id: 4, title: "Laboratorio de cómputo", label: "Equipos para prácticas de planeación y despacho.", img: fac4Img, thumb: fac4Thumb },
    { id: 5, title: "Mockup de cabina", label: "Cabina de pasajeros de 12 asientos para las prácticas de Sobrecargo.", img: fac6Img, thumb: fac6Thumb },
    { id: 6, title: "Mockup: panel de servicio", label: "Luces de lectura y ventilación, como en un avión real.", img: fac5Img, thumb: fac5Thumb }
  ];

  const faqs = [
    {
      q: "¿ICAAS está autorizada por la AFAC?",
      a: "Sí. ICAAS Aviación es un centro de capacitación aeronáutica autorizado por la Agencia Federal de Aviación Civil (AFAC) con el Permiso F-213."
    },
    {
      q: "¿Quiénes son los instructores?",
      a: "Nuestros instructores tienen experiencia en aerolíneas como Mexicana de Aviación, Volaris, Viva e Interjet, y llevan esa práctica real al salón de clases."
    },
    {
      q: "¿Desde cuándo existe ICAAS?",
      a: "ICAAS abrió sus puertas en 2026 en Cancún. Somos una escuela nueva, con instalaciones recién equipadas y el Permiso F-213 de la AFAC."
    },
    {
      q: "¿Qué instalaciones tiene la escuela?",
      a: "Contamos con aulas para clases teóricas, un mockup de cabina de pasajeros de 12 asientos para las prácticas de Sobrecargo, entrenador sintético de vuelo, simulador de realidad virtual y laboratorio de cómputo."
    },
    {
      q: "¿Puedo visitar las instalaciones antes de inscribirme?",
      a: "Sí. Te atendemos de lunes a viernes de 8:00 a 15:00 en Pabellón Bonampak (Av. Sayil), locales 205 y 206, en Cancún. Escríbenos por WhatsApp al 998 751 0172 para agendar tu visita."
    },
    {
      q: "¿Qué convenios tienen los alumnos?",
      a: "15% de descuento en el examen médico con SkyMedik, 50% de descuento en el curso de 12 meses de Inglés Individual y descuentos especiales para agremiados de la CTM y la CROC y sus familiares."
    }
  ];

  const eyebrow = 'block mb-2.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67]';
  const titulo = 'text-[30px] md:text-[44px] leading-[1.1] font-extrabold tracking-tight text-white mb-5 md:mb-7';
  const seccion = 'py-16 md:py-24 border-t border-white/[0.06] relative';

  return (
    <div id={id} className="bg-[#0F1115] min-h-screen text-white relative overflow-hidden">

      {/* 1. Nuestra historia: texto y foto de la entrada a la misma altura */}
      <section className="pt-28 md:pt-[152px] pb-16 md:pb-24 relative">
        <div className="max-w-5xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-stretch">
          <div className="lg:col-span-7">
            <span className="inline-block mb-4 px-3.5 py-1.5 rounded-full border border-primary/35 bg-primary/[0.12] text-[#FF6B67] text-xs font-bold uppercase tracking-[0.12em]">
              Sobre ICAAS
            </span>
            <h1 className="text-[38px] md:text-[52px] leading-[1.05] font-extrabold tracking-tight uppercase text-white mb-5">
              Nuestra <span className="text-primary">historia</span>
            </h1>
            <div className="space-y-4 text-base md:text-[17px] leading-[1.6] text-gray-300">
              <p>
                ICAAS abrió sus puertas en 2026 en Cancún, donde se encuentra uno de los principales aeropuertos internacionales del país, para responder a la creciente demanda de adiestramiento aeronáutico que cumpla con los estándares de seguridad de la industria.
              </p>
              <p>
                Nuestros instructores tienen experiencia en aerolíneas como <strong className="text-white font-semibold">Mexicana de Aviación, Volaris, Viva e Interjet</strong>. Por eso no limitamos el conocimiento al pizarrón: formamos profesionales con las competencias para resolver situaciones reales de la operación diaria.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:h-full">
            <img
              src={fachadaSmall}
              srcSet={`${fachadaSmall} 640w, ${fachadaImg} 1920w`}
              sizes="(min-width: 1024px) 420px, 100vw"
              width={1920}
              height={1280}
              alt="Entrada de ICAAS Escuela de Aviación en Pabellón Bonampak, Cancún"
              className="w-full h-auto aspect-4/3 lg:aspect-auto lg:h-full object-cover object-left rounded-3xl"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 2. Pilares */}
      <section className={seccion}>
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="text-center">
            <span className={eyebrow}>Filosofía de trabajo</span>
            <h2 className={titulo}>Pilares de ICAAS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="bg-white/[0.04] border border-white/[0.12] rounded-[20px] p-6 text-center">
                  <div className="size-[52px] rounded-[14px] bg-primary/[0.12] text-[#FF6B67] flex items-center justify-center mx-auto mb-4">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold tracking-normal text-white mb-2">{val.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-gray-300">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Instalaciones */}
      <section className={seccion}>
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="text-center">
            <span className={eyebrow}>Instalaciones</span>
            <h2 className={titulo}>Nuestras instalaciones en Cancún</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5 md:gap-y-7">
            {galleryImages.map((image, idx) => (
              <button
                type="button"
                key={image.id}
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`Ampliar foto: ${image.title}`}
                className="group text-left cursor-pointer p-0"
              >
                <span className="block aspect-[4/3] rounded-2xl md:rounded-[20px] overflow-hidden relative bg-neutral-900">
                  <img
                    src={image.thumb}
                    alt={image.label}
                    width={640}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </span>
                <span className="block mt-2 md:mt-2.5 text-[15px] md:text-base font-bold text-white">{image.title}</span>
                <span className="block text-sm leading-[1.45] text-gray-300">{image.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ventajas de ser alumno */}
      <section className={seccion}>
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="text-center">
            <span className={eyebrow}>Convenios para alumnos</span>
            <h2 className={titulo}>Ventajas de ser alumno</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="bg-[#161A25] border border-white/[0.12] rounded-[20px] p-[22px]">
                <p className="text-sm font-semibold text-gray-300">{b.title}</p>
                <p className="text-[22px] font-extrabold tracking-tight text-white mt-1 mb-2">{b.benefit}</p>
                <p className="text-[15px] leading-normal text-gray-300">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Preguntas frecuentes */}
      <section id="faqs" className={seccion}>
        <div className="max-w-3xl mx-auto px-5 md:px-6">
          <h2 className={`${titulo} text-center`}>Preguntas frecuentes</h2>
          <div className="flex flex-col gap-2.5 md:gap-3">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-colors ${isOpen ? 'bg-[#161A25] border border-white/15' : 'bg-white/[0.04] border border-white/10 hover:border-primary/40'}`}
                >
                  <button
                    onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-[18px] md:px-[22px] py-[18px] md:py-5 flex justify-between items-start gap-3"
                  >
                    <span className="text-base md:text-[17px] font-semibold leading-[1.35] text-white">{faq.q}</span>
                    <span className={`shrink-0 size-6 rounded-full border flex items-center justify-center mt-0.5 transition-transform ${isOpen ? 'rotate-180 bg-primary border-primary text-white' : 'border-white/20 text-gray-300'}`}>
                      <ChevronDown size={14} />
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-[18px] md:px-[22px] pb-[18px] md:pb-5 -mt-1 text-[15px] md:text-base leading-[1.55] text-gray-300">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="pb-16 md:pb-24 relative">
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="h-[260px] md:h-[350px] w-full relative overflow-hidden bg-neutral-900 rounded-t-3xl md:rounded-[28px] md:shadow-xl">
            <LazyMap
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.189569766952!2d-86.82772592534596!3d21.144863384260935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4c2c0628287399%3A0x6339d1b6cf0728c3!2sPabell%C3%B3n%20Bonampak!5e0!3m2!1ses-419!2smx!4v1716934523910!5m2!1ses-419!2smx"
              className="w-full h-full grayscale-[0.8] contrast-[1.2] opacity-80 border-0"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block w-full max-w-sm">
              <div className="bg-[#12151d]/95 backdrop-blur-xl p-8 rounded-[28px] border border-white/10 shadow-2xl text-white text-left">
                <span className="text-[13px] uppercase tracking-[0.1em] text-[#FF6B67] mb-2 block font-bold">Nuestra sede</span>
                <h3 className="text-2xl font-extrabold tracking-tight text-white mb-4">ICAAS</h3>
                <p className="text-sm text-gray-300 leading-relaxed mb-6">Ubicados en Pabellón Bonampak, Av. Sayil, Manzana 5, Lote 2, Locales 205 y 206, Supermanzana 6, Cancún, Quintana Roo.</p>
                <div className="flex flex-col gap-3">
                  <a href="https://wa.me/529987510172" className="flex items-center gap-3 text-white font-bold text-[13px] tracking-wide hover:text-primary transition-colors">
                    <Phone size={16} className="text-primary" />
                    998 751 0172
                  </a>
                  <a href="https://maps.app.goo.gl/hC8aT9iViyz498NV7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white font-bold text-[13px] tracking-wide hover:text-primary transition-colors">
                    <MapPin size={16} className="text-primary" />
                    Pabellón Bonampak, Cancún
                  </a>
                  <a
                    href="https://maps.app.goo.gl/hC8aT9iViyz498NV7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold min-h-11 px-5 rounded-xl transition-colors text-center"
                  >
                    <MapPin size={14} className="text-white" />
                    Abrir en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="md:hidden bg-[#161A25] text-white rounded-b-3xl p-[22px]">
            <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67]">Nuestra sede</p>
            <p className="mt-1.5 mb-4 text-[15px] leading-[1.55] text-gray-200">Pabellón Bonampak, Av. Sayil, Locales 205 y 206, Cancún, Q. Roo, CP 77500.</p>
            <a
              href="https://maps.app.goo.gl/hC8aT9iViyz498NV7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-12 bg-primary text-white rounded-xl font-bold text-[15px]"
            >
              <MapPin size={16} />
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox / Zoom Dialog for Facilities */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              onClick={() => setActiveImageIdx(null)}
            />

            {/* Carousel Item with Controls */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full max-h-[85vh] z-10 rounded-[24px] overflow-hidden bg-neutral-900 border border-white/10 flex flex-col shadow-2xl"
            >
              <button
                onClick={() => setActiveImageIdx(null)}
                className="absolute top-3 right-3 size-11 flex items-center justify-center bg-black/60 hover:bg-black text-white rounded-full border border-white/10 transition-colors z-20"
                aria-label="Cerrar vista"
              >
                ✕
              </button>

              <div className="relative flex-grow h-[60vh] flex items-center justify-center">
                <img
                  src={galleryImages[activeImageIdx].img}
                  alt={galleryImages[activeImageIdx].label}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="bg-black/80 p-5 border-t border-white/5 flex justify-between items-center text-white">
                <div>
                  <span className="text-[13px] font-bold text-[#FF6B67] mb-0.5 block">{galleryImages[activeImageIdx].title}</span>
                  <p className="text-sm sm:text-[15px] font-semibold">{galleryImages[activeImageIdx].label}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveImageIdx((activeImageIdx + galleryImages.length - 1) % galleryImages.length)}
                    className="bg-white/10 min-h-11 px-4 rounded-xl text-white hover:bg-primary transition-colors text-sm font-bold"
                  >
                    Anterior
                  </button>
                  <button 
                    onClick={() => setActiveImageIdx((activeImageIdx + 1) % galleryImages.length)}
                    className="bg-white/10 min-h-11 px-4 rounded-xl text-white hover:bg-primary transition-colors text-sm font-bold"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
