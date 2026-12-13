// Workspace update to trigger GitHub export
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import {
  Check, MessageSquare, ChevronDown, ChevronRight, Phone, MapPin
} from 'lucide-react';
import { LazyMap } from '../components/LazyMap';

// Import images
import sobrecargoQueEsImg from '../assets/images/que-es-un-sobrecargo-de-aviacion.webp';
import oficialQueEsImg from '../assets/images/que-es-un-oficial-de-operaciones.webp';

// Import newly generated images for the grids
import cabin1 from '../assets/images/mockup-cabina-de-pasajeros-1.webp';
import cabin2 from '../assets/images/mockup-cabina-asientos-de-pasajeros.webp';
import cabin3 from '../assets/images/mockup-cabina-panel-de-servicio-pasajeros.webp';
import cabin4 from '../assets/images/mockup-cabina-chaleco-salvavidas.webp';

import trainer1 from '../assets/images/entrenador-sintetico-de-vuelo-1.webp';
import trainer2 from '../assets/images/entrenador-sintetico-de-vuelo-2.webp';
import trainer3 from '../assets/images/entrenador-sintetico-de-vuelo-3.webp';
import trainer4 from '../assets/images/entrenador-sintetico-de-vuelo-4.webp';

// Versiones reducidas: miniaturas de la galería (640 px) y foto «¿Qué es?» (960 px)
import sobrecargoQueEsSmall from '../assets/images/small/que-es-un-sobrecargo-de-aviacion-960.webp';
import oficialQueEsSmall from '../assets/images/small/que-es-un-oficial-de-operaciones-960.webp';
import cabin1Thumb from '../assets/images/small/mockup-cabina-de-pasajeros-1-640.webp';
import cabin2Thumb from '../assets/images/small/mockup-cabina-asientos-de-pasajeros-640.webp';
import cabin3Thumb from '../assets/images/small/mockup-cabina-panel-de-servicio-pasajeros-640.webp';
import cabin4Thumb from '../assets/images/small/mockup-cabina-chaleco-salvavidas-640.webp';
import trainer1Thumb from '../assets/images/small/entrenador-sintetico-de-vuelo-1-640.webp';
import trainer2Thumb from '../assets/images/small/entrenador-sintetico-de-vuelo-2-640.webp';
import trainer3Thumb from '../assets/images/small/entrenador-sintetico-de-vuelo-3-640.webp';
import trainer4Thumb from '../assets/images/small/entrenador-sintetico-de-vuelo-4-640.webp';

interface CareerLandingProps {
  careerKey: 'sobrecargo' | 'oficial';
}

const cinematicFadeIn = {
  initial: { opacity: 0.35, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.05, margin: "-50px 0px" },
  transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } // Highly polished custom Bezier curve for cinematic speed deceleration
};

export default function CareerLanding({ careerKey }: CareerLandingProps) {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [careerKey]);

  const seoConfig = careerKey === 'sobrecargo' ? {
    title: "Carrera de Sobrecargo de Aviación en Cancún | ICAAS",
    description: "Estudia la carrera de Sobrecargo de Aviación en Cancún. Modalidad escolarizada o sabatina y prácticas en mockup de cabina. ¡Solicita informes!",
    path: "/sobrecargo",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Sobrecargo de Aviación (Asistente de Vuelo)",
      "description": "Fórmate profesionalmente como Sobrecargo de Aviación en Cancún con altos estándares y prácticas en mockup de cabina de pasajeros.",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "ICAAS Aviación",
        "sameAs": "https://vuela-icaas.com"
      },
      "educationalCredentialAwarded": "Licencia de Sobrecargo de Aviación",
      "offers": {
        "@type": "Offer",
        "category": "Education"
      }
    }
  } : {
    title: "Oficial de Operaciones (Despachador) en Cancún | ICAAS",
    description: "Estudia para Oficial de Operaciones (despachador de vuelo) con capacidad RTAR en Cancún. Práctica en entrenador sintético de vuelo. ¡Solicita informes!",
    path: "/oficial",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Oficial de Operaciones de Aeronaves (Despachador de Vuelo)",
      "description": "Capacítate en operaciones de vuelo, despacho de aeronaves, navegación comercial y meteorología aeronáutica en Cancún.",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "ICAAS Aviación",
        "sameAs": "https://vuela-icaas.com"
      },
      "educationalCredentialAwarded": "Licencia de Oficial de Operaciones de Aeronaves",
      "offers": {
        "@type": "Offer",
        "category": "Education"
      }
    }
  };

  useSEO(seoConfig);

  const careersData = {
    sobrecargo: {
      id: "sobrecargo",
      title: "Sobrecargo de Aviación",
      tagline: "El corazón de la seguridad y el servicio en el cielo",
      whatsapp: "https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n%20de%20la%20carrera%20de%20Sobrecargo%20de%20Aviaci%C3%B3n.",
      queEs: {
        heading: "¿Qué es un Sobrecargo de Aviación?",
        text1: "El Sobrecargo de Aviación (oficialmente Tripulante de Cabina de Pasajeros o TCP) es el profesional aeronáutico encargado primordialmente de salvaguardar la seguridad de los pasajeros a bordo de una aeronave y, de manera complementaria, de asegurar su máximo confort y servicio a bordo.",
        text2: "Lejos de limitarse a la hospitalidad, el sobrecargo es un elemento técnico clave capacitado minuciosamente bajo regulaciones internacionales para gestionar la seguridad de los pasajeros a bordo de la aeronave.",
        image: sobrecargoQueEsImg,
        imageWidth: 1200,
        imageHeight: 896,
        imageSmall: sobrecargoQueEsSmall
      },
      imagesGrid: {
        title: "Mockup de cabina de pasajeros",
        subtitle: "Entrenamiento inmersivo en cabina real",
        description: "En ICAAS contamos con un mockup de cabina de pasajeros que cuenta con 12 asientos, half galley y cumple rigurosamente con todo lo necesario para las prácticas operacionales y de seguridad que deben realizar los sobrecargos.",
        images: [
          { src: cabin1, thumb: cabin1Thumb, name: "Fila de asientos", alt: "Compartimentos superiores y fila de asientos del mockup de cabina de 12 asientos de ICAAS" },
          { src: cabin2, thumb: cabin2Thumb, name: "Asientos con cinturón", alt: "Asientos de pasajeros con cinturón de seguridad en el mockup de cabina" },
          { src: cabin3, thumb: cabin3Thumb, name: "Panel de servicio", alt: "Panel de servicio a pasajeros con luces de lectura y ventilación" },
          { src: cabin4, thumb: cabin4Thumb, name: "Chaleco salvavidas", alt: "Chaleco salvavidas bajo el asiento para prácticas de emergencia" }
        ]
      },
      funciones: [
        {
          title: "Vigilancia de seguridad a bordo",
          desc: "Inspección pre-vuelo de todo el equipo de emergencia en cabina (balsas, chalecos, oxígeno, extintores) y monitoreo de puertas y salidas."
        },
        {
          title: "Evacuación y manejo de crisis",
          desc: "Liderar la evacuación de cabina en tierra o agua en un plazo máximo de 90 segundos siguiendo estrictos procedimientos internacionales."
        },
        {
          title: "Primeros auxilios",
          desc: "Atención inmediata para pasajeros ante emergencias físicas repentinas, incluyendo reanimación cardiopulmonar (RCP), asfixias o traumatismos."
        },
        {
          title: "Servicio a bordo",
          desc: "Brindar atención personalizada y de primer nivel internacional a una diversidad multicultural de pasajeros, garantizando la lealtad con la aerolínea."
        }
      ],
      importancia: "Son la primera y última línea de seguridad en la cabina de pasajeros. Su sólida formación y carácter asertivo garantizan el cumplimiento de las normas de aviación civil que hacen posible los vuelos y la confianza colectiva en los cielos de todo el mundo.",
      planEstudios: [
        "Introducción al medio aeronáutico",
        "Aerodinámica",
        "Meteorología",
        "Reglamentación aérea",
        "Factores humanos",
        "Transporte de mercancías peligrosas",
        "Inglés técnico aeronáutico",
        "Requerimientos técnicos",
        "Primeros auxilios",
        "Disposiciones generales y servicio a bordo",
        "Seguridad y procedimientos de emergencia"
      ],
      modalidades: [
        {
          tipo: "Escolarizada",
          duracion: "6 meses",
          horario: "Lunes a viernes, 9:00 a 13:00",
          desc: "Capacitación intensiva diaria. Ideal para una rápida inserción laboral y máximo aprovechamiento práctico en laboratorios."
        },
        {
          tipo: "Sabatina",
          duracion: "10 meses",
          horario: "Sábados, 8:00 a 16:30",
          desc: "Flexible, adaptado para quienes trabajan o cursan otros estudios en Cancún de manera paralela."
        }
      ],
      requisitos: [
        "Acta de nacimiento mexicana",
        "Tener 18 años cumplidos o estar por cumplirlos",
        "Certificado total de Bachillerato (Preparatoria) terminado",
        "Constancia de aptitud psicofísica clase 3 vigente (examen médico aeronáutico de la AFAC)",
        "4 fotografías tamaño pasaporte a color con fondo blanco"
      ],
      perfil: {
        ingreso: "Jóvenes con profunda vocación de servicio, empatía innata, excelentes habilidades de comunicación oral, responsabilidad ética, facilidad para el trabajo en equipos asertivos y resiliencia ante entornos con horarios flexibles y dinámicos.",
        egreso: "Dominarás las técnicas avanzadas de servicio VIP y cabina clásica, sabrás resolver situaciones críticas operacionales con asertividad total (CRM), aplicarás normas internacionales vigentes de seguridad y estarás listo para obtener tu licencia federal AFAC."
      },
      faqs: [
        {
          question: "¿A partir de qué edad puedo iniciar a estudiar para Sobrecargo?",
          answer: "Puedes inscribirte si ya tienes 18 años o estás por cumplirlos. Te orientamos para que tengas la edad requerida al momento de tramitar tu licencia ante la AFAC."
        },
        {
          question: "¿Es indispensable dominar el inglés antes de comenzar?",
          answer: "No es obligatorio el inglés para estudiar e inscribirte a la carrera. Sin embargo, para integrarte a las principales aerolíneas comerciales o de aviación privada internacional, el inglés es sumamente valorado. En ICAAS contamos con un convenio exclusivo de 50% de descuento en Inglés Individual para impulsarte."
        },
        {
          question: "¿Qué es la Constancia de Aptitud Psicofísica y dónde la tramito?",
          answer: "Es el certificado médico oficial exigido nacionalmente por la AFAC para constatar que cumples con la salud física y mental óptima requerida para laborar en vuelo comercial. Para tu facilidad, en ICAAS contamos con convenio directo y un 15% de descuento presencial en SkyMedik para agilizar tu evaluación."
        },
        {
          question: "¿Cuáles son las oportunidades de contratación en Cancún?",
          answer: "El Aeropuerto Internacional de Cancún es la principal ventana internacional de México y centro operativo del Sureste. Esto genera una demanda continua de tripulantes de cabina para aerolíneas comerciales regulares, líneas de chárter vacacional y transporte ejecutivo VIP."
        },
        {
          question: "¿La licencia que obtengo es oficial?",
          answer: "Sí. ICAAS es un centro de formación aeronáutica autorizado por la Agencia Federal de Aviación Civil (AFAC) con el Permiso F-213. Al terminar con éxito el programa, ICAAS realiza por ti el trámite ante la AFAC y te entrega tu Licencia Federal de Sobrecargo de Aviación."
        }
      ]
    },
    oficial: {
      id: "oficial",
      title: "Oficial de Operaciones",
      tagline: "La precisión matemática y estrategia detrás de cada vuelo",
      whatsapp: "https://wa.me/529987510172?text=Hola,%20quisiera%20solicitar%20informaci%C3%B3n%20de%20la%20carrera%20de%20Oficial%20de%20Operaciones.",
      queEs: {
        heading: "¿Qué es un Oficial de Operaciones con Capacidad RTAR?",
        text1: "El Oficial de Operaciones con Capacidad RTAR (internacionalmente conocido como Flight Dispatcher o Despachador de Vuelo) es el profesional en tierra responsable de la planificación y la seguridad de los vuelos a su cargo.",
        text2: "En conjunto obligatorio y coordinado con el Capitán al mando, un Oficial analiza las condiciones meteorológicas desde el punto de partida hasta el punto de llegada, traza las rutas de navegación aérea más seguras y eficientes, calcula el peso y balance preciso de la aeronave para su vuelo, determina el remanente adecuado de combustible y elabora el plan de vuelo para autorizar y liberar de forma segura cada despegue.",
        image: oficialQueEsImg,
        imageWidth: 1086,
        imageHeight: 1448,
        imageSmall: oficialQueEsSmall
      },
      imagesGrid: {
        title: "Entrenador sintético de vuelo",
        subtitle: "Precisión y simulación en tierra",
        description: "Nuestro entrenador sintético de vuelo reproduce condiciones de vuelo, meteorología y fallas de sistemas. Esto permite a los futuros Oficiales de Operaciones planificar, despachar y dar seguimiento en tiempo real a operaciones bajo reglas de vuelo por instrumentos (IFR).",
        images: [
          { src: trainer1, thumb: trainer1Thumb, name: "Panel de instrumentos", alt: "Panel de instrumentos y mandos del entrenador sintético de vuelo" },
          { src: trainer2, thumb: trainer2Thumb, name: "Palancas de potencia", alt: "Palancas de potencia y tren de aterrizaje del entrenador sintético" },
          { src: trainer3, thumb: trainer3Thumb, name: "Radios de navegación", alt: "Radios de navegación y comunicación del entrenador sintético" },
          { src: trainer4, thumb: trainer4Thumb, name: "Pantallas Garmin G1000", alt: "Pantallas Garmin G1000 del entrenador sintético de vuelo" }
        ]
      },
      funciones: [
        {
          title: "Planificación y rutas de navegación",
          desc: "Determinar la ruta más óptima, altitudes adecuadas de crucero y aeropuertos alternos de emergencia idóneos para cada trayecto."
        },
        {
          title: "Cálculos críticos de peso y balance",
          desc: "Calcular con exactitud matemática el centro de gravedad del avión, balanceando el peso combinado de equipajes, combustible y pasajeros."
        },
        {
          title: "Monitoreo del clima y meteorología",
          desc: "Analizar e interpretar de inmediato radares climáticos, reportes del viento y pronósticos especiales (METAR/TAF) para prever riesgos de ruta."
        },
        {
          title: "Autorización y despacho operativo",
          desc: "Firmar junto al comandante el manifiesto de liberación de la aeronave, certificando que el avión cumple con cada norma nacional legal y de seguridad vigente."
        }
      ],
      importancia: "El Oficial de Operaciones es pieza clave de la seguridad operacional de cada aerolínea: cada vuelo comercial sale con la planeación, los cálculos y el despacho que él prepara.",
      planEstudios: [
        "Introducción al centro de capacitación",
        "Síntesis histórica de la aviación",
        "Gramática",
        "Principios de la administración",
        "Medicina de aviación",
        "Legislación aeronáutica nacional e internacional",
        "Factores humanos",
        "Características de las aeronaves y sus sistemas",
        "Aerodinámica",
        "Meteorología 1 y 2",
        "Reglamento de control de tránsito aéreo",
        "Inglés técnico aeronáutico",
        "Comunicaciones aeronáuticas 1 y 2",
        "Servicios de información aeronáutica",
        "Servicio de tránsito aéreo",
        "Navegación aérea",
        "Sistemas de navegación aérea avanzados",
        "Operaciones aeronáuticas 1 y 2",
        "Transporte de mercancías peligrosas por vía aérea",
        "Seguridad"
      ],
      modalidades: [
        {
          tipo: "Escolarizada",
          duracion: "7 meses",
          horario: "Lunes a viernes, 9:00 a 13:00",
          desc: "Inmersión intensiva diaria para dominar rápidamente manuales de peso y balance aeronáuticos e interpretación de sistemas globales de meteorología."
        },
        {
          tipo: "Sabatina",
          duracion: "10 meses",
          horario: "Sábados, 8:00 a 16:30",
          desc: "Diseñada para estudiantes o trabajadores en activo que buscan capacitarse profesionalmente los fines de semana."
        }
      ],
      requisitos: [
        "Acta de nacimiento oficial",
        "Tener 18 años cumplidos o estar por cumplirlos",
        "Certificado total de educación media superior (Preparatoria) acreditado",
        "Constancia de aptitud psicofísica clase 3 vigente (cita gestionada ante la AFAC)",
        "4 fotografías tamaño pasaporte a color con fondo blanco"
      ],
      perfil: {
        ingreso: "Personas con marcado interés analítico, gusto por la interpretación numérica y física matemática básica, excelente capacidad para priorizar datos complejos, toma de decisiones lógica bajo tensión operativa y claridad para radio-comunicación directa.",
        egreso: "Serás el estratega clave para calcular con precisión la logística de combustible, peso y balance de aeronaves, descifrarás cartas de clima aéreas globales y ejercerás profesionalmente en centros de despacho operacionales."
      },
      faqs: [
        {
          question: "¿Un Oficial de Operaciones realiza el mismo trabajo que un controlador aéreo?",
          answer: "No. El controlador aéreo gestiona el tráfico de las aeronaves en el espacio aéreo y pistas desde la torre. En cambio, el Oficial de Operaciones planifica la estrategia global en tierra, calcula peso, balance e insumos, y autoriza el despegue de la flota propia de una aerolínea específica."
        },
        {
          question: "¿Hay buenas alternativas de trabajo en Cancún para despachadores?",
          answer: "Sí. El Aeropuerto Internacional de Cancún es uno de los de mayor tráfico internacional de México. Ahí operan aerolíneas regulares, vuelos chárter y de carga que necesitan despachadores calificados."
        },
        {
          question: "¿ICAAS cuenta con prácticas reales para Oficial de Operaciones?",
          answer: "Sí. Realizas 240 horas de prácticas en una oficina de despacho en el Aeropuerto Internacional de Cancún, donde trabajas en el entorno real de un Oficial de Operaciones con Capacidad RTAR."
        },
        {
          question: "¿Qué licencia oficial obtengo al concluir?",
          answer: "La Licencia Federal de Oficial de Operaciones con Capacidad RTAR. Al terminar con éxito tu programa teórico y tus prácticas, ICAAS realiza por ti el trámite ante la AFAC y te entrega tu licencia."
        },
        {
          question: "¿Cuáles son las ventajas de los convenios de la escuela?",
          answer: "ICAAS te facilita el examen médico obligatorio de la AFAC con un 15% de descuento a través de SkyMedik, además de un descuento de hasta el 50% con Inglés Individual en su curso de inglés conversacional para dominar la fluidez necesaria en el sector."
        }
      ]
    }
  };

  const activeCareer = careersData[careerKey];

  // Clases que se repiten en la página
  const eyebrow = 'block mb-2.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67]';
  const titulo = 'text-[30px] leading-[1.15] font-extrabold tracking-tight text-white';
  const intro = 'text-base md:text-lg leading-[1.55] text-gray-300 mb-6 md:mb-8';
  const introCorta = 'text-base md:text-[17px] leading-[1.55] text-gray-300 mb-6 md:mb-8';
  const tarjeta = 'bg-white/[0.04] border border-white/10 rounded-[20px] md:rounded-3xl';
  const seccion = 'py-16 md:py-24 border-t border-white/[0.06] scroll-mt-20 relative';

  return (
    <div className="pt-28 md:pt-[152px] bg-[#0F1115] min-h-screen text-white relative overflow-hidden">

      {/* Portada */}
      <section id="hero" className="relative pb-14 md:pb-20 max-w-5xl mx-auto px-5 md:px-6 flex flex-col items-center text-center">
        <span className="mb-4 md:mb-[18px] px-3.5 py-1.5 rounded-full border border-primary/35 bg-primary/[0.12] text-[#FF6B67] text-xs font-bold uppercase tracking-[0.12em]">
          Carrera profesional
        </span>
        <h1 className="text-[40px] sm:text-5xl md:text-[64px] leading-[1.05] md:leading-[1.02] font-extrabold tracking-tight uppercase text-white mb-3.5 md:mb-4">
          {activeCareer.title}
        </h1>
        <p className="text-[17px] md:text-xl leading-[1.55] md:leading-normal text-gray-300 max-w-2xl mb-7 md:mb-8">
          {activeCareer.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5 w-full sm:w-auto">
          <a
            href={activeCareer.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center min-h-[52px] md:min-h-14 px-[30px] bg-primary hover:bg-primary/90 text-white rounded-xl text-base font-bold transition-colors"
          >
            Pedir informes por WhatsApp
          </a>
          <a
            href="#requisitos"
            className="flex items-center justify-center min-h-[52px] md:min-h-14 px-[30px] bg-white/[0.08] hover:bg-white/[0.14] border border-white/25 text-white rounded-xl text-base font-bold transition-colors"
          >
            Ver requisitos
          </a>
        </div>
      </section>

      {/* ¿Qué es? */}
      <section id="que-es" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-5xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-stretch">
          <div className="lg:col-span-7">
            <span className={eyebrow}>La profesión</span>
            <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] mb-3 md:mb-3.5`}>{activeCareer.queEs.heading}</h2>
            <div className="space-y-3.5 text-base leading-[1.55] text-gray-300 mb-5 lg:mb-[22px]">
              <p>{activeCareer.queEs.text1}</p>
              <p>{activeCareer.queEs.text2}</p>
            </div>
            <p className="bg-primary/10 rounded-2xl p-[18px] md:px-5 text-[15px] leading-[1.55] text-gray-100">
              {activeCareer.importancia}
            </p>
          </div>
          <div className="lg:col-span-5 lg:h-full">
            <img
              src={activeCareer.queEs.imageSmall}
              srcSet={`${activeCareer.queEs.imageSmall} 960w, ${activeCareer.queEs.image} ${activeCareer.queEs.imageWidth}w`}
              sizes="(min-width: 1024px) 420px, 100vw"
              width={activeCareer.queEs.imageWidth}
              height={activeCareer.queEs.imageHeight}
              alt={activeCareer.queEs.heading.replace(/[¿?]/g, '')}
              className="w-full h-auto aspect-4/3 lg:aspect-auto lg:h-full object-cover object-[center_30%] rounded-3xl"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      </section>

      {/* Funciones y plan de estudios */}
      <section id="funciones-y-plan" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-5xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-14 items-start">
          <div>
            <span className={eyebrow}>Funciones</span>
            <h2 className={`${titulo} md:text-4xl md:leading-[1.1] mb-3 md:mb-3.5`}>Funciones clave de la profesión</h2>
            <p className={introCorta}>Las competencias que dominarás durante tu formación en ICAAS.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-3.5">
              {activeCareer.funciones.map((func) => (
                <div key={func.title} className="bg-white/[0.04] border border-white/10 rounded-[20px] p-5">
                  <h3 className="text-[17px] font-bold tracking-normal text-white mb-1.5">{func.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-gray-300">{func.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="plan-estudios" className="scroll-mt-24">
            <span className={eyebrow}>Plan de estudios</span>
            <h2 className={`${titulo} md:text-4xl md:leading-[1.1] mb-3 md:mb-3.5`}>Plan de estudios</h2>
            <p className={introCorta}>Plan de ICAAS, centro de capacitación autorizado por la AFAC (Permiso F-213).</p>
            <ol className="border-t border-white/10">
              {activeCareer.planEstudios.map((materia, idx) => (
                <li key={materia} className="flex gap-3.5 py-3 md:py-[13px] border-b border-white/10 text-[15px] md:text-base font-medium text-white">
                  <span className="w-6 shrink-0 text-[13px] font-bold text-[#FF6B67] pt-0.5">{String(idx + 1).padStart(2, '0')}</span>
                  {materia}
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </section>

      {/* Duración y modalidades */}
      <section id="duracion-y-modalidades" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="md:text-center">
            <span className={eyebrow}>Duración y modalidades</span>
            <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] mb-3 md:mb-3.5`}>Elige tu horario</h2>
            <p className={intro}>Dos modalidades para adaptarse a tus actividades.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
            {activeCareer.modalidades.map((mod) => (
              <div key={mod.tipo} className={`${tarjeta} p-[22px] md:p-7`}>
                <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67]">{mod.tipo}</p>
                <p className="text-[28px] md:text-4xl font-extrabold tracking-tight text-white mt-1 mb-0.5">{mod.duracion}</p>
                <p className="text-[15px] md:text-base font-semibold text-white mb-2.5 md:mb-3">{mod.horario}</p>
                <p className="text-[15px] md:text-base leading-[1.55] text-gray-300">{mod.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Perfil y requisitos */}
      <section id="perfil-y-requisitos" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-5xl mx-auto px-5 md:px-6">
          <span className={eyebrow}>Admisión</span>
          <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] mb-3 md:mb-3.5`}>Perfil y requisitos</h2>
          <p className={intro}>Quién puede ingresar, qué sabrás hacer al terminar y qué documentos necesitas.</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col gap-3 lg:gap-5">
              <div className={`${tarjeta} p-[22px] md:p-7 flex-1`}>
                <h3 className="text-[19px] md:text-[21px] font-bold tracking-normal text-white mb-2 md:mb-2.5">Perfil de ingreso</h3>
                <p className="text-[15px] md:text-base leading-[1.55] text-gray-300">{activeCareer.perfil.ingreso}</p>
              </div>
              <div className={`${tarjeta} p-[22px] md:p-7 flex-1`}>
                <h3 className="text-[19px] md:text-[21px] font-bold tracking-normal text-white mb-2 md:mb-2.5">Perfil de egreso</h3>
                <p className="text-[15px] md:text-base leading-[1.55] text-gray-300">{activeCareer.perfil.egreso}</p>
              </div>
            </div>

            <div id="requisitos" className="lg:col-span-5 bg-[#161A25] border border-white/15 rounded-[20px] md:rounded-3xl p-[22px] md:p-7 scroll-mt-24">
              <h3 className="text-[19px] md:text-[21px] font-bold tracking-normal text-white mb-1.5">Requisitos de inscripción</h3>
              <p className="text-[15px] md:text-base text-gray-300 mb-3.5 md:mb-[18px]">Para inscribirte necesitas entregar:</p>
              <ul className="flex flex-col gap-3 md:gap-3.5">
                {activeCareer.requisitos.map((req) => (
                  <li key={req} className="flex gap-3 text-[15px] md:text-base font-semibold leading-[1.45] text-white">
                    <span className="size-[22px] shrink-0 rounded-full bg-primary flex items-center justify-center">
                      <Check size={12} strokeWidth={4} />
                    </span>
                    {req}
                  </li>
                ))}
              </ul>
              <p className="mt-[18px] md:mt-5 px-4 py-3.5 rounded-[14px] bg-primary/[0.12] text-sm md:text-[15px] leading-normal text-gray-100">
                <strong className="text-[#FF6B67]">Beneficio ICAAS:</strong> 15% de descuento en tu examen médico con SkyMedik.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Instalaciones */}
      <section id="infraestructura" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-5xl mx-auto px-5 md:px-6">
          <span className={eyebrow}>Instalaciones</span>
          <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] mb-3 md:mb-3.5`}>{activeCareer.imagesGrid.title}</h2>
          <p className={`${intro} max-w-[720px]`}>{activeCareer.imagesGrid.description}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-4 md:gap-5">
            {activeCareer.imagesGrid.images.map((img, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Ampliar foto: ${img.alt}`}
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
                <span className="block mt-1.5 md:mt-2.5 text-[13px] md:text-[15px] font-semibold text-gray-300 leading-snug">{img.name}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Llamado a inscribirse */}
      <section id="cta-whatsapp" className="py-16 md:py-24 bg-[#161A25] text-center relative">
        <motion.div {...cinematicFadeIn} className="max-w-[680px] mx-auto px-5 md:px-6">
          <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] mb-3 md:mb-3.5`}>Inicia tu inscripción</h2>
          <p className={intro}>
            Pide informes o agenda una visita a nuestras instalaciones en Cancún. Un asesor de ICAAS resuelve tus dudas por WhatsApp.
          </p>
          <a
            href={activeCareer.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 min-h-[52px] md:min-h-14 px-8 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-xl text-base font-bold transition-colors"
          >
            <MessageSquare size={20} fill="currentColor" />
            Quiero más información
          </a>
        </motion.div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="faq" className={seccion}>
        <motion.div {...cinematicFadeIn} className="max-w-3xl mx-auto px-5 md:px-6">
          <h2 className={`${titulo} md:text-[44px] md:leading-[1.08] text-center mb-6 md:mb-8`}>Preguntas frecuentes</h2>
          <div className="flex flex-col gap-2.5 md:gap-3">
            {activeCareer.faqs.map((faq, index) => (
              <CareerFAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQIndex === index}
                onToggle={() => { setOpenFAQIndex(openFAQIndex === index ? null : index); }}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Mapa */}
      <section className="pb-16 md:pb-24 relative">
        <div className="max-w-5xl mx-auto px-5 md:px-6">
          <div className="h-[260px] md:h-[350px] w-full relative overflow-hidden bg-[#12151d]/40 rounded-t-3xl md:rounded-[28px] md:shadow-xl">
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
              <span className="text-2xl font-black">✕</span>
            </button>
            <button
              className="absolute left-6 p-4 text-white hover:text-primary z-50"
              aria-label="Foto anterior"
              onClick={(e) => { 
                e.stopPropagation(); 
                setLightboxIndex((lightboxIndex - 1 + activeCareer.imagesGrid.images.length) % activeCareer.imagesGrid.images.length); 
              }}
            >
              <ChevronRight className="rotate-180 size-12" />
            </button>
            <button
              className="absolute right-6 p-4 text-white hover:text-primary z-50"
              aria-label="Foto siguiente"
              onClick={(e) => { 
                e.stopPropagation(); 
                setLightboxIndex((lightboxIndex + 1) % activeCareer.imagesGrid.images.length); 
              }}
            >
              <ChevronRight className="size-12" />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={activeCareer.imagesGrid.images[lightboxIndex].src}
              alt={activeCareer.imagesGrid.images[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
              decoding="async"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Single-purpose FAQ visual item
interface CareerFAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const CareerFAQItem: React.FC<CareerFAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className={`transition-colors duration-300 rounded-2xl p-[18px] md:px-[22px] md:py-5 ${isOpen ? 'bg-[#161A25] text-white border border-white/15' : 'bg-white/[0.04] border border-white/10 hover:border-primary/40'}`}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-start text-left gap-3 group"
      >
        <span className={`text-base md:text-[17px] font-semibold leading-[1.35] transition-colors ${isOpen ? 'text-white' : 'text-white group-hover:text-[#FF6B67]'}`}>
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className={`flex-shrink-0 size-6 rounded-full border flex items-center justify-center transition-colors mt-0.5 ${
            isOpen ? 'bg-primary border-primary text-white' : 'border-white/20 text-gray-300 group-hover:border-primary group-hover:text-[#FF6B67]'
          }`}
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-2.5 text-[15px] md:text-base leading-[1.55] whitespace-pre-line text-gray-300">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
