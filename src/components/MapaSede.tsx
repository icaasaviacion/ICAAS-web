import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { horarioPresencial } from '../data/aviso-temporal';
import { LazyMap } from './LazyMap';

const MAPA_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.189569766952!2d-86.82772592534596!3d21.144863384260935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4c2c0628287399%3A0x6339d1b6cf0728c3!2sPabell%C3%B3n%20Bonampak!5e0!3m2!1ses-419!2smx!4v1716934523910!5m2!1ses-419!2smx';
const MAPA_LINK = 'https://maps.app.goo.gl/hC8aT9iViyz498NV7';
const WHATSAPP = 'https://wa.me/529987510172?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20visita%20a%20sus%20instalaciones%20en%20Canc%C3%BAn.';

/**
 * Sede de ICAAS: datos a la izquierda y mapa a la derecha, a la misma altura.
 * En celular, primero el mapa y debajo los datos. «oscuro» para páginas de fondo oscuro.
 */
export default function MapaSede({ oscuro = true }: { oscuro?: boolean }) {
  const texto = oscuro ? 'text-gray-300' : 'text-gray-600';
  const icono = oscuro ? 'text-[#FF6B67]' : 'text-primary-dark';
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
      <div
        className={`order-2 lg:order-1 lg:col-span-5 rounded-3xl p-6 md:p-8 flex flex-col ${
          oscuro ? 'bg-[#161A25] border border-white/15' : 'bg-white border border-gray-200'
        }`}
      >
        <p className={`text-[13px] font-bold uppercase tracking-[0.1em] ${icono}`}>Nuestra sede</p>
        <h2 className={`text-2xl font-extrabold tracking-tight mt-1 mb-4 ${oscuro ? 'text-white' : 'text-secondary'}`}>
          ICAAS Escuela de Aviación
        </h2>
        <ul className={`flex flex-col gap-3 text-[15px] leading-normal ${texto}`}>
          <li className="flex gap-3">
            <MapPin size={20} className={`${icono} shrink-0 mt-0.5`} />
            Pabellón Bonampak, Av. Sayil, Locales 205 y 206, Cancún, Q. Roo, CP 77500
          </li>
          <li className="flex gap-3">
            <Clock size={20} className={`${icono} shrink-0 mt-0.5`} />
            {horarioPresencial()}
          </li>
          <li className="flex gap-3">
            <Phone size={20} className={`${icono} shrink-0 mt-0.5`} />
            998 751 0172 · WhatsApp todos los días, 8:00 a 18:00
          </li>
        </ul>
        <div className="mt-auto pt-6 flex flex-wrap gap-2.5">
          <a
            href={MAPA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-12 px-[22px] rounded-xl bg-primary hover:bg-primary/90 text-white text-[15px] font-bold transition-colors"
          >
            <MapPin size={18} />
            Cómo llegar
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 min-h-12 px-[22px] rounded-xl text-[15px] font-bold transition-colors ${
              oscuro
                ? 'bg-white/[0.08] hover:bg-white/[0.14] border border-white/25 text-white'
                : 'bg-white hover:bg-neutral border border-gray-300 text-secondary'
            }`}
          >
            <MessageCircle size={18} />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
      <div className="order-1 lg:order-2 lg:col-span-7 h-[260px] md:h-[320px] lg:h-auto lg:min-h-[380px] rounded-3xl overflow-hidden relative bg-neutral-900">
        <div className="absolute inset-0">
          <LazyMap src={MAPA_EMBED} className="grayscale-[0.5] contrast-[1.1] border-0" />
        </div>
      </div>
    </div>
  );
}
