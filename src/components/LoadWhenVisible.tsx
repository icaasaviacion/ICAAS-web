import React, { useEffect, useRef, useState } from 'react';

/**
 * Muestra a sus hijos solo cuando la sección se acerca a la pantalla.
 * Sirve para no descargar código o imágenes pesadas que el visitante quizá nunca vea.
 */
export function LoadWhenVisible({
  id,
  minHeight = 400,
  rootMargin = '600px 0px',
  children,
}: {
  id?: string;
  minHeight?: number;
  rootMargin?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  // Si alguien llega con #blog en la URL, carga de inmediato
  useEffect(() => {
    if (id && window.location.hash === `#${id}`) setVisible(true);
  }, [id]);

  return (
    <div id={id} ref={ref} className="scroll-mt-16" style={visible ? undefined : { minHeight }}>
      {visible ? children : null}
    </div>
  );
}
