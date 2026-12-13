import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import cursosSeo from '../data/cursos-seo.json';
import { motion, AnimatePresence } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import {
  Plane, Users, Sparkles, Zap, Clock, ArrowRight, CheckCircle2, X, Phone, MessageCircle,
  HelpCircle, GraduationCap, Award, CheckCircle, Activity, BookOpen, ShieldAlert,
  BadgeInfo, Layers, ClipboardList, MapPin, ChevronDown, Check
} from 'lucide-react';
import { LazyMap } from '../components/LazyMap';

// Import image assets
import ejecutivoImg from '../assets/images/sobrecargo-ejecutivo-aviacion-privada.webp';
import simuladorVRImg from '../assets/images/simulador-de-realidad-virtual-vuelo-icaas.webp';
import horaSimuladorImg from '../assets/images/entrenador-sintetico-de-vuelo-icaas-cancun.webp';

// Versiones reducidas para las tarjetas (las completas se usan en la ficha)
import ejecutivoThumb from '../assets/images/small/sobrecargo-ejecutivo-aviacion-privada-800.webp';
import simuladorVRThumb from '../assets/images/small/simulador-de-realidad-virtual-vuelo-icaas-800.webp';
import horaSimuladorThumb from '../assets/images/small/entrenador-sintetico-de-vuelo-icaas-cancun-800.webp';

interface CourseType {
  id: string;
  title: string;
  tagline: string;
  category: 'especializacion' | 'periodicos' | 'aficionados';
  categoryLabel: string;
  fichaCode: string; // Aviation technical document code
  format: string; // e.g. Presencial / Práctico en Simulador
  targetAudience: string; // e.g. Dirigido a...
  requirements: string[]; // Prerrequisitos de admisión
  description: string;
  overviewDescription: string; // Detail overview paragraph
  puntosImportantes: string[];
  planEstudios: string[]; // Temario por módulos
  entrenamiento?: string;
  duracion: string;
  paquetes?: { label: string; price: string }[];
  nota?: string;
  image: string;
  thumb: string;
  whatsapp: string;
  proximamente?: boolean;
}

export default function Cursos({ id }: { id: string }) {
  const [selectedCourse, setSelectedCourse] = useState<CourseType | null>(null);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, []);

  const coursesList: CourseType[] = [
    // --- SPECIALIZATION COURSES FIRST ---
    {
      id: "ejecutivo",
      title: "Sobrecargo Ejecutivo VIP",
      tagline: "Aviación Corporativa de Lujo",
      category: 'especializacion',
      categoryLabel: "Curso de Especialización Profesional",
      fichaCode: "ICAAS-SPEC-VIP",
      format: "Presencial (Teorías intensivas y simulacros de asistencia en cabina VIP)",
      targetAudience: "Sobrecargos certificados, estudiantes de aviación, profesionales de hotelería/hospitalidad de lujo o servicio al cliente Premium que deseen ingresar al selecto sector de la aviación privada nacional e internacional.",
      requirements: [
        "Estudios concluidos de nivel preparatoria o bachillerato",
        "Licencia de Sobrecargo de Aviación recomendada para ejercicio profesional inmediato (no obligatoria para tomar el entrenamiento educativo)",
        "Excelente presentación, actitud de servicio impecable y discreción"
      ],
      description: "Especialización para sobrecargos que desean ingresar al mundo de la aviación privada de lujo. Aprende los protocolos más exigentes de servicio VIP y atención a pasajeros de alto perfil.",
      overviewDescription: "Este exclusivo taller te brinda una preparación robusta en el mundo de los vuelos de negocios y la aviación corporativa de lujo. Brindarás un servicio personalizado de clase mundial, gestionando desde la logística de catering gourmet internacional, selección y servicio de maridaje fino, hasta los estándares de etiqueta y discreción corporativa requeridos por los clientes VIP.",
      puntosImportantes: [
        "Comprensión de las diferencias clave entre aviación de línea comercial y ejecutiva.",
        "Protocolo, etiqueta y refinamiento de primer nivel nacional e internacional.",
        "Logística avanzada de catering gourmet: compras, conservación de cadena de frío y presentación.",
        "Fundamentos de enología y técnicas refinadas del servicio del vino y licores premium.",
        "Servicio al cliente ultra-personalizado y discretas tácticas de comunicación efectiva.",
        "Simulación interactiva y montaje de mesas de protocolo en aeronaves corporativas."
      ],
      planEstudios: [
        "Módulo 1: Introducción a la Industria de la Aviación Corporativa y Ejecutiva",
        "Módulo 2: Especificaciones técnicas de aviones Ejecutivos modernos",
        "Módulo 3: Etiqueta Profesional, Vocabulario Técnico, Vestuario e Higiene VIP",
        "Módulo 4: El Ciclo de Catering: Abastecimiento, Menaje, Calentamiento y Vajillas",
        "Módulo 5: Servicio del Vino y Destilados finos (Conceptos de Maridaje y Sommelier)",
        "Módulo 6: Seguridad técnica a bordo, privacidad y discreción en cabinas de negocios"
      ],
      nota: "Para tomar este curso no es requisito indispensable contar con la licencia vigente de Sobrecargo de Aviación (es posible cursarlo por conocimiento general, enriquecimiento extracurricular o gusto personal); sin embargo, ten en cuenta que para desempeñarte profesionalmente como Sobrecargo VIP formal a bordo en territorio nacional, el marco normativo de la AFAC sí exige poseer la licencia de Sobrecargo activa.",
      entrenamiento: "Prácticas reales de montaje de cabina VIP y simulación de servicio de primera clase en taller adaptado.",
      duracion: "8 horas presenciales intensivas",
      paquetes: [],
      image: ejecutivoImg,
      thumb: ejecutivoThumb,
      whatsapp: "https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20el%20curso%20de%20Sobrecargo%20Ejecutivo."
    },

    {
      id: "hora-de-simulador",
      title: "Entrenador sintético de vuelo",
      tagline: "Entrenador sintético de vuelo",
      category: 'aficionados',
      categoryLabel: "Simulación & Práctica para Aficionados",
      fichaCode: "ICAAS-SIM-STD",
      format: "Sesión práctica en entrenador sintético de vuelo con Capitán Asesor",
      targetAudience: "Pilotos activos que deseen practicar vuelo por instrumentos, aspirantes a exámenes de ingreso de aerolínea, alumnos pilotos en busca de horas práctica o aficionados a la aviación que quieran experimentar el vuelo.",
      requirements: [
        "Programación agendada con anticipación vía coordinación de ICAAS"
      ],
      description: "Despega en nuestro entrenador sintético de vuelo. Practica con escenarios meteorológicos reales, fallas controladas y planes de vuelo simulados, guiado por pilotos asesores de ICAAS.",
      overviewDescription: "Practica y perfecciona los procedimientos de vuelo por instrumentos mediante sesiones guiadas por instructores especializados. Utiliza un equipo que recrea escenarios operacionales y situaciones reales de vuelo, permitiéndote fortalecer tus habilidades en un entorno seguro y controlado. Ya sea para mantener tu nivel de competencia o disfrutar de la aviación como aficionado, esta experiencia está diseñada para ti.",
      puntosImportantes: [
        "Configuración activa de clima extremo: tormentas, vientos cruzados, niebla cerrada.",
        "Familiarización instrumental, radionavegación y gestión de cartas Jeppesen.",
        "Práctica guiada en situaciones de fallo y contingencias extremas.",
        "Capitanes asesores para guiarte en cada briefing y enriquecer tu aprendizaje."
      ],
      planEstudios: [
        "Fase 1: Pre-flight briefing (Determinación de ruta, aeropuertos alternos y meteoros)",
        "Fase 2: Práctica en cabina simulada: Maniobras, flujos y aproximaciones instrumentales",
        "Fase 3: Gestión de emergencias en ruta: fallos eléctricos, pérdida de motor",
        "Fase 4: Recapitulación detallada (Post-flight debriefing) con diagnóstico técnico"
      ],
      duracion: "Por hora o bloque de adiestramiento",
      paquetes: [
        { label: "1 hora", price: "$1,200 MXN / hr" },
        { label: "Bloque de 5 horas ($5,000 MXN en total)", price: "$1,000 MXN / hr" },
        { label: "A partir de la 6.ª hora", price: "$900 MXN / hr" }
      ],
      image: horaSimuladorImg,
      thumb: horaSimuladorThumb,
      whatsapp: "https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20los%20paquetes%20de%20horas%20de%20simulador."
    },
    {
      id: "simulador-vr",
      title: "Simulador VR Inmersivo",
      tagline: "Vive la experiencia de volar",
      category: 'aficionados',
      categoryLabel: "Experiencia de vuelo para el público en general",
      fichaCode: "ICAAS-SIM-VR",
      format: "Sesión de 1 hora con visores de realidad virtual Quest Pro y acompañamiento de un guía de ICAAS",
      targetAudience: "Cualquier persona que quiera saber qué se siente volar un avión: curiosos de la aviación, quienes buscan un regalo diferente o quienes piensan estudiar una carrera aeronáutica. No necesitas experiencia previa.",
      requirements: [
        "No se requiere experiencia previa de vuelo",
        "Reserva tu sesión con anticipación por WhatsApp"
      ],
      description: "Ponte los visores y toma los mandos: despega, vuela sobre el paisaje y aterriza un avión en una cabina 3D de 360 grados, acompañado por un guía de ICAAS en Cancún.",
      overviewDescription: "Con nuestro simulador de realidad virtual te sientas en una cabina tridimensional a escala real y vuelas tú mismo el avión. Un guía de ICAAS te explica los controles, te acompaña en el despegue, el vuelo y el aterrizaje, y te ayuda a disfrutar la experiencia aunque nunca hayas estado en una cabina. Es una forma emocionante de vivir la aviación por una hora, ideal como experiencia, regalo o primer acercamiento a una carrera aeronáutica.",
      puntosImportantes: [
        "Cabina en 3D de 360 grados: mira a tu alrededor como si estuvieras dentro del avión.",
        "Tú tomas los mandos: despegue, vuelo y aterrizaje guiados paso a paso.",
        "Un guía de ICAAS te acompaña durante toda la sesión.",
        "Ideal como experiencia, regalo o primer acercamiento a la aviación."
      ],
      planEstudios: [
        "Fase 1: Reconocimiento de cabina, flujos operativos en espacio tridimensional",
        "Fase 2: Aproximaciones y maniobras en tránsito visual VFR de alta inmersión",
        "Fase 3: Patrones de tráfico y aproximación a pistas instrumentales con horizonte virtual",
        "Fase 4: Diagnóstico y evaluación técnica de orientación espacial aérea"
      ],
      duracion: "Sesiones de 1 hora",
      paquetes: [
        { label: "1 hora", price: "$1,400 MXN / hr" },
        { label: "Bloque de 5 horas ($6,000 MXN en total)", price: "$1,200 MXN / hr" },
        { label: "A partir de la 6.ª hora", price: "$1,000 MXN / hr" }
      ],
      image: simuladorVRImg,
      thumb: simuladorVRThumb,
      whatsapp: "https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20el%20Simulador%20VR."
    }
  ];

  // --- Cada curso tiene su propia URL: /cursos/<slug> abre su ficha ---
  const { courseSlug } = useParams();
  const navigate = useNavigate();
  const seoMap = cursosSeo as Record<string, { slug: string; title: string; description: string }>;
  const slugOf = (course: CourseType) => seoMap[course.id]?.slug || course.id;

  useEffect(() => {
    if (!courseSlug) {
      setSelectedCourse(null);
      return;
    }
    const found = coursesList.find((c) => slugOf(c) === courseSlug) || null;
    setSelectedCourse(found);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseSlug]);

  const openCourse = (course: CourseType) =>
    navigate(`/cursos/${slugOf(course)}`, { preventScrollReset: true });
  const closeCourse = () => navigate('/cursos', { preventScrollReset: true });

  const courseSeo = selectedCourse ? seoMap[selectedCourse.id] : undefined;

  useSEO(
    selectedCourse
      ? {
          title: courseSeo?.title || `${selectedCourse.title} | ICAAS Cancún`,
          description: courseSeo?.description || selectedCourse.description,
          path: `/cursos/${slugOf(selectedCourse)}`,
          structuredData: {
            "@context": "https://schema.org",
            "@type": "Course",
            "name": selectedCourse.title,
            "description": selectedCourse.overviewDescription,
            "url": `https://vuela-icaas.com/cursos/${slugOf(selectedCourse)}`,
            "inLanguage": "es-MX",
            "provider": { "@type": "EducationalOrganization", "name": "ICAAS Aviación", "sameAs": "https://vuela-icaas.com" }
          }
        }
      : {
          title: "Cursos de Aviación y Simulador de Vuelo en Cancún | ICAAS",
          description: "Cursos de aviación en Cancún: Sobrecargo Ejecutivo VIP, horas de entrenador sintético de vuelo y simulador de realidad virtual. Pide informes por WhatsApp.",
          path: "/cursos",
          structuredData: {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Cursos de aviación | ICAAS Cancún",
            "url": "https://vuela-icaas.com/cursos",
            "numberOfItems": coursesList.length,
            "itemListElement": coursesList.map((c, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "name": c.title,
              "url": `https://vuela-icaas.com/cursos/${slugOf(c)}`
            }))
          }
        }
  );

  // Agrupa los cursos por sección (una sección sin cursos no se muestra)
  const eyebrow = 'block mb-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67]';
  const secciones = [
    {
      key: 'especializacion',
      titulo: 'Especialización profesional',
      texto: 'Programas para crecer en la aviación comercial y en la aviación ejecutiva.',
      cursos: coursesList.filter((c) => c.category === 'especializacion'),
    },
    {
      key: 'periodicos',
      titulo: 'Cursos periódicos para personal de vuelo',
      texto: 'Cursos periódicos de adiestramiento para tripulaciones y personal de operaciones, alineados a la normativa vigente.',
      cursos: coursesList.filter((c) => c.category === 'periodicos'),
    },
    {
      key: 'aficionados',
      titulo: 'Para aficionados a la aviación',
      texto: 'Vive la experiencia de volar en nuestro entrenador sintético de vuelo o en el simulador de realidad virtual. Para aficionados, curiosos y pilotos que quieren practicar.',
      cursos: coursesList.filter((c) => c.category === 'aficionados'),
    },
  ].filter((s) => s.cursos.length > 0);

  return (
    <div id={id} className="pt-28 md:pt-[152px] bg-[#0F1115] min-h-screen text-white relative overflow-hidden">

      {/* Encabezado */}
      <header className="max-w-3xl mx-auto px-5 md:px-6 pb-12 md:pb-16 flex flex-col items-center text-center">
        <span className="mb-4 px-3.5 py-1.5 rounded-full border border-primary/35 bg-primary/[0.12] text-[#FF6B67] text-xs font-bold uppercase tracking-[0.12em]">
          Cursos y adiestramiento
        </span>
        <h1 className="text-[38px] sm:text-5xl md:text-6xl leading-[1.05] font-extrabold tracking-tight uppercase text-white mb-3.5">
          Cursos y <span className="text-primary">especialización</span>
        </h1>
        <p className="text-[17px] md:text-[19px] leading-[1.55] text-gray-300">
          Prepárate para los filtros de reclutamiento de aerolínea o especialízate en aviación ejecutiva. En Cancún contamos con entrenador sintético de vuelo y simulador de realidad virtual.
        </p>
      </header>

      {/* Secciones de cursos */}
      {secciones.map((s) => (
        <section key={s.key} className="py-12 md:py-[72px] border-t border-white/[0.06] relative">
          <div className="max-w-5xl mx-auto px-5 md:px-6">
            <h2 className="text-[26px] md:text-4xl leading-[1.15] font-extrabold tracking-tight text-white mb-1.5">{s.titulo}</h2>
            <p className="text-base leading-[1.55] text-gray-300 max-w-[720px] mb-6">{s.texto}</p>
            <div
              className={`grid gap-4 md:gap-5 ${
                s.cursos.length >= 3
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : s.cursos.length === 2
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1'
              }`}
            >
              {s.cursos.map((course) => (
                <TarjetaCurso
                  key={course.id}
                  course={course}
                  ancha={s.cursos.length === 1}
                  onOpen={() => openCourse(course)}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Preguntas frecuentes */}
      <section className="py-16 md:py-24 border-t border-white/[0.06] relative">
        <div className="max-w-3xl mx-auto px-5 md:px-6">
          <h2 className="text-[30px] md:text-[44px] leading-[1.1] font-extrabold tracking-tight text-white text-center mb-6 md:mb-8">
            Preguntas frecuentes
          </h2>
          <div className="flex flex-col gap-2.5 md:gap-3">
            {[
              {
                question: "¿A quiénes están dirigidos los cursos de especialización de ICAAS?",
                answer: "Están dirigidos tanto a profesionales en activo (sobrecargos, pilotos, oficiales de operaciones) que buscan ascender o actualizarse, como a personas apasionadas sin experiencia previa que deseen iniciar su formación en aviación."
              },
              {
                question: "¿Qué validez oficial tienen estos cursos?",
                answer: "Al concluir el curso recibes una constancia de adiestramiento emitida por ICAAS, centro de capacitación aeronáutica con Permiso AFAC F-213."
              },
              {
                question: "¿Ofrecen capacitación práctica con simuladores?",
                answer: "Sí. En nuestras instalaciones de Cancún contamos con entrenador sintético de vuelo y simulador de realidad virtual para las prácticas."
              },
              {
                question: "¿Cómo puedo inscribirme en un curso de aficionados o especialización?",
                answer: "El proceso es muy sencillo e inmediato. Haz clic en «Ver ficha» del curso que te interese, consulta los requisitos de ingreso y presiona el botón de WhatsApp para chatear directamente con un asesor de admisiones de ICAAS, quien resolverá tus dudas e iniciará tu registro."
              }
            ].map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-colors ${isOpen ? 'bg-[#161A25] border border-white/15' : 'bg-white/[0.04] border border-white/10 hover:border-primary/40'}`}
                >
                  <button
                    onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-[18px] md:px-[22px] py-[18px] md:py-5 text-left flex justify-between items-start gap-3"
                  >
                    <span className="text-base md:text-[17px] font-semibold leading-[1.35] text-white">{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`shrink-0 size-6 rounded-full border flex items-center justify-center mt-0.5 ${isOpen ? 'bg-primary border-primary text-white' : 'border-white/20 text-gray-300'}`}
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
                        <p className="px-[18px] md:px-[22px] pb-[18px] md:pb-5 -mt-1 text-[15px] md:text-base leading-[1.55] text-gray-300">
                          {faq.answer}
                        </p>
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

      {/* Ficha del curso */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 md:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              onClick={closeCourse}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-[#141720] border border-white/[0.12] rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col"
            >
              <button
                onClick={closeCourse}
                className="absolute top-3 right-3 md:top-4 md:right-4 z-30 size-11 flex items-center justify-center bg-black/60 hover:bg-black/90 text-white rounded-full transition-colors"
                aria-label="Cerrar ficha"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto flex-grow custom-scrollbar">
                <div className="relative h-[220px] md:h-[280px] bg-neutral-900">
                  <img
                    src={selectedCourse.thumb}
                    srcSet={`${selectedCourse.thumb} 800w, ${selectedCourse.image} 1920w`}
                    sizes="(min-width: 768px) 768px, 100vw"
                    alt={selectedCourse.title}
                    className="w-full h-full object-cover"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-[#141720]/20 to-[#141720]" />
                  <div className="absolute inset-x-5 md:inset-x-8 bottom-4 md:bottom-6">
                    {selectedCourse.proximamente && (
                      <span className="inline-block mb-2 bg-amber-400 text-[#1F1300] text-xs font-bold px-2.5 py-1 rounded-full">Próximamente</span>
                    )}
                    <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF6B67] mb-1">Ficha del curso</p>
                    <h2 className="text-[30px] md:text-[40px] leading-[1.1] font-extrabold tracking-tight text-white">
                      {selectedCourse.title}
                    </h2>
                  </div>
                </div>

                <div className="p-5 md:p-8 flex flex-col gap-7 md:gap-8 text-left">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 px-4 py-3.5 rounded-[14px] bg-white/[0.04] border border-white/10">
                    <span className="text-sm text-gray-400">Duración</span>
                    <span className="text-base font-semibold text-white">{selectedCourse.duracion}</span>
                  </div>

                  {selectedCourse.paquetes && selectedCourse.paquetes.length > 0 && (
                    <div>
                      <span className={eyebrow}>Precios</span>
                      <div className="flex flex-col gap-2">
                        {selectedCourse.paquetes.map((p) => (
                          <div key={p.label} className="px-4 py-3.5 rounded-[14px] bg-white/[0.04] border border-white/10">
                            <p className="text-sm leading-snug text-gray-300">{p.label}</p>
                            <p className="mt-0.5 text-[22px] font-extrabold text-white">
                              {p.price.replace(' / hr', '')}
                              <span className="text-sm font-medium text-gray-400"> por hora</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <span className={eyebrow}>Descripción</span>
                    <p className="text-base leading-[1.55] text-gray-300">{selectedCourse.overviewDescription}</p>
                  </div>

                  <div>
                    <span className={eyebrow}>Dirigido a</span>
                    <p className="text-base leading-[1.55] text-gray-300">{selectedCourse.targetAudience}</p>
                  </div>

                  <div>
                    <span className={eyebrow}>Requisitos</span>
                    <ul className="flex flex-col gap-3">
                      {selectedCourse.requirements.map((req) => (
                        <li key={req} className="flex gap-3 text-[15px] font-semibold leading-[1.45] text-white">
                          <span className="size-[22px] shrink-0 rounded-full bg-primary flex items-center justify-center">
                            <Check size={12} strokeWidth={4} />
                          </span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCourse.planEstudios.length > 0 && selectedCourse.category !== 'aficionados' && (
                    <div>
                      <span className={eyebrow}>Plan de estudios</span>
                      <ol className="border-t border-white/10">
                        {selectedCourse.planEstudios.map((tema, idx) => (
                          <li key={tema} className="flex gap-3.5 py-3 border-b border-white/10 text-[15px] md:text-base font-medium text-white">
                            <span className="w-6 shrink-0 text-[13px] font-bold text-[#FF6B67] pt-0.5">{String(idx + 1).padStart(2, '0')}</span>
                            {tema}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {selectedCourse.puntosImportantes.length > 0 && selectedCourse.category !== 'aficionados' && (
                    <div>
                      <span className={eyebrow}>Lo que aprenderás</span>
                      <ul className="flex flex-col gap-3">
                        {selectedCourse.puntosImportantes.map((point) => (
                          <li key={point} className="flex gap-3 text-[15px] md:text-base leading-[1.5] text-gray-200">
                            <span className="size-[22px] shrink-0 rounded-full bg-white/10 flex items-center justify-center text-[#FF6B67]">
                              <Check size={12} strokeWidth={4} />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedCourse.entrenamiento && (
                    <div>
                      <span className={eyebrow}>Resumen del curso</span>
                      <p className="text-base leading-[1.55] text-gray-300">{selectedCourse.entrenamiento}</p>
                    </div>
                  )}

                  {selectedCourse.nota && (
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 md:p-5">
                      <span className={eyebrow}>Aclaración</span>
                      <p className="text-[15px] leading-[1.55] text-gray-300">{selectedCourse.nota}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 md:px-8 pt-4 pb-5 border-t border-white/10 bg-[#10121a] shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
                <p className="text-sm text-gray-300 text-center sm:text-left">Un asesor de ICAAS te responde por WhatsApp</p>
                <a
                  href={selectedCourse.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 min-h-[52px] px-7 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-xl text-base font-bold transition-colors"
                >
                  <MessageCircle size={20} fill="currentColor" />
                  {selectedCourse.proximamente ? 'Informes y pre-registro' : 'Solicitar información'}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tarjeta de un curso en la lista. «ancha»: única tarjeta de su sección (foto a la izquierda en computadora)
function TarjetaCurso({ course, ancha, onOpen }: { course: CourseType; ancha: boolean; onOpen: () => void }) {
  return (
    <div className={`group flex flex-col ${ancha ? 'md:flex-row' : ''} overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] hover:border-white/25 transition-colors`}>
      <div className={`relative aspect-[16/10] overflow-hidden bg-neutral-900 ${ancha ? 'md:aspect-auto md:basis-1/2 md:shrink-0 md:min-h-[300px]' : ''}`}>
        <img
          src={course.thumb}
          alt={course.title}
          width={800}
          height={600}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        {course.proximamente && (
          <span className="absolute top-3 left-3 bg-amber-400 text-[#1F1300] text-xs font-bold px-2.5 py-1 rounded-full">Próximamente</span>
        )}
      </div>
      <div className={`flex flex-col flex-1 p-5 ${ancha ? 'md:p-8' : 'md:p-[22px]'}`}>
        <p className="text-[13px] font-semibold text-[#FF6B67] mb-1">{course.tagline}</p>
        <h3 className="text-[21px] font-extrabold tracking-tight leading-tight text-white mb-2">{course.title}</h3>
        <p className="text-[15px] leading-[1.55] text-gray-300 line-clamp-3 mb-[18px] flex-1">{course.description}</p>
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
          <div>
            <p className="text-[13px] text-gray-400">Duración</p>
            <p className="text-[15px] font-semibold text-white">{course.duracion}</p>
          </div>
          <button
            onClick={onOpen}
            className="shrink-0 inline-flex items-center gap-1.5 min-h-11 px-[18px] bg-primary hover:bg-primary/90 text-white rounded-xl text-[15px] font-bold transition-colors"
          >
            Ver ficha <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
