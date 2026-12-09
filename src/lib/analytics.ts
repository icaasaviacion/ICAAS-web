/**
 * Google Analytics 4 para vuela-icaas.com
 *
 * - Carga gtag solo si hay ID (VITE_GA_MEASUREMENT_ID o GA_ID_PREDETERMINADO).
 * - Envía page_view manualmente en cada cambio de ruta (sin duplicados).
 * - Registra clics en WhatsApp, teléfono, correo y redes como eventos.
 * - Los envíos de formulario se registran como generate_lead (conversión).
 */

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// El ID de medición de GA4 es público (aparece en el código de cualquier sitio).
export const GA_ID_PREDETERMINADO = 'G-S9T8VNKFHX';

export function getMeasurementId(): string {
  return (import.meta.env.VITE_GA_MEASUREMENT_ID as string) || GA_ID_PREDETERMINADO;
}

let initialized = false;

export function initGA(measurementId: string) {
  if (!measurementId || typeof window === 'undefined' || initialized) return;
  initialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // send_page_view: false → las vistas se envían en trackPageView para no duplicarlas
  window.gtag('config', measurementId, { send_page_view: false });

  document.addEventListener('click', handleOutboundClick, true);
}

export function trackPageView(_measurementId: string, path: string) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(category: string, action: string, label?: string, value?: number) {
  if (typeof window === 'undefined' || !window.gtag) return;
  const isLead = category === 'lead_form';
  window.gtag('event', isLead ? 'generate_lead' : action, {
    event_category: category,
    event_label: label,
    form_name: isLead ? action : undefined,
    value,
  });
}

function handleOutboundClick(e: MouseEvent) {
  const a = (e.target as HTMLElement | null)?.closest?.('a') as HTMLAnchorElement | null;
  if (!a || !a.href || !window.gtag) return;
  const href = a.href;
  const page = window.location.pathname;
  let name = '';
  if (/wa\.me|whatsapp\.com/i.test(href)) name = 'click_whatsapp';
  else if (href.startsWith('tel:')) name = 'click_telefono';
  else if (href.startsWith('mailto:')) name = 'click_correo';
  else if (/instagram\.com/i.test(href)) name = 'click_instagram';
  else if (/facebook\.com/i.test(href)) name = 'click_facebook';
  else if (/maps\.app\.goo\.gl|google\.[a-z.]+\/maps/i.test(href)) name = 'click_mapa';
  if (!name) return;
  window.gtag('event', name, {
    link_url: href,
    link_text: (a.textContent || '').trim().slice(0, 80),
    page_path: page,
    transport_type: 'beacon',
  });
}
