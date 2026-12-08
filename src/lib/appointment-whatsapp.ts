export const WHATSAPP_PHONE = "573237298148";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`;

export function appointmentWhatsAppUrl(service: string, hour?: number) {
  const greeting =
    hour === undefined
      ? "Hola"
      : hour < 12
        ? "Hola, buenos días"
        : hour < 18
          ? "Hola, buenas tardes"
          : "Hola, buenas noches";
  const text = `${greeting}, Lorena. Quisiera agendar una cita para el siguiente servicio: ${service}. ¿Podrías informarme sobre la disponibilidad? Muchas gracias.`;

  return `${WHATSAPP_URL}?${new URLSearchParams({ text })}`;
}
