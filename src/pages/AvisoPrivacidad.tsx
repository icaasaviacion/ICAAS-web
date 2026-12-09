import { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import AvisoPrivacidadContenido from '../components/AvisoPrivacidadContenido';

export default function AvisoPrivacidad({ id }: { id: string }) {
  useSEO({
    title: 'Aviso de Privacidad | ICAAS Aviación Cancún',
    description: 'Aviso de privacidad integral de ICAAS AVIACIÓN S.A.S. de C.V.: datos que recabamos, finalidades, uso de cookies y cómo ejercer tus derechos ARCO.',
    path: '/aviso-de-privacidad',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, []);

  return (
    <div id={id} className="pt-28 md:pt-36 pb-20 bg-gradient-to-b from-[#0F1115] via-[#161922] to-[#0A0B0D] min-h-screen text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6 w-full relative z-10">
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 mb-4 bg-primary/10 text-primary border border-primary/15 rounded-full px-4 py-1.5 w-fit mx-auto">
            <ShieldCheck size={14} className="text-primary" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Protección de datos personales</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tighter leading-none">
            Aviso de <span className="text-primary italic">Privacidad.</span>
          </h1>
        </div>
        <div className="bg-[#141720] border border-white/10 rounded-[32px] p-6 sm:p-10">
          <div className="prose prose-invert prose-sm max-w-none text-gray-400">
            <AvisoPrivacidadContenido />
          </div>
        </div>
      </div>
    </div>
  );
}
