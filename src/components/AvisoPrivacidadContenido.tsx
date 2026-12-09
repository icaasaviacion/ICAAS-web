/**
 * Aviso de privacidad integral de ICAAS AVIACIÓN S.A.S. de C.V.
 * Se usa en la ventana del footer y en la página /aviso-de-privacidad.
 * Base: Ley Federal de Protección de Datos Personales en Posesión de los
 * Particulares (DOF 20-03-2025), artículo 15.
 */
export const AVISO_ACTUALIZACION = 'Diciembre 2026';

const h = 'text-white font-bold mb-2 mt-6 uppercase text-xs tracking-widest';
const p = 'mb-4';

export default function AvisoPrivacidadContenido() {
  return (
    <>
      <p className={p}>
        De conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, se pone a
        su disposición el presente Aviso de Privacidad Integral.
      </p>

      <h4 className={h}>1. Identidad y domicilio del responsable</h4>
      <p className={p}>
        <strong>ICAAS AVIACIÓN S.A.S. de C.V.</strong> (en adelante, “ICAAS”), con domicilio en Av. Sayil, Supermanzana 6,
        Manzana 5, Lote 2, Locales 205 y 206, Pabellón Bonampak, C.P. 77500, Cancún, Quintana Roo, México, es responsable
        del tratamiento de sus datos personales. Correo de contacto: <strong>hola@vuela-caas.com</strong>.
      </p>

      <h4 className={h}>2. Datos personales que recabamos</h4>
      <p className={p}>
        <strong>A través de este sitio web</strong> (formularios de contacto y botones de WhatsApp): nombre, correo
        electrónico, número de celular, programa o curso de interés y el mensaje que usted nos envíe.
      </p>
      <p className={p}>
        <strong>Durante el proceso de inscripción</strong> (de forma presencial): nombre completo, fecha de nacimiento,
        CURP, identificación oficial, comprobante de domicilio, datos de contacto, antecedentes académicos y, cuando el
        programa lo requiera para trámites ante la Agencia Federal de Aviación Civil (AFAC), la constancia de aptitud
        psicofísica.
      </p>

      <h4 className={h}>3. Datos personales sensibles</h4>
      <p className={p}>
        Para los programas que lo exigen, ICAAS puede tratar información relativa a su estado de salud contenida en la
        constancia o el certificado de aptitud psicofísica, la cual es un dato personal sensible. Este dato solo se
        recaba en el proceso de inscripción, con su consentimiento expreso y por escrito, y se usa únicamente para
        acreditar el requisito ante la autoridad aeronáutica. Este sitio web no recaba datos sensibles.
      </p>

      <h4 className={h}>4. Finalidades del tratamiento</h4>
      <p className={p}>
        <strong>Finalidades necesarias</strong> (no requieren su consentimiento por ser indispensables para la relación
        con usted): responder sus solicitudes de información; gestionar su inscripción, seguimiento académico,
        constancias y trámites ante la AFAC; agendar sesiones de entrenador sintético o simulador; y cumplir
        obligaciones fiscales y legales.
      </p>
      <p className={p}>
        <strong>Finalidades secundarias</strong> (requieren su consentimiento): enviarle información sobre nuevas
        convocatorias, cursos, promociones y eventos de ICAAS, y realizar encuestas de calidad. Si no desea que sus
        datos se usen para estas finalidades, puede indicarlo en cualquier momento escribiendo a hola@vuela-caas.com,
        sin que ello afecte los servicios que solicita.
      </p>

      <h4 className={h}>5. Herramientas de terceros y tecnologías de rastreo</h4>
      <p className={p}>
        Este sitio utiliza <strong>Google Analytics</strong>, que emplea cookies para obtener información estadística
        de navegación (páginas visitadas, tiempo de permanencia, tipo de dispositivo, ciudad aproximada y clics en
        botones de contacto). Esta información no lo identifica por su nombre y se usa para mejorar el sitio. Puede
        desactivar las cookies desde la configuración de su navegador o usar el complemento de inhabilitación de
        Google Analytics.
      </p>
      <p className={p}>
        Los datos del formulario de contacto se almacenan en servicios de Google (Google Workspace) que actúan como
        encargados por cuenta de ICAAS. Si usted nos contacta por WhatsApp, la conversación también se rige por las
        políticas de privacidad de WhatsApp (Meta).
      </p>

      <h4 className={h}>6. Derechos ARCO y revocación del consentimiento</h4>
      <p className={p}>
        Usted tiene derecho de <strong>Acceso, Rectificación, Cancelación y Oposición</strong> (derechos ARCO) respecto
        de sus datos personales, así como a revocar el consentimiento que nos haya otorgado. Para ejercerlos, envíe una
        solicitud a <strong>hola@vuela-caas.com</strong> o preséntela en nuestro domicilio, indicando: su nombre y un
        medio para comunicarle la respuesta; copia de una identificación oficial (o, en su caso, de la representación
        legal); la descripción clara de los datos y del derecho que desea ejercer; y cualquier documento que facilite
        localizar sus datos. Le responderemos en los plazos que establece la ley.
      </p>

      <h4 className={h}>7. Opciones para limitar el uso o divulgación</h4>
      <p className={p}>
        Puede solicitar en cualquier momento que dejemos de enviarle comunicaciones informativas o promocionales,
        escribiendo a hola@vuela-caas.com con el asunto “Limitar uso de datos”.
      </p>

      <h4 className={h}>8. Seguridad</h4>
      <p className={p}>
        ICAAS mantiene medidas de seguridad administrativas, técnicas y físicas para proteger sus datos personales contra
        daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado.
      </p>

      <h4 className={h}>9. Cambios al aviso de privacidad</h4>
      <p className={p}>
        Este aviso puede modificarse por cambios legales, en nuestros servicios o en nuestras prácticas de privacidad.
        Cualquier cambio se publicará en vuela-icaas.com/aviso-de-privacidad, indicando la fecha de última
        actualización.
      </p>

      <p className="mt-8 pt-6 border-t border-gray-800 text-[10px] uppercase tracking-widest text-gray-500">
        Última actualización: {AVISO_ACTUALIZACION}
      </p>
    </>
  );
}
