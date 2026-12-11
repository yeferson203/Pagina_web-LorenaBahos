// Datos del negocio compartidos por todas las páginas.

// Open Graph crawlers require absolute URLs, so fall back to the production domain.
export const SITE_URL = (import.meta.env["VITE_SITE_URL"] || "https://mglorenabahos.com").replace(
  /\/+$/,
  "",
);
// JPG instead of WebP: WhatsApp, LinkedIn and others don't reliably render WebP previews.
// "?v=" obliga a WhatsApp/Facebook a descargar la imagen nueva en vez de la guardada.
export const SOCIAL_IMAGE_URL = `${SITE_URL}/social-share.jpg?v=3`;

export const BUSINESS_NAME = "Mg. Lorena Bahos — Academia y Centro de Belleza Integral";
export const PHONE_DISPLAY = "+57 323 729 8148";
export const PHONE_SCHEMA = "+57 323 7298148";

export const STREET_ADDRESS = "Av. San Francisco, enseguida del ICBF, Edificio Fénix, piso 2";
export const LOCATION = `${STREET_ADDRESS}, Mocoa, Putumayo, Colombia`;

// El Edificio Fénix es nuevo y aún no figura en Google Maps (se construyó donde estaba
// un taller de motos). Fijamos el pin en el punto que marcó el cliente: la esquina de la
// Calle 14 con Carrera 11a, junto al ICBF.
export const MAP_LAT = 1.1529029;
export const MAP_LNG = -76.6498798;
const MAP_COORDS = `${MAP_LAT},${MAP_LNG}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_COORDS}`;
// Sin "origin", Google Maps traza la ruta desde la ubicación actual del cliente
// (en el celular abre la app de Maps lista para iniciar la navegación).
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_COORDS}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_COORDS}&z=17&hl=es&output=embed`;

/** Datos estructurados del negocio, reutilizados como "provider" en las páginas de servicio. */
export const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@lorenabahos.skin",
    url: "https://www.instagram.com/lorenabahos.skin/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@lorenabahos.skin",
    url: "https://www.tiktok.com/@lorenabahos.skin",
  },
] as const;

export const BUSINESS_SCHEMA = {
  "@type": "BeautySalon",
  "@id": `${SITE_URL}/#negocio`,
  name: BUSINESS_NAME,
  url: `${SITE_URL}/`,
  image: SOCIAL_IMAGE_URL,
  telephone: PHONE_SCHEMA,
  hasMap: MAPS_URL,
  sameAs: SOCIAL_LINKS.map((social) => social.url),
  geo: { "@type": "GeoCoordinates", latitude: MAP_LAT, longitude: MAP_LNG },
  address: {
    "@type": "PostalAddress",
    streetAddress: STREET_ADDRESS,
    addressLocality: "Mocoa",
    addressRegion: "Putumayo",
    addressCountry: "CO",
  },
} as const;
