// Google Analytics 4 opcional: se activa solo si VITE_GA_ID está definido
// (por ejemplo, en las variables de entorno de Netlify). Sin ID no se carga nada.
export const GA_ID = (import.meta.env["VITE_GA_ID"] as string | undefined)?.trim() || "";

type Gtag = (...args: unknown[]) => void;

export function gaHeadScripts() {
  if (!GA_ID) return [];
  return [
    { src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, async: true },
    {
      children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`,
    },
  ];
}

export function trackEvent(name: string, params: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

/**
 * Registra los clics en enlaces de WhatsApp y de llamada en toda la página.
 * El evento lleva la sección donde ocurrió el clic, para saber qué botón convierte más.
 */
export function trackContactClicks() {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const section =
      link.closest("section[id], header, footer")?.id ||
      link.closest("header, footer")?.tagName.toLowerCase() ||
      "flotante";
    if (link.href.startsWith("https://wa.me/")) {
      trackEvent("contact_whatsapp", {
        section,
        label: link.textContent?.trim() || link.getAttribute("aria-label") || "",
      });
    } else if (link.href.startsWith("tel:")) {
      trackEvent("click_to_call", { section });
    }
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
