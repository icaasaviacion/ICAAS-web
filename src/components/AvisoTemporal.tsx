import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AVISO, avisoVigente } from '../data/aviso-temporal';

const CLAVE = `aviso-cerrado-${AVISO.id}`;

function leerCerrado(): boolean {
  try {
    return window.sessionStorage.getItem(CLAVE) === '1';
  } catch {
    return false;
  }
}

/**
 * Franja delgada arriba de toda la página. Empuja el contenido y el menú hacia abajo
 * con la variable CSS --aviso-h, se puede cerrar con la ✕ y desaparece sola en la fecha `hasta`.
 * Al cerrarla queda oculta solo durante esa visita (sessionStorage): si la persona vuelve otro día
 * o abre el sitio en otra pestaña, la franja aparece de nuevo.
 */
export default function AvisoTemporal() {
  const [visible, setVisible] = useState(() => avisoVigente() && !leerCerrado());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raiz = document.documentElement;
    if (!visible || !ref.current) {
      raiz.style.setProperty('--aviso-h', '0px');
      return;
    }
    const el = ref.current;
    const medir = () => raiz.style.setProperty('--aviso-h', `${el.offsetHeight}px`);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => {
      ro.disconnect();
      raiz.style.setProperty('--aviso-h', '0px');
    };
  }, [visible]);

  if (!visible) return null;

  const cerrar = () => {
    try {
      window.sessionStorage.setItem(CLAVE, '1');
    } catch {
      /* sin almacenamiento: solo se oculta en esta visita */
    }
    setVisible(false);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Aviso"
      className="fixed top-0 inset-x-0 z-[45] bg-primary text-white"
    >
      <div className="max-w-5xl mx-auto flex items-center gap-2 pl-4 pr-1.5 py-1.5 min-h-11">
        <p className="flex-1 text-[14px] leading-snug text-center">
          <span className="font-semibold">{AVISO.texto}</span>{' '}
          <a
            href={AVISO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 font-bold whitespace-nowrap hover:text-white/85"
          >
            {AVISO.accion} →
          </a>
        </p>
        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar aviso"
          className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
