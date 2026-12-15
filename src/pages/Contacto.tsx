import React, { useState, useEffect } from 'react';
import { horarioPresencial } from '../data/aviso-temporal';
import { useSEO } from '../hooks/useSEO';
import { Mail, Phone, Send, CheckCircle2, MapPin, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OPCIONES_FORMULARIO } from '../data/opciones-formulario';
import MapaSede from '../components/MapaSede';
import { trackEvent } from '../lib/analytics';

export default function Contacto({ id }: { id: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useSEO({
    title: "Contacto e Inscripciones | Escuela de Aviación ICAAS Cancún",
    description: "Ponte en contacto con ICAAS Aviación. Inicia tu proceso de inscripción para Sobrecargo u Oficial de Operaciones en Cancún. Llámanos o envíanos un mensaje.",
    path: "/contacto",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Página de Contacto y Admisiones | ICAAS Aviación",
      "description": "Formularios de contacto, ubicación, teléfonos y proceso de registro para la escuela de aviación ICAAS Cancún.",
      "url": "https://vuela-icaas.com/contacto",
      "mainEntity": {
        "@type": "EducationalOrganization",
        "name": "ICAAS Aviación",
        "telephone": "+52-998-751-0172",
        "email": "hola@vuela-caas.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Av. Sayil, Supermanzana 6, Manzana 5, Lote 2, Locales 205 y 206, Pabellón Bonampak",
          "addressLocality": "Cancún",
          "addressRegion": "Quintana Roo",
          "postalCode": "77500",
          "addressCountry": "MX"
        }
      }
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, []);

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
        console.warn("VITE_GOOGLE_SHEETS_URL no está configurada.");
      }
      
      // Track conversion event in Google Analytics
      trackEvent('lead_form', 'submit_contacto', curso);
      
      setSubmitSuccess(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error en el envío:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const etiqueta = 'text-sm font-semibold text-gray-200';
  const campo = 'w-full min-h-[52px] bg-[#161A25] border border-white/20 rounded-xl px-3.5 text-base text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-colors';

  return (
    <div id={id} className="pt-28 md:pt-[152px] pb-16 md:pb-24 bg-[#0F1115] min-h-screen text-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 md:px-6 w-full relative">
        <div className="text-center mb-8 md:mb-12 flex flex-col items-center">
          <span className="mb-4 px-3.5 py-1.5 rounded-full border border-primary/35 bg-primary/[0.12] text-[#FF6B67] text-xs font-bold uppercase tracking-[0.12em]">
            Informes e inscripciones
          </span>
          <h1 className="text-[38px] sm:text-5xl md:text-6xl leading-[1.05] font-extrabold tracking-tight uppercase text-white mb-3.5">
            Escríbenos y <span className="text-primary">despega</span>
          </h1>
          <p className="text-[17px] md:text-[19px] leading-[1.55] text-gray-300 max-w-2xl">
            ¿Tienes dudas sobre los costos, inscripciones o fechas de inicio? Llena el formulario o agenda una visita a nuestras instalaciones en Cancún.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6 items-start">
          <div className="lg:col-span-1 flex flex-col gap-2.5 md:gap-3.5">
            <ContactInfoCard
              icon={<Phone className="text-[#FF6B67] size-5" />}
              title="Llámanos / WhatsApp"
              detail="998 751 0172"
              sub="Todos los días, 8:00 a 18:00"
              href="https://wa.me/529987510172"
            />
            <ContactInfoCard
              icon={<Mail className="text-[#FF6B67] size-5" />}
              title="Escríbenos"
              detail="hola@vuela-caas.com"
              sub="Te respondemos en horario de atención"
              href="mailto:hola@vuela-caas.com"
            />
            <ContactInfoCard
              icon={<MapPin className="text-[#FF6B67] size-5" />}
              title="Visítanos"
              detail="Pabellón Bonampak"
              sub={horarioPresencial()}
              href="https://maps.app.goo.gl/hC8aT9iViyz498NV7"
            />
          </div>

          <div className="lg:col-span-2 bg-white/[0.04] border border-white/[0.12] rounded-3xl px-5 py-6 md:p-9">
            <h2 className="text-[22px] md:text-2xl font-extrabold tracking-tight text-white mb-5 md:mb-6">Inicia tu solicitud</h2>
            {submitSuccess ? (
              <div className="bg-primary/10 border border-primary/25 p-8 rounded-2xl text-center">
                <CheckCircle2 size={48} className="mx-auto mb-4 text-[#FF6B67]" />
                <p className="text-2xl font-extrabold tracking-tight text-white mb-2">¡Solicitud enviada!</p>
                <p className="text-[15px] text-gray-200">Te contactaremos en nuestro horario de atención (WhatsApp todos los días de 8:00 a 18:00).</p>
              </div>
            ) : (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-[18px]" onSubmit={handleFormSubmit}>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-nombre" className={etiqueta}>Nombre completo *</label>
                  <input type="text" id="contacto-nombre" name="nombre" autoComplete="name" placeholder="Ej. Juan Pérez" className={campo} required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-correo" className={etiqueta}>Correo electrónico *</label>
                  <input type="email" id="contacto-correo" name="correo" autoComplete="email" placeholder="juan@ejemplo.com" className={campo} required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-celular" className={etiqueta}>Celular / WhatsApp *</label>
                  <input type="tel" id="contacto-celular" name="celular" autoComplete="tel" placeholder="998 000 0000" className={campo} required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-curso" className={etiqueta}>Carrera o curso *</label>
                  <div className="relative">
                    <select id="contacto-curso" name="curso" className={`${campo} appearance-none pr-10 cursor-pointer`} required defaultValue="">
                      <option value="" disabled>Selecciona una opción</option>
                      {OPCIONES_FORMULARIO.map((g) => (
                        <optgroup key={g.grupo} label={g.grupo} className="bg-[#161A25] text-white">
                          {g.opciones.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown size={18} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label htmlFor="contacto-mensaje" className={etiqueta}>Mensaje (opcional)</label>
                  <textarea id="contacto-mensaje" name="mensaje" rows={3} placeholder="Cuéntanos tus dudas..." className={`${campo} py-3 resize-none`} />
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm leading-normal text-gray-300 mb-3.5">
                    Al enviar tus datos aceptas nuestro <Link to="/aviso-de-privacidad" className="text-[#FF6B67] font-semibold hover:underline">aviso de privacidad</Link>.
                  </p>
                  <button type="submit" disabled={isSubmitting} className="w-full min-h-[54px] bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-base transition-colors disabled:opacity-70 flex items-center justify-center gap-2">
                    {isSubmitting ? 'Enviando...' : (
                      <>Enviar solicitud <Send size={16} /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Mapa */}
        <div className="mt-12 md:mt-16 w-full relative">
          <MapaSede oscuro />
        </div>

      </div>
    </div>
  );
}

function ContactInfoCard({ icon, title, detail, sub, href }: { icon: React.ReactNode, title: string, detail: string, sub: string, href?: string }) {
  const content = (
    <div className="bg-white/[0.04] px-[18px] py-4 md:px-[22px] md:py-5 rounded-[20px] flex gap-3.5 items-center border border-white/[0.12] hover:border-primary/50 transition-colors group h-full">
      <div className="size-11 bg-primary/[0.12] rounded-xl flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="text-left">
        <h3 className="text-[13px] md:text-sm font-semibold tracking-normal text-gray-300">{title}</h3>
        <p className="text-[17px] md:text-lg font-extrabold tracking-tight text-white leading-snug my-0.5 group-hover:text-[#FF6B67] transition-colors">{detail}</p>
        <p className="text-sm text-gray-300 leading-snug">{sub}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block w-full">
        {content}
      </a>
    );
  }

  return content;
}
