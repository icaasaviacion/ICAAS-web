import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import {
  ArrowRight, Plane, CheckCircle2, GraduationCap, MapPin, Info,
  Mail, Phone, Send, MessageCircle, X, ChevronLeft, ChevronRight, Plus,
  Building2, Languages, Stethoscope, Users2
} from 'lucide-react';
import { LazyMap } from '../components/LazyMap';
import { LoadWhenVisible } from '../components/LoadWhenVisible';
import { trackEvent } from '../lib/analytics';
import { OPCIONES_FORMULARIO } from '../data/opciones-formulario';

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
              "description": "Fórmate profesionalmente como Sobrecargo de Aviación (Asistente de Vuelo) en Cancún con altos estándares y prácticas en mockup de cabina de pasajeros."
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
      <section id="inicio" className="relative min-h-[95vh] pt-32 pb-14 md:pb-20 flex items-end md:items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImgSmall}
            srcSet={`${heroImgSmall} 960w, ${heroImg} 1920w`}
            sizes="100vw"
            width={1920}
            height={1280}
            alt="Sobrecargos de aviación con uniforme rojo en la plataforma junto a un avión"
            className="w-full h-full object-cover opacity-75"
            style={{ backgroundColor: '#000000' }}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black/35 via-black/55 to-black/90" />
          <div className="absolute inset-0 hidden md:block" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,.72) 0%, rgba(0,0,0,.5) 70%, rgba(0,0,0,.4) 100%)' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 w-full text-center">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <span className="inline-block text-[13px] text-white tracking-[0.12em] font-bold uppercase mb-4 md:mb-5 mt-8 px-3.5 py-1.5 border border-white/35 rounded-full">Inscripciones abiertas 2027</span>
            <h1 className="text-[36px] sm:text-5xl md:text-[56px] text-primary font-extrabold tracking-tight leading-[1.08] md:leading-[1.05] mb-4 md:mb-5 max-w-[900px] uppercase">
              ICAAS Escuela de aviación en <span className="text-white">Cancún.</span>
            </h1>
            <p className="text-gray-100 text-[17px] md:text-xl leading-[1.55] md:leading-normal mb-7 md:mb-9 font-normal max-w-[680px]">
              Fórmate en ICAAS con programas diseñados para jóvenes que quieren trabajar en la industria aérea, crecer profesionalmente y construir una carrera con futuro.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-3.5 w-full sm:w-auto">
              <a
                href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white min-h-[52px] md:min-h-14 px-8 rounded-xl font-bold text-base tracking-[0.02em] flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-primary-glow"
              >
                Inscríbete
                <ArrowRight size={18} />
              </a>
              <a
                href="#carreras"
                className="bg-white/10 backdrop-blur-md border border-white/35 text-white min-h-[52px] md:min-h-14 px-8 rounded-xl font-bold text-base flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                Ver carreras
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Scale Immersive CTA Section (Light Mode) */}
      <section className="py-[72px] md:py-28 bg-neutral relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0.35, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto mb-8 md:mb-12"
          >
            <div className="pill-label">Proceso de admisión</div>
            <h2 className="text-[30px] leading-[1.15] sm:text-5xl sm:leading-[1.08] font-extrabold text-secondary tracking-tight">
              ¿Listo para dar el <span className="text-primary">primer paso?</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                href: "https://wa.me/529987510172?text=Hola!%20Me%20interesa%20obtener%20informes%20completos%20de%20las%20carreras%20de%20ICAAS%20Aviaci%C3%B3n.",
                paso: "Paso 1 · WhatsApp",
                titulo: "Chatea con un asesor",
                texto: "Atención personalizada por WhatsApp. Resuelve dudas sobre costos, planes de pago y fechas de inicio.",
                accion: "Iniciar chat",
                icono: <MessageCircle className="size-6" />,
                whatsapp: true,
              },
              {
                href: "#carreras",
                paso: "Paso 2 · Oferta académica",
                titulo: "Elige tu carrera",
                texto: "Explora nuestros programas oficiales para Sobrecargo de Aviación y Oficial de Operaciones con reconocimiento AFAC.",
                accion: "Ver planes de estudio",
                icono: <GraduationCap className="size-6" />,
                whatsapp: false,
              },
              {
                href: "https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20visita%20para%20conocer%20sus%20instalaciones%20en%20Canc%C3%BAn.",
                paso: "Paso 3 · Sede Cancún",
                titulo: "Visita las instalaciones",
                texto: "Conoce nuestro mockup de cabina de pasajeros de 12 asientos y recorre nuestras aulas en Pabellón Bonampak.",
                accion: "Agendar visita",
                icono: <Plane className="size-6" />,
                whatsapp: false,
              },
            ].map((c) => {
              const externo = c.href.startsWith('http');
              return (
                <a
                  key={c.titulo}
                  href={c.href}
                  target={externo ? '_blank' : undefined}
                  rel={externo ? 'noopener noreferrer' : undefined}
                  className="group flex flex-col bg-white border border-gray-200 rounded-3xl p-6 md:p-8 hover:border-primary/40 hover:shadow-lg transition-[border-color,box-shadow] duration-300"
                >
                  <div className="flex items-center gap-3.5 mb-3.5 md:block md:mb-0">
                    <div className={`size-12 md:size-[52px] shrink-0 rounded-[14px] flex items-center justify-center md:mb-5 ${c.whatsapp ? 'bg-[#E8F9EE] text-[#128C4A]' : 'bg-primary/10 text-primary'}`}>
                      {c.icono}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-gray-600 md:mb-1">{c.paso}</p>
                      <h3 className="text-xl md:text-[22px] font-extrabold tracking-tight text-secondary mt-0.5 md:mt-0 md:mb-2.5">{c.titulo}</h3>
                    </div>
                  </div>
                  <p className="text-[15px] md:text-base text-gray-600 leading-[1.55] mb-[18px] md:mb-6 flex-1">{c.texto}</p>
                  <span className={`pt-3.5 md:pt-4 border-t border-gray-100 text-[15px] font-bold flex items-center gap-1.5 ${c.whatsapp ? 'text-[#128C4A]' : 'text-primary-dark'}`}>
                    {c.accion} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Carreras & Cursos Section */}
      <section id="carreras" className="py-[72px] md:py-28 bg-white scroll-mt-16 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">

          <div className="mb-12">
            <div className="pill-label">Carreras profesionales</div>
            <h2 className="text-[30px] leading-[1.15] sm:text-5xl sm:leading-[1.08] font-extrabold tracking-tight text-center mb-3 md:mb-3.5 text-secondary">¿Dónde te ves en la aviación?</h2>
            <p className="max-w-3xl text-base md:text-lg text-gray-600 font-normal text-center mx-auto mb-8 md:mb-11 leading-[1.55]">
              Conoce qué hace cada profesional y descubre qué área conecta contigo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {careers.map((career, index) => (
                <motion.div
                  key={career.id}
                  initial={{ opacity: 0.35, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative h-[280px] md:h-[380px] rounded-3xl overflow-hidden"
                >
                  <img
                    src={career.imageSmall}
                    srcSet={`${career.imageSmall} 960w, ${career.image} 1920w`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={career.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/0 from-25% md:from-30% to-secondary/90" />
                  <Link
                    to={career.id === 'sobrecargo' ? '/sobrecargo' : '/oficial'}
                    className="absolute inset-0 z-30"
                    aria-label={`Ver la carrera de ${career.title}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 p-[22px] md:p-8">
                    <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67] mb-1 md:mb-1.5">Carrera profesional</p>
                    <h3 className="text-[26px] md:text-4xl leading-[1.1] md:leading-[1.05] font-extrabold tracking-tight text-white mb-1.5 md:mb-2">{career.title}</h3>
                    <p className="text-[15px] md:text-base text-gray-200 leading-[1.45] md:leading-normal mb-3.5 md:mb-[18px] max-w-[440px]">{career.shortDesc}</p>
                    <span className="inline-flex items-center gap-1.5 min-h-11 md:min-h-12 px-[18px] md:px-[22px] bg-primary group-hover:bg-red-600 text-white rounded-xl text-[15px] font-bold transition-colors">
                      Ver carrera <ArrowRight size={16} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Red Rectangle Plan de Pagos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 bg-primary text-white rounded-3xl px-6 py-7 md:px-12 md:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-12"
            >
              <div className="lg:max-w-md">
                <h3 className="text-[26px] md:text-4xl font-extrabold uppercase tracking-tight leading-[1.1] md:leading-[1.08] text-white">
                  Planea tu carrera, organiza tus pagos
                </h3>
              </div>
              <div className="lg:max-w-[520px] flex flex-col items-stretch sm:items-start gap-5">
                <p className="text-white text-base md:text-lg font-normal leading-[1.55]">
                  Conoce la opción de comenzar a pagar antes del inicio del curso y distribuir el costo de tu formación.
                </p>
                <a
                  href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20conocer%20el%20plan%20especial%20de%20pagos%20para%20mi%20carrera."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#C42521] min-h-[52px] px-[26px] rounded-xl font-bold text-base hover:bg-neutral transition-colors flex items-center justify-center gap-2"
                >
                  Conoce el plan de pagos <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Subtema: Beneficios y Convenios */}
          <div id="convenios" className="mt-16 md:mt-24 scroll-mt-16">
            <div className="border-t border-gray-100 pt-12 md:pt-16">
              <div className="pill-label">Beneficios y convenios</div>
              <p className="text-gray-600 text-base md:text-lg text-center leading-[1.55] max-w-2xl mx-auto mb-6 md:mb-9">
                Convenios que dan valor agregado a tu matrícula.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              <BenefitCard 
                icon={<Stethoscope className="text-primary size-[22px] lg:size-6" />}
                title="SkyMedik"
                benefit="15% de descuento"
                desc="En tu examen médico de aptitud psicofísica, con especialistas."
                index={0}
              />
              <BenefitCard 
                icon={<Languages className="text-primary size-[22px] lg:size-6" />}
                title="Inglés Individual"
                benefit="50% de descuento"
                desc="En el curso completo de 12 meses de inglés conversacional."
                index={1}
              />
              <BenefitCard 
                icon={<Building2 className="text-primary size-[22px] lg:size-6" />}
                title="Sindicato CTM"
                benefit="Descuento especial"
                desc="Para agremiados y familiares directos, en carreras y cursos."
                index={2}
              />
              <BenefitCard 
                icon={<Users2 className="text-primary size-[22px] lg:size-6" />}
                title="Sindicato CROC"
                benefit="Descuento especial"
                desc="Tarifas preferenciales para miembros agremiados."
                index={3}
              />
            </div>
            
            <div className="mt-4 md:mt-6 p-5 md:p-6 rounded-[20px] md:rounded-3xl border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-6">
               <div className="flex items-center gap-4">
                  <div className="hidden md:flex size-12 shrink-0 bg-primary/10 rounded-full items-center justify-center">
                     <Info className="text-primary size-6" />
                  </div>
                  <p className="text-secondary font-semibold text-[15px] md:text-base leading-[1.45]">Consulta términos y condiciones de cada convenio con admisiones.</p>
               </div>
               <a 
                  href="https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20los%20convenios%20y%20los%20beneficios%20de%20ser%20ICAAS." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-secondary text-white min-h-12 px-8 rounded-xl font-bold text-[15px] hover:bg-primary transition-colors whitespace-nowrap flex items-center justify-center"
               >
                  Pedir información
               </a>
            </div>
          </div>

          {/* New Facilities Subsection */}
          <div id="instalaciones" className="mt-16 md:mt-24 scroll-mt-16 text-center">
            <div className="flex flex-col items-center justify-center mb-7 md:mb-10">
              <div className="max-w-2xl flex flex-col items-center">
                <div className="pill-label">Instalaciones</div>
                <h3 className="text-[30px] leading-[1.15] sm:text-5xl sm:leading-[1.08] font-extrabold tracking-tight">Instalaciones de Vanguardia</h3>
                <p className="text-gray-600 text-base md:text-lg font-normal mt-3 md:mt-3.5 leading-[1.55]">
                  Espacios diseñados para simular entornos reales de trabajo, equipados con la última tecnología en simulación y ayudas académicas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-4 md:gap-x-5 md:gap-y-7 text-left">
              {facilitiesImages.map((img, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar foto: ${img.name}`}
                  className="group text-left cursor-pointer p-0"
                >
                  <span className="block aspect-[4/3] rounded-2xl md:rounded-[20px] overflow-hidden relative">
                    <img
                      src={img.thumb}
                      alt={img.alt}
                      width={640}
                      height={480}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </span>
                  <span className="block mt-1.5 md:mt-2.5 text-[13px] md:text-[15px] font-semibold text-gray-700 leading-snug">{img.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-[72px] md:py-28 bg-neutral scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-7 md:mb-12">
            <div className="pill-label">Preguntas frecuentes</div>
            <h2 className="text-[30px] sm:text-5xl font-extrabold text-secondary tracking-tight">Despeja tus <span className="text-primary">dudas.</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-4">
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
          
          <div className="mt-10 text-center">
            <p className="text-gray-600 text-base">¿Tienes otra pregunta? <a href="#contacto" className="text-primary font-bold hover:underline">Contáctanos directamente.</a></p>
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
      <section id="contacto" className="py-[72px] md:py-28 bg-white md:bg-neutral scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-7 md:mb-11">
            <h2 className="text-[30px] sm:text-5xl mb-3 md:mb-3.5 text-secondary font-extrabold tracking-tight"><span className="text-primary">Hablemos</span> del futuro.</h2>
            <p className="text-gray-600 text-base md:text-lg max-w-xl mx-auto leading-[1.55]">
              ¿Tienes dudas sobre los requisitos o el proceso de inscripción? Nuestro equipo está listo para ayudarte.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
             <div className="lg:col-span-1 flex flex-col gap-2.5 md:gap-3.5">
                <ContactInfoCard 
                  icon={<Phone className="text-primary size-5" />}
                  title="Llámanos / WhatsApp"
                  detail="998 751 0172"
                  sub="Todos los días, 8:00 a 18:00"
                  href="https://wa.me/529987510172"
                />
                <ContactInfoCard 
                  icon={<Mail className="text-primary size-5" />}
                  title="Escríbenos"
                  detail="hola@vuela-caas.com"
                  sub="Te respondemos en horario de atención"
                  href="mailto:hola@vuela-caas.com"
                />
                <ContactInfoCard 
                  icon={<MapPin className="text-primary size-5" />}
                  title="Visítanos"
                  detail="Pabellón Bonampak"
                  sub="Lunes a viernes, 8:00 a 15:00"
                  href="https://maps.app.goo.gl/hC8aT9iViyz498NV7"
                />
             </div>

             <div className="lg:col-span-2 bg-white px-5 py-6 md:p-9 rounded-3xl border border-gray-200">
                <h3 className="text-[22px] md:text-2xl font-extrabold tracking-tight mb-5 md:mb-6">Inicia tu solicitud</h3>
                {submitSuccess ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-3xl text-center">
                    <CheckCircle2 size={48} className="mx-auto mb-4 text-green-500" />
                    <h4 className="text-2xl font-black mb-2">¡Solicitud Enviada!</h4>
                    <p>Nos pondremos en contacto contigo muy pronto.</p>
                  </div>
                ) : (
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-[18px]" onSubmit={handleFormSubmit}>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-nombre" className="text-sm font-semibold text-gray-700">Nombre</label>
                        <input type="text" id="home-nombre" name="nombre" autoComplete="name" placeholder="Ej. Juan Pérez" className="bg-white min-h-[52px] px-3.5 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors font-normal text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-correo" className="text-sm font-semibold text-gray-700">Correo</label>
                        <input type="email" id="home-correo" name="correo" autoComplete="email" placeholder="juan@ejemplo.com" className="bg-white min-h-[52px] px-3.5 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors font-normal text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-celular" className="text-sm font-semibold text-gray-700">Celular</label>
                        <input type="tel" id="home-celular" name="celular" autoComplete="tel" placeholder="998 000 0000" className="bg-white min-h-[52px] px-3.5 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors font-normal text-base" required />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label htmlFor="home-curso" className="text-sm font-semibold text-gray-700">Carrera o curso de interés</label>
                        <select id="home-curso" name="curso" className="bg-white min-h-[52px] px-3.5 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors font-normal text-base" required defaultValue="">
                           <option value="" disabled>Selecciona una opción</option>
                           {OPCIONES_FORMULARIO.map((g) => (
                             <optgroup key={g.grupo} label={g.grupo}>
                               {g.opciones.map((o) => (
                                 <option key={o} value={o}>{o}</option>
                               ))}
                             </optgroup>
                           ))}
                        </select>
                     </div>
                     <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label htmlFor="home-mensaje" className="text-sm font-semibold text-gray-700">Mensaje</label>
                        <textarea id="home-mensaje" name="mensaje" rows={3} placeholder="Cuéntanos tus dudas..." className="bg-white min-h-[52px] px-3.5 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors font-normal text-base py-3" />
                     </div>
                     <div className="md:col-span-2">
                        <p className="text-sm text-gray-600 mb-4 leading-normal">
                          Al enviar tus datos aceptas nuestro <Link to="/aviso-de-privacidad" className="text-primary-dark font-semibold hover:underline">aviso de privacidad</Link>.
                        </p>
                        <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white min-h-[52px] md:min-h-[54px] rounded-xl font-bold text-base hover:bg-primary/90 transition-colors disabled:opacity-70">
                           {isSubmitting ? 'Enviando...' : (
                             <>Enviar solicitud <Send size={16} className="inline ml-2" /></>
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
      <section className="pb-[72px] md:py-24 bg-white md:bg-transparent relative z-10">
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="h-[260px] md:h-[350px] w-full relative overflow-hidden bg-[#12151d]/40 rounded-t-3xl md:rounded-[28px] md:shadow-xl">
            <LazyMap 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.189569766952!2d-86.82772592534596!3d21.144863384260935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4c2c0628287399%3A0x6339d1b6cf0728c3!2sPabell%C3%B3n%20Bonampak!5e0!3m2!1ses-419!2smx!4v1716934523910!5m2!1ses-419!2smx"
              className="w-full h-full grayscale-[0.8] contrast-[1.2] opacity-80 border-0"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block w-full max-w-sm">
               <div className="bg-[#12151d]/95 backdrop-blur-xl p-8 rounded-[32px] border border-white/10 shadow-2xl text-white text-left">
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
          <div className="md:hidden bg-[#12151d] text-white rounded-b-3xl p-[22px]">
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

    </div>
  );
}

function ContactInfoCard({ icon, title, detail, sub, href }: { icon: React.ReactNode, title: string, detail: string, sub: string, href?: string }) {
  const content = (
    <div className="bg-neutral md:bg-white px-[18px] py-4 md:px-[22px] md:py-5 rounded-2xl md:rounded-[20px] flex gap-3.5 items-center md:border md:border-gray-200 hover:border-primary/50 transition-colors group h-full">
       <div className="size-11 bg-white md:bg-neutral rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
          {icon}
       </div>
       <div>
          <h4 className="text-[13px] md:text-sm font-semibold tracking-normal text-gray-600">{title}</h4>
          <p className="text-[17px] md:text-lg font-extrabold tracking-tight text-secondary leading-snug my-0.5 group-hover:text-primary transition-colors">{detail}</p>
          <p className="text-sm text-gray-600 leading-snug">{sub}</p>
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
      initial={{ opacity: 0.35, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="bg-neutral rounded-[20px] lg:rounded-3xl p-[18px] lg:p-7 flex lg:block gap-3.5 text-left"
    >
       <div className="size-11 lg:size-12 shrink-0 bg-white rounded-xl flex items-center justify-center lg:mb-[18px]">
          {icon}
       </div>
       <div>
          <h4 className="text-[13px] lg:text-sm font-semibold tracking-normal text-gray-600">{title}</h4>
          <p className="text-lg lg:text-[22px] font-extrabold tracking-tight text-secondary mt-0.5 mb-1 lg:mt-1 lg:mb-2">{benefit}</p>
          <p className="text-gray-600 text-sm lg:text-[15px] leading-normal">{desc}</p>
       </div>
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
    <div className={`transition-all duration-300 rounded-2xl p-[18px] h-fit ${isOpen ? 'bg-secondary text-white ring-2 ring-primary/20' : 'bg-white border border-gray-200 hover:border-primary/30'}`}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-start text-left gap-2 group"
      >
        <span className={`text-base font-semibold leading-[1.35] text-left transition-colors ${isOpen ? 'text-white' : 'text-secondary group-hover:text-primary'}`}>
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className={`flex-shrink-0 size-6 rounded-full border flex items-center justify-center transition-colors mt-0.5 ${
            isOpen ? 'bg-primary border-primary text-white' : 'border-gray-200 text-gray-400 group-hover:border-primary group-hover:text-primary'
          }`}
        >
          <Plus size={14} />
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
            <div className={`pt-2.5 text-[15px] font-normal leading-[1.55] text-left whitespace-pre-line ${isOpen ? 'text-gray-300' : 'text-gray-600'}`}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
