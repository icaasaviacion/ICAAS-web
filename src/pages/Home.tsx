import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import {
  ArrowRight, Plane, CheckCircle2, GraduationCap, Sparkles, MapPin, Info,
  Mail, Phone, Send, MessageCircle, X, ChevronLeft, ChevronRight, Plus,
  Building2, Languages, Stethoscope, Users2
} from 'lucide-react';
import { LazyMap } from '../components/LazyMap';
import { LoadWhenVisible } from '../components/LoadWhenVisible';
import { trackEvent } from '../lib/analytics';

// El bloque del blog trae el texto de todos los artículos: se descarga solo al acercarse a esa sección
const HomeBlogPreview = lazy(() => import('../components/HomeBlogPreview'));

// Imágenes: versión completa (lightbox / pantallas grandes) y versión reducida (tarjetas y celular)
import heroImg from '../assets/images/sobrecargos-de-aviacion-en-plataforma.webp';
import heroImgSmall from '../assets/images/small/sobrecargos-de-aviacion-en-plataforma-960.webp';
import oficialImg from '../assets/images/oficial-de-operaciones-plataforma-aeropuerto.webp';
import oficialImgSmall from '../assets/images/small/oficial-de-operaciones-plataforma-aeropuerto-960.webp';
import fac1Img from '../assets/images/aula-escuela-de-aviacion-cancun.webp';
import fac2Img from '../assets/images/mockup-cabina-panel-de-servicio-pasajeros.webp';
import fac3Img from '../assets/images/recepcion-icaas-escuela-de-aviacion.webp';
import fac4Img from '../assets/images/laboratorio-de-computo-icaas-cancun.webp';
import fac5Img from '../assets/images/mockup-cabina-asientos-de-pasajeros.webp';
import fac6Img from '../assets/images/mockup-cabina-chaleco-salvavidas.webp';
import fac7Img from '../assets/images/entrenador-sintetico-panel-de-instrumentos.webp';
import fac8Img from '../assets/images/vista-pabellon-bonampak-cancun.webp';
import fac9Img from '../assets/images/entrenador-sintetico-garmin-g1000.webp';
import fac1Thumb from '../assets/images/small/aula-escuela-de-aviacion-cancun-640.webp';
import fac2Thumb from '../assets/images/small/mockup-cabina-panel-de-servicio-pasajeros-640.webp';
import fac3Thumb from '../assets/images/small/recepcion-icaas-escuela-de-aviacion-640.webp';
import fac4Thumb from '../assets/images/small/laboratorio-de-computo-icaas-cancun-640.webp';
import fac5Thumb from '../assets/images/small/mockup-cabina-asientos-de-pasajeros-640.webp';
import fac6Thumb from '../assets/images/small/mockup-cabina-chaleco-salvavidas-640.webp';
import fac7Thumb from '../assets/images/small/entrenador-sintetico-panel-de-instrumentos-640.webp';
import fac8Thumb from '../assets/images/small/vista-pabellon-bonampak-cancun-640.webp';
import fac9Thumb from '../assets/images/small/entrenador-sintetico-garmin-g1000-640.webp';

const sobrecargoImg = heroImg;
const sobrecargoImgSmall = heroImgSmall;

export default function Home({ id }: { id: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useSEO({
    title: "ICAAS Aviación | Escuela de Aviación en Cancún ✈️",
    description: "Fórmate como Sobrecargo u Oficial de Operaciones en Cancún con ICAAS. Programas profesionales con altos estándares y simuladores. ¡Inicia tu carrera hoy!",
    path: "/",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "ICAAS Aviación",
      "alternateName": "Centro de Adiestramiento Aeronáutico del Sureste",
      "description": "Fórmate como Sobrecargo u Oficial de Operaciones en Cancún con ICAAS. Programas profesionales con altos estándares y simuladores.",
      "url": "https://vuela-icaas.com",
      "logo": "https://vuela-icaas.com/logo.png",
      "sameAs": [
        "https://www.facebook.com/icaascancun",
        "https://www.instagram.com/icaascancun"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Av. Sayil, Supermanzana 6, Manzana 5, Lote 2, Locales 205 y 206, Pabellón Bonampak",
        "addressLocality": "Cancún",
        "addressRegion": "Quintana Roo",
        "postalCode": "77500",
        "addressCountry": "MX"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+52-998-751-0172",
        "contactType": "admissions",
        "areaServed": "MX",
        "availableLanguage": "Spanish"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cursos de Aviación",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Course",
              "name": "Sobrecargo de Aviación",
              "description": "Fórmate profesionalmente como Sobrecargo de Aviación (Asistente de Vuelo) en Cancún con altos estándares y simulador de cabina de Airbus A320."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Course",
              "name": "Oficial de Operaciones de Aeronaves",
              "description": "Capacítate en operaciones de vuelo, despacho de aeronaves, navegación comercial y meteorología aeronáutica en Cancún."
            }
          }
        ]
      }
    }
  });

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const nombre = formData.get('nombre') as string;
    const correo = formData.get('correo') as string;
    const celular = formData.get('celular') as string;
    const curso = formData.get('curso') as string;
    const mensaje = formData.get('mensaje') as string;
    
    try {
      // 1. Save to Google Sheets (if configured)
      const sheetUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL;
      
      if (sheetUrl) {
        const urlParams = new URLSearchParams();
        urlParams.append('nombre', nombre);
        urlParams.append('correo', correo);
        urlParams.append('celular', celular);
        urlParams.append('curso', curso);
        urlParams.append('mensaje', mensaje || "");
        urlParams.append('fecha', new Date().toLocaleString());

        try {
          // Usamos mode: 'no-cors' para evitar errores de seguridad del navegador
          await fetch(sheetUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: urlParams.toString()
          });
        } catch (fetchError) {
          console.error("Error crítico en fetch:", fetchError);
        }
      } else {
        console.warn("VITE_GOOGLE_SHEETS_URL no está configurada en este entorno.");
      }
      
      // Track conversion event in Google Analytics
      trackEvent('lead_form', 'submit_home', curso);

      setSubmitSuccess(true);
      (e.target as HTMLFormElement).reset();
      
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error en el envío:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const careers = [
    {
      id: "sobrecargo",
      title: "Sobrecargo de Aviación",
      shortDesc: "El rostro de la aerolínea en el cielo. Formación integral en seguridad y servicio.",
      image: sobrecargoImg,
      imageSmall: sobrecargoImgSmall,
    },
    {
      id: "oficial",
      title: "Oficial de Operaciones",
      shortDesc: "La precisión detrás de cada despegue. El cerebro de la operación aérea.",
      image: oficialImg,
      imageSmall: oficialImgSmall,
    }
  ];

  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [openFAQIndex, setOpenFAQIndex] = React.useState<number | null>(null);

  const facilitiesImages = [
    {
      src: fac1Img,
      thumb: fac1Thumb,
      alt: "Aula de clases teóricas de ICAAS en Cancún",
      name: "Aula de teoría",
      description: "Salón para las clases teóricas de las carreras de Sobrecargo y Oficial de Operaciones."
    },
    {
      src: fac2Img,
      thumb: fac2Thumb,
      alt: "Panel de servicio a pasajeros en el mockup de cabina de ICAAS",
      name: "Mockup de cabina: panel de servicio",
      description: "Panel superior con luces de lectura y ventilación en el mockup de cabina donde practican los sobrecargos."
    },
    {
      src: fac3Img,
      thumb: fac3Thumb,
      alt: "Recepción de ICAAS Escuela de Aviación en Pabellón Bonampak",
      name: "Recepción",
      description: "Área de atención para alumnos y aspirantes en Pabellón Bonampak, Cancún."
    },
    {
      src: fac4Img,
      thumb: fac4Thumb,
      alt: "Equipo de cómputo en el laboratorio de ICAAS Cancún",
      name: "Laboratorio de cómputo",
      description: "Equipos para prácticas de planeación y despacho de vuelos."
    },
    {
      src: fac5Img,
      thumb: fac5Thumb,
      alt: "Asientos de pasajeros en el mockup de cabina de ICAAS",
      name: "Mockup de cabina: asientos",
      description: "Asientos con cinturón de seguridad para las prácticas de seguridad y servicio a bordo."
    },
    {
      src: fac6Img,
      thumb: fac6Thumb,
      alt: "Chaleco salvavidas bajo el asiento en el mockup de cabina de ICAAS",
      name: "Mockup de cabina: equipo de emergencia",
      description: "Chaleco salvavidas bajo el asiento para practicar los procedimientos de emergencia de sobrecargo."
    },
    {
      src: fac7Img,
      thumb: fac7Thumb,
      alt: "Panel de instrumentos del entrenador sintético de vuelo de ICAAS",
      name: "Entrenador sintético de vuelo",
      description: "Panel de instrumentos y mandos del entrenador sintético de vuelo."
    },
    {
      src: fac8Img,
      thumb: fac8Thumb,
      alt: "Vista de Pabellón Bonampak, sede de ICAAS en Cancún",
      name: "Pabellón Bonampak",
      description: "Plaza donde se ubica ICAAS, sobre Av. Sayil en Cancún."
    },
    {
      src: fac9Img,
      thumb: fac9Thumb,
      alt: "Pantallas Garmin G1000 del entrenador sintético de vuelo de ICAAS",
      name: "Entrenador sintético: Garmin G1000",
      description: "Pantallas de navegación Garmin G1000 del entrenador sintético de vuelo."
    }
  ];

  return (
    <div id={id} className="overflow-hidden">
      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="absolute top-6 right-6 p-4 text-white hover:text-primary z-50"
              onClick={() => setLightboxIndex(null)}
              aria-label="Cerrar foto"
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-6 p-4 text-white hover:text-primary z-50"
              aria-label="Foto anterior"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + facilitiesImages.length) % facilitiesImages.length); }}
            >
              <ChevronLeft size={48} />
            </button>
            <button
              className="absolute right-6 p-4 text-white hover:text-primary z-50"
              aria-label="Foto siguiente"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % facilitiesImages.length); }}
            >
              <ChevronRight size={48} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={facilitiesImages[lightboxIndex].src}
              alt={facilitiesImages[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
              decoding="async"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-[95vh] pt-32 pb-20 flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImgSmall}
            srcSet={`${heroImgSmall} 960w, ${heroImg} 1920w`}
            sizes="100vw"
            width={1920}
            height={1280}
            alt="Sobrecargos de aviación con uniforme rojo en la plataforma junto a un avión"
            className="w-full h-full object-cover scale-105 opacity-60"
            style={{ backgroundColor: '#000000' }}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <span className="text-xs text-[#ffffff] tracking-[0.3em] font-bold uppercase mb-4 block mt-8">Inscripciones abiertas 2026</span>
            <h1 className="text-3xl sm:text-4xl md:text-[45px] text-[#EE3E3A] font-bold tracking-tight leading-tight md:leading-[50px] mb-6 md:mb-8 max-w-5xl uppercase">
              ICAAS Escuela de aviación en <span className="text-white">Cancún.</span>
            </h1>
            <p className="text-gray-200 text-base sm:text-lg md:text-[20px] leading-relaxed md:leading-[25px] mb-10 font-light max-w-3xl">
              Fórmate en ICAAS con programas diseñados para jóvenes que quieren trabajar en la industria aérea, crecer profesionalmente y construir una carrera con futuro.
            </p>
            <div className="flex flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-4 py-3 sm:px-8 sm:py-4 rounded-lg font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-primary-glow flex-1 sm:flex-none"
              >
                Inscríbete
                <ArrowRight size={14} className="sm:size-4" />
              </a>
              <a
                href="#carreras"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-3 sm:px-8 sm:py-4 rounded-lg font-bold uppercase tracking-widest text-xs hover:bg-white/20 transition-all text-center flex-1 sm:flex-none"
              >
                Oferta Académica
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Scale Immersive CTA Section (Light Mode) */}
      <section className="py-28 md:py-36 bg-neutral border-t border-b border-gray-100 relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0.35, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4 bg-primary/10 text-primary border border-primary/15 rounded-full px-5 py-2 w-fit mx-auto">
              <Sparkles size={14} className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.25em]">Proceso de Admisión ICAAS</span>
            </div>
            <h2 className="text-[32px] leading-[36px] sm:text-[48px] sm:leading-[48px] font-black text-secondary italic tracking-tight mb-6">
              ¿Listo para dar el <span className="text-primary">primer paso?</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* CTA 1: WhatsApp Informes */}
            <motion.a 
               href="https://wa.me/529987510172?text=Hola!%20Me%20interesa%20obtener%20informes%20completos%20de%20las%20carreras%20de%20ICAAS%20Aviaci%C3%B3n."
               target="_blank" 
               rel="noopener noreferrer"
               whileHover={{ y: -6, scale: 1.02 }}
               transition={{ duration: 0.3 }}
               className="flex flex-col justify-between p-8 rounded-[32px] bg-white border border-gray-100 hover:border-primary/40 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] hover:shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl w-fit group-hover:bg-[#25D366] group-hover:text-white transition-colors mb-6 shadow-sm">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-2">Canal Directo</span>
                <h3 className="text-xl font-black tracking-tight text-secondary group-hover:text-primary transition-colors mb-3">
                  1. Chatea con un Asesor
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-6">
                  Atención personalizada inmediata por WhatsApp. Resuelve dudas sobre costos, planes de pago y becas disponibles hoy mismo.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-600 group-hover:text-emerald-700 pt-4 border-t border-gray-100">
                Iniciar chat en WhatsApp <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>

            {/* CTA 2: Flexibilidad Carreras */}
            <motion.a 
               href="#carreras"
               whileHover={{ y: -6, scale: 1.02 }}
               transition={{ duration: 0.3 }}
               className="flex flex-col justify-between p-8 rounded-[32px] bg-white border border-gray-100 hover:border-primary/40 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] hover:shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="bg-primary/10 text-primary p-4 rounded-2xl w-fit group-hover:bg-primary group-hover:text-white transition-colors mb-6 shadow-sm">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-2">Oferta Académica</span>
                <h3 className="text-xl font-black tracking-tight text-secondary group-hover:text-primary transition-colors mb-3">
                  2. Selecciona tu Carrera
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-6">
                  Explora nuestros programas oficiales para Sobrecargo de Aviación y Oficial de Operaciones con reconocimiento AFAC.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary group-hover:text-red-600 pt-4 border-t border-gray-100">
                Ver planes de estudio <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>

            {/* CTA 3: Visitas Presenciales */}
            <motion.a 
               href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20visita%20para%20conocer%20sus%20instalaciones%20y%20el%20simulador%20en%20Canc%C3%BAn."
               target="_blank" 
               rel="noopener noreferrer"
               whileHover={{ y: -6, scale: 1.02 }}
               transition={{ duration: 0.3 }}
               className="flex flex-col justify-between p-8 rounded-[32px] bg-white border border-gray-100 hover:border-primary/40 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] hover:shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="bg-indigo-50 text-indigo-600 p-4 rounded-2xl w-fit group-hover:bg-indigo-600 group-hover:text-white transition-colors mb-6 shadow-sm">
                  <Plane className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-2">Sede Cancún</span>
                <h3 className="text-xl font-black tracking-tight text-secondary group-hover:text-primary transition-colors mb-3">
                  3. Agenda Visita a Instalaciones
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-6">
                  Ven a conocer nuestro simulador de cabina Airbus A320 y recorre nuestras aulas modernas ubicadas en Pabellón Bonampak.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-600 group-hover:text-indigo-700 pt-4 border-t border-gray-100">
                Agendar cita presencial <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Carreras & Cursos Section */}
      <section id="carreras" className="py-24 bg-white scroll-mt-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">

          <div className="mb-12">
            <div className="flex items-center justify-center gap-2 mb-4 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Carreras Profesionales</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black text-center mb-4 text-secondary">¿Dónde te ves en la aviación?</h2>
            <p className="max-w-3xl text-sm sm:text-base md:text-lg text-gray-500 font-light text-center mx-auto mb-12 leading-relaxed">
              Conoce qué hace cada profesional y descubre qué área conecta contigo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-6">
              {careers.map((career, index) => (
                <motion.div
                  key={career.id}
                  initial={{ opacity: 0.35, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative min-h-[180px] sm:min-h-[280px] rounded-[24px] sm:rounded-[28px] overflow-hidden cursor-pointer col-span-1 md:col-span-5 border border-secondary shadow-primary-glow/10 hover:shadow-2xl transition-all duration-300"
                >
                  <img 
                    src={career.imageSmall} 
                    srcSet={`${career.imageSmall} 960w, ${career.image} 1920w`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={career.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-secondary/60 group-hover:bg-secondary/40 transition-all duration-500 z-10" />
                  <Link
                    to={career.id === 'sobrecargo' ? '/sobrecargo' : '/oficial'}
                    className="absolute inset-0 z-30"
                    aria-label={`Ver la carrera de ${career.title}`}
                  />
                  
                  <div className="absolute inset-0 z-20 p-3 sm:p-5 lg:p-6 flex flex-col items-center justify-center text-center">
                    <div className="flex justify-center items-center mb-1 sm:mb-4 relative z-10 w-full">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] block text-primary">Carrera Profesional</span>
                    </div>

                    <div className="relative z-10 mb-2 sm:mb-4 max-w-lg flex flex-col items-center">
                      <h3 className="font-black leading-tight group-hover:scale-105 transition-transform italic text-white text-lg md:text-3xl lg:text-4xl mb-1 sm:mb-2">{career.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-300 line-clamp-3 sm:line-clamp-2 font-light leading-relaxed max-w-xs text-center">
                        {career.shortDesc}
                      </p>
                    </div>

                    <div className="mt-auto md:mt-4 relative z-10 flex justify-center w-full">
                      <div className="bg-primary hover:bg-red-600 text-white w-fit px-3 py-2 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-[11px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-1 sm:gap-2 mx-auto">
                        Ver ficha <ArrowRight size={10} className="sm:size-3.5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Red Rectangle Plan de Pagos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 bg-primary text-white rounded-[28px] p-8 md:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8"
            >
              <div className="lg:max-w-md">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black italic uppercase tracking-tight leading-tight mb-2">
                  Planea tu carrera<br />Organiza tus pagos
                </h3>
              </div>
              <div className="lg:max-w-xl flex flex-col items-start gap-6">
                <p className="text-white/90 text-sm sm:text-base font-light leading-relaxed">
                  Conoce la opción de comenzar a pagar antes del inicio del curso y distribuir el costo de tu formación.
                </p>
                <a
                  href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20conocer%20el%20plan%20especial%20de%20pagos%20para%20mi%20carrera."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary px-6 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-neutral hover:text-secondary transition-all shadow-lg flex items-center gap-2"
                >
                  Conoce el plan especial <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Subtema: Beneficios y Convenios */}
          <div id="convenios" className="mt-20 scroll-mt-16 text-center">
            <div className="mb-8">
              <div className="border-t border-gray-100 pt-10 flex flex-col items-center justify-center mb-6">
                <div className="flex items-center justify-center gap-2 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Beneficios y Convenios</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm sm:text-base font-light text-center leading-relaxed max-w-2xl mx-auto mb-10">
                Diseñamos convenios exclusivos para brindarte valor agregado a tu matrícula y facilitar tu camino hacia el éxito aeronáutico.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              <BenefitCard 
                icon={<Stethoscope className="text-primary size-6" />}
                title="SkyMedik"
                benefit="15% de Descuento"
                desc="En tu examen médico de aptitud psicofísica. Realízalo de manera rápida y eficiente con especialistas."
                index={0}
              />
              <BenefitCard 
                icon={<Languages className="text-primary size-6" />}
                title="Inglés Individual"
                benefit="50% de Descuento"
                desc="En el curso completo de 12 meses. Domina el idioma inglés conversacional indispensable para tu carrera en la aviación internacional."
                index={1}
              />
              <BenefitCard 
                icon={<Building2 className="text-primary size-6" />}
                title="Sindicato CTM"
                benefit="Descuento Especial"
                desc="Beneficios exclusivos para agremiados y familiares directos en todas nuestras carreras y cursos."
                index={2}
              />
              <BenefitCard 
                icon={<Users2 className="text-primary size-6" />}
                title="Sindicato CROC"
                benefit="Descuento Especial"
                desc="Tarifas preferenciales para miembros agremiados, apoyando el crecimiento profesional de sus integrantes."
                index={3}
              />
            </div>
            
            <div className="mt-12 p-8 bg-neutral rounded-[32px] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-4">
                  <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center">
                     <Info className="text-primary size-6" />
                  </div>
                  <p className="text-secondary font-bold text-sm md:text-base italic text-center md:text-left">Consulta términos y condiciones de cada convenio con nuestro equipo de admisiones.</p>
               </div>
               <a 
                  href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20los%20convenios%20y%20los%20beneficios%20de%20ser%20ICAAS." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-secondary text-white px-8 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-primary transition-colors whitespace-nowrap shadow-xl"
               >
                  Solicitar Info
               </a>
            </div>
          </div>

          {/* New Facilities Subsection */}
          <div id="instalaciones" className="mt-20 scroll-mt-16 text-center">
            <div className="flex flex-col items-center justify-center gap-8 mb-16">
              <div className="max-w-2xl flex flex-col items-center">
                <div className="flex items-center justify-center gap-2 mb-4 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Entorno Profesional</span>
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black italic">Instalaciones de Vanguardia</h3>
                <p className="text-gray-500 text-base sm:text-lg font-light mt-6 leading-relaxed">
                  Espacios diseñados para simular entornos reales de trabajo, equipados con la última tecnología en simulación y ayudas académicas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 sm:gap-6">
              {facilitiesImages.map((img, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar foto: ${img.name}`}
                  className="aspect-video sm:aspect-4/3 rounded-[20px] sm:rounded-[24px] overflow-hidden relative group cursor-pointer border border-gray-150 shadow-md p-0"
                >
                  <img 
                    src={img.thumb} 
                    alt={img.alt} 
                    width={640}
                    height={640}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-neutral/30 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Preguntas frecuentes</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-secondary tracking-tighter">Despeja tus <span className="text-primary italic">dudas.</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {[
              {
                question: "¿Qué carreras y cursos de aviación ofrecen en Cancún?",
                answer: "En ICAAS somos especialistas en la formación de Sobrecargos de Aviación y Oficiales de Operaciones Aeronáuticas. También contamos con cursos de especialización como Sobrecargo Ejecutivo (aviación VIP), Introducción al A320 y entrenamiento en simuladores con tecnología de vanguardia."
              },
              {
                question: "¿Cuáles son los requisitos para estudiar la carrera de sobrecargo en ICAAS?",
                answer: "Los requisitos básicos incluyen ser mayor de 18 años (o estar por cumplirlos), contar con bachillerato terminado y obtener el Certificado de Aptitud Psicofísica (examen médico de la AFAC). ¡Nosotros te orientamos en todo el proceso!"
              },
              {
                question: "¿Tienen convenios o beneficios para sus alumnos?",
                answer: "¡Sí! Contamos con convenios exclusivos: 50% de descuento en Inglés Individual para que salgas bilingüe, y 15% de descuento en tu examen médico con SkyMedik. También tenemos beneficios especiales para agremiados de la CTM y CROC."
              },
              {
                question: "¿Dónde se encuentra ubicada la escuela de aviación?",
                answer: "Estamos en el corazón de Cancún: Pabellón Bonampak (Av. Sayil), locales 205 y 206. Nuestras instalaciones están diseñadas para simular entornos reales de trabajo. ¡Ven a conocernos!"
              },
              {
                question: "¿Es necesario hablar inglés para inscribirme a la carrera?",
                answer: "No es obligatorio para iniciar tu formación, pero es fundamental para trabajar en aerolíneas internacionales. Por eso, en ICAAS te facilitamos el dominio del idioma a través de nuestro convenio con Inglés Individual."
              },
              {
                question: "¿Tienen diferentes opciones de pago?",
                answer: "Sí, contamos con diferentes opciones de pago y planes de financiamiento diseñados para que se ajusten a tus necesidades. Contáctanos para conocer cómo podemos ayudarte a cumplir tu sueño de entrar en el mundo aeronáutico."
              }
            ].map((faq, index) => (
              <FAQItem 
                key={index} 
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQIndex === index}
                onToggle={() => { setOpenFAQIndex(openFAQIndex === index ? null : index); }}
              />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-gray-500 font-light italic">¿Tienes otra pregunta? <a href="#contacto" className="text-primary font-bold hover:underline">Contáctanos directamente.</a></p>
          </div>
        </div>
      </section>

      {/* Blog Section: últimos artículos (se carga al acercarse) */}
      <LoadWhenVisible id="blog" minHeight={900}>
        <Suspense fallback={<div style={{ minHeight: 900 }} />}>
          <HomeBlogPreview />
        </Suspense>
      </LoadWhenVisible>

      {/* Contacto Section (Merged from Contact.tsx) */}
      <section id="contacto" className="py-24 bg-neutral border-t border-gray-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl mb-4 text-black font-black tracking-tighter"><span className="text-primary">Hablemos</span> del futuro.</h2>
            <p className="text-gray-400 text-base max-w-xl mx-auto font-light">
              ¿Tienes dudas sobre los requisitos o el proceso de inscripción? Nuestro equipo está listo para ayudarte.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
             <div className="lg:col-span-1 flex flex-col gap-4 md:gap-5">
                <ContactInfoCard 
                  icon={<Phone className="text-primary size-5" />}
                  title="Llámanos / WhatsApp"
                  detail="998 751 0172"
                  sub="Todos los días, 8am - 6pm"
                  href="https://wa.me/529987510172"
                />
                <ContactInfoCard 
                  icon={<Mail className="text-primary size-5" />}
                  title="Escríbenos"
                  detail="hola@vuela-caas.com"
                  sub="Respuesta rápida"
                  href="mailto:hola@vuela-caas.com"
                />
                <ContactInfoCard 
                  icon={<MapPin className="text-primary size-5" />}
                  title="Visítanos"
                  detail="Pabellón Bonampak"
                  sub="Locales 205-206, Cancún"
                  href="https://maps.app.goo.gl/hC8aT9iViyz498NV7"
                />
             </div>

             <div className="lg:col-span-2 bg-white p-6 md:p-10 rounded-[30px] md:rounded-[40px] shadow-sleek border border-gray-100">
                <h3 className="text-2xl font-black mb-8 italic text-center">Inicia tu Solicitud</h3>
                {submitSuccess ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-3xl text-center">
                    <CheckCircle2 size={48} className="mx-auto mb-4 text-green-500" />
                    <h4 className="text-2xl font-black mb-2">¡Solicitud Enviada!</h4>
                    <p className="font-light">Nos pondremos en contacto contigo muy pronto.</p>
                  </div>
                ) : (
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-5" onSubmit={handleFormSubmit}>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-nombre" className="text-[11px] uppercase font-black tracking-widest text-gray-500 px-1">Nombre</label>
                        <input type="text" id="home-nombre" name="nombre" autoComplete="name" placeholder="Ej. Juan Pérez" className="bg-neutral p-3.5 rounded-xl border border-transparent focus:border-primary outline-none transition-all font-light text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-correo" className="text-[11px] uppercase font-black tracking-widest text-gray-500 px-1">Correo</label>
                        <input type="email" id="home-correo" name="correo" autoComplete="email" placeholder="juan@ejemplo.com" className="bg-neutral p-3.5 rounded-xl border border-transparent focus:border-primary outline-none transition-all font-light text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-celular" className="text-[11px] uppercase font-black tracking-widest text-gray-500 px-1">Celular</label>
                        <input type="tel" id="home-celular" name="celular" autoComplete="tel" placeholder="998 000 0000" className="bg-neutral p-3.5 rounded-xl border border-transparent focus:border-primary outline-none transition-all font-light text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-curso" className="text-[11px] uppercase font-black tracking-widest text-gray-500 px-1">Carrera o curso de interés</label>
                        <select id="home-curso" name="curso" className="bg-neutral p-3.5 rounded-xl border border-transparent focus:border-primary outline-none transition-all font-light text-base appearance-none" required defaultValue="">
                           <option value="" disabled>Selecciona una opción</option>
                           <optgroup label="Carreras">
                             <option value="Sobrecargo de Aviación">Sobrecargo de Aviación</option>
                             <option value="Oficial de Operaciones">Oficial de Operaciones</option>
                           </optgroup>
                           <optgroup label="Cursos">
                             <option value="Sobrecargo Ejecutivo">Sobrecargo Ejecutivo</option>
                             <option value="Simulador VR">Simulador VR</option>
                             <option value="Hora de Simulador">Hora de Simulador</option>
                           </optgroup>
                        </select>
                     </div>
                     <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label htmlFor="home-mensaje" className="text-[11px] uppercase font-black tracking-widest text-gray-500 px-1">Mensaje</label>
                        <textarea id="home-mensaje" name="mensaje" rows={3} placeholder="Cuéntanos tus dudas..." className="bg-neutral p-3.5 rounded-xl border border-transparent focus:border-primary outline-none transition-all font-light text-base" />
                     </div>
                     <div className="md:col-span-2">
                        <p className="text-xs text-gray-500 font-light text-center mb-4">
                          Al enviar tus datos aceptas nuestro <Link to="/aviso-de-privacidad" className="text-primary font-bold hover:underline">aviso de privacidad</Link>.
                        </p>
                        <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-primary-glow hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100">
                           {isSubmitting ? 'Enviando...' : (
                             <>Enviar Solicitud <Send size={14} className="inline ml-2" /></>
                           )}
                        </button>
                     </div>
                  </form>
                )}
             </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-transparent relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[350px] w-full relative overflow-hidden bg-[#12151d]/40 rounded-[28px] border border-white/5 shadow-xl">
            <LazyMap 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.189569766952!2d-86.82772592534596!3d21.144863384260935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4c2c0628287399%3A0x6339d1b6cf0728c3!2sPabell%C3%B3n%20Bonampak!5e0!3m2!1ses-419!2smx!4v1716934523910!5m2!1ses-419!2smx"
              className="w-full h-full grayscale-[0.8] contrast-[1.2] opacity-80 border-0"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block w-full max-w-sm">
               <div className="bg-[#12151d]/95 backdrop-blur-xl p-8 rounded-[32px] border border-white/10 shadow-2xl text-white text-left">
                  <span className="text-[10px] uppercase tracking-widest text-primary mb-2 block font-black">Nuestra Sede</span>
                  <h3 className="text-2xl font-black text-white mb-4 italic">ICAAS</h3>
                  <p className="text-[10px] text-gray-400 font-light leading-relaxed mb-6">Ubicados en Pabellón Bonampak, Av. Sayil, Manzana 5, Lote 2, Locales 205 y 206, Supermanzana 6, Cancún, Quintana Roo.</p>
                  <div className="flex flex-col gap-3">
                    <a href="https://wa.me/529987510172" className="flex items-center gap-3 text-white font-black text-[10px] tracking-widest uppercase hover:text-primary transition-colors">
                      <Phone size={16} className="text-primary" />
                      998 751 0172
                    </a>
                    <a href="https://maps.app.goo.gl/hC8aT9iViyz498NV7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white font-black text-[10px] tracking-widest uppercase hover:text-primary transition-colors">
                       <MapPin size={16} className="text-primary" />
                       Pabellón Bonampak, Cancún
                    </a>
                    <a 
                      href="https://maps.app.goo.gl/hC8aT9iViyz498NV7" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white text-[10px] font-black uppercase tracking-wider py-3 px-5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border border-white/10 text-center"
                    >
                      <MapPin size={12} className="text-white" />
                      Abrir en Google Maps
                    </a>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function ContactInfoCard({ icon, title, detail, sub, href }: { icon: React.ReactNode, title: string, detail: string, sub: string, href?: string }) {
  const content = (
    <div className="bg-white p-4 lg:p-5 rounded-2xl md:rounded-3xl flex gap-3 lg:gap-4 items-center shadow-sm border border-gray-100 hover:border-primary/50 transition-all group h-full">
       <div className="size-10 lg:size-11 bg-neutral rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
          {icon}
       </div>
       <div>
          <h4 className="text-[10px] uppercase tracking-widest font-black text-gray-500 mb-0.5">{title}</h4>
          <p className="text-xs lg:text-sm font-black text-secondary leading-tight mb-0.5 group-hover:text-primary transition-colors">{detail}</p>
          <p className="text-[11px] text-gray-500 leading-tight">{sub}</p>
       </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block">
        {content}
      </a>
    );
  }

  return content;
}

function BenefitCard({ icon, title, benefit, desc, index = 0 }: { icon: React.ReactNode, title: string, benefit: string, desc: string, index?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0.35, y: 10, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -12, scale: 1.01 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className="bg-neutral p-4 sm:p-8 rounded-[24px] sm:rounded-[32px] border border-gray-100 hover:border-primary/30 hover:shadow-2xl transition-all duration-300 group cursor-default flex flex-col items-center text-center"
    >
       <div className="size-10 sm:size-14 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 mx-auto">
          {React.cloneElement(icon as React.ReactElement, { size: undefined, className: (icon as React.ReactElement).props.className?.replace('size-6', 'size-5 sm:size-6') })}
       </div>
       <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-2">{title}</h4>
       <div className="text-sm sm:text-xl font-black text-secondary mb-2 sm:mb-3 italic group-hover:text-primary transition-colors duration-300">{benefit}</div>
       <p className="text-gray-500 text-[11px] sm:text-xs font-light leading-relaxed">{desc}</p>
    </motion.div>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className={`transition-all duration-300 rounded-xl p-3.5 sm:p-4 h-fit ${isOpen ? 'bg-secondary text-white ring-2 ring-primary/20' : 'bg-white border border-gray-100 hover:border-primary/20 hover:shadow-lg'}`}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-start text-left gap-2 group"
      >
        <span className={`text-[13px] sm:text-[14px] font-bold leading-tight text-left transition-colors ${isOpen ? 'text-white' : 'text-secondary group-hover:text-primary'}`}>
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className={`flex-shrink-0 size-5 rounded-full border flex items-center justify-center transition-colors mt-0.5 ${
            isOpen ? 'bg-primary border-primary text-white' : 'border-gray-200 text-gray-400 group-hover:border-primary group-hover:text-primary'
          }`}
        >
          <Plus size={12} />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className={`pt-2 text-[13px] font-light leading-relaxed text-left whitespace-pre-line ${isOpen ? 'text-gray-300' : 'text-gray-500'}`}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
