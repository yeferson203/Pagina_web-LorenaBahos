import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, type MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, MapPin, MessageCircle } from "lucide-react";
import logoLB from "@/assets/logo-lorena-bahos.webp";
import { getServicePage } from "@/data/service-pages";
import { SERVICES } from "@/data/services";
import { REVIEWS } from "@/data/reviews";
import { appointmentWhatsAppUrl } from "@/lib/appointment-whatsapp";
import { trackContactClicks } from "@/lib/analytics";
import { SocialLinks } from "@/components/social-links";
import {
  BUSINESS_SCHEMA,
  DIRECTIONS_URL,
  LOCATION,
  PHONE_DISPLAY,
  SITE_URL,
  SOCIAL_IMAGE_URL,
} from "@/lib/site";

export const Route = createFileRoute("/servicios/$slug")({
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData: page }) => {
    if (!page) return {};
    const url = `${SITE_URL}/servicios/${page.slug}`;
    // Para Google: fotos reales de antes y después si el servicio tiene una experiencia;
    // si no, la imagen de portada del sitio.
    const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);
    const reviewPhotos =
      REVIEWS.find((r) => r.author === page.reviewAuthor)?.photos?.map((p) => absolute(p.src)) ?? [];
    const image = reviewPhotos.length > 0 ? reviewPhotos : [SOCIAL_IMAGE_URL];
    return {
      meta: [
        { title: page.metaTitle },
        { name: "description", content: page.metaDescription },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:title", content: page.metaTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "es_CO" },
        { property: "og:url", content: url },
        { property: "og:image", content: SOCIAL_IMAGE_URL },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: page.metaTitle },
        { name: "twitter:description", content: page.metaDescription },
        { name: "twitter:image", content: SOCIAL_IMAGE_URL },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": `${url}#servicio`,
                name: page.serviceName,
                serviceType: page.serviceName,
                description: page.metaDescription,
                url,
                image,
                areaServed: [
                  { "@type": "City", name: "Mocoa" },
                  { "@type": "AdministrativeArea", name: "Putumayo" },
                ],
                provider: BUSINESS_SCHEMA,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Servicios",
                    item: `${SITE_URL}/#servicios`,
                  },
                  { "@type": "ListItem", position: 3, name: page.serviceName, item: url },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: page.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: { "@type": "Answer", text: faq.a },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: ServicePageView,
});

function updateAppointmentLink(event: MouseEvent<HTMLAnchorElement>, service: string) {
  event.currentTarget.href = appointmentWhatsAppUrl(service, new Date().getHours());
}

function ServicePageView() {
  const page = Route.useLoaderData();
  useEffect(() => trackContactClicks(), []);
  const review = REVIEWS.find((r) => r.author === page.reviewAuthor);
  const otherServices = SERVICES.filter((s) => s.name !== page.serviceName);

  const bookLink = (label: string, className: string) => (
    <a
      href={appointmentWhatsAppUrl(page.serviceName)}
      onClick={(event) => updateAppointmentLink(event, page.serviceName)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" /> {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );

  return (
    <div className="overflow-x-hidden">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
          <a href="/" className="flex items-center gap-3">
            <img
              src={logoLB}
              alt="Logo Mg. Lorena Bahos"
              width={56}
              height={56}
              className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
            />
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase">Lorena Bahos</span>
          </a>
          <div className="hidden items-center gap-6 text-[10px] tracking-[0.14em] uppercase text-muted-foreground md:flex">
            <a href="/#servicios" className="py-2 transition hover:text-foreground">
              Servicios
            </a>
            <a href="/#sobre" className="py-2 transition hover:text-foreground">
              Sobre mí
            </a>
            <a href="/#resenas" className="py-2 transition hover:text-foreground">
              Reseñas
            </a>
            <a href="/#ubicacion" className="py-2 transition hover:text-foreground">
              Ubicación
            </a>
          </div>
          <a
            href={appointmentWhatsAppUrl(page.serviceName)}
            onClick={(event) => updateAppointmentLink(event, page.serviceName)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-foreground/20 px-5 py-2.5 text-[11px] tracking-[0.12em] uppercase transition hover:border-gold hover:text-gold sm:px-6"
          >
            Agendar
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-16">
          <div className="max-w-4xl">
            <nav aria-label="Ruta de navegación" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                <li>
                  <a href="/" className="transition hover:text-gold">
                    Inicio
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#servicios" className="transition hover:text-gold">
                    Servicios
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground/80">
                  {page.serviceName}
                </li>
              </ol>
            </nav>
            <p className="mb-6 flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-gold">
              <span className="h-px w-9 bg-gold" /> {page.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(2.8rem,5.5vw,5rem)] font-light leading-[1.02] tracking-tight">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground">{page.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              {bookLink(
                "Agenda tu valoración",
                "group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs tracking-[0.12em] uppercase text-primary-foreground transition hover:bg-gold hover:text-white",
              )}
              <a
                href="#preguntas"
                className="py-3 text-xs tracking-[0.12em] uppercase text-muted-foreground transition hover:text-gold"
              >
                Preguntas frecuentes
              </a>
            </div>
          </div>
        </section>

        {/* Qué es */}
        <section className="bg-[#f1ede5] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold">El tratamiento</p>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">
                {page.whatIsTitle}
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              {page.whatIs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios y para quién */}
        <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-2 lg:gap-24 lg:px-10 lg:py-28">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Beneficios</p>
            <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
              Lo que hace por tu piel
            </h2>
            <ul className="mt-8 space-y-4">
              {page.benefits.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Para quién es</p>
            <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
              ¿Es para ti?
            </h2>
            <ul className="mt-8 space-y-4">
              {page.forWhom.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cómo es la sesión */}
        <section className="bg-[#24211c] px-6 py-20 text-primary-foreground lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Paso a paso</p>
            <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
              ¿Cómo es la sesión?
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/65">
              Cada protocolo se adapta a tu piel después de la valoración. De forma general, una
              sesión incluye:
            </p>
            <ol className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
              {page.steps.map((step, index) => (
                <li key={step.title} className="bg-[#24211c] p-7">
                  <span className="font-display text-3xl italic text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-primary-foreground/65">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Cuidados + experiencia */}
        <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-2 lg:gap-24 lg:px-10 lg:py-28">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Después de tu sesión</p>
            <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
              Cuidados en casa
            </h2>
            <ul className="mt-8 space-y-4">
              {page.aftercare.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {review && (
            <figure className="rounded-[2rem] border border-gold/30 bg-[#f1ede5] p-7 sm:p-9">
              <p className="text-[10px] tracking-[0.24em] uppercase text-gold">
                Experiencia real
              </p>
              {review.photos && review.photos.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {review.photos.slice(0, 2).map((photo, index) => (
                    <div key={photo.src} className="relative overflow-hidden rounded-2xl">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        style={photo.position ? { objectPosition: photo.position } : undefined}
                        className="aspect-[3/4] w-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 rounded-full bg-background/90 px-3 py-1 text-[9px] tracking-[0.14em] uppercase">
                        {index === 0 ? "Antes" : "Después"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <blockquote className="mt-6 font-display text-2xl leading-snug">
                “{review.title}”
              </blockquote>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{review.summary}</p>
              <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] tracking-[0.14em] uppercase">
                <span className="text-foreground/70">{review.author}</span>
                {review.videoUrl && (
                  <a
                    href={review.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gold transition hover:text-foreground"
                  >
                    Ver su video en TikTok <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          )}
        </section>

        {/* Preguntas frecuentes */}
        <section id="preguntas" className="scroll-mt-24 bg-[#f1ede5] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Resolvemos tus dudas</p>
            <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
              Preguntas frecuentes
            </h2>
            <div className="mt-10 border-t border-border/80">
              {page.faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-border/80">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-xl [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-gold transition group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-6 text-sm leading-7 text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl border border-gold/30 bg-[#24211c] px-8 py-14 text-center text-primary-foreground sm:py-16">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">Tu piel, tu momento</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-light sm:text-6xl">
              Agenda tu <span className="italic text-gold">{page.shortName}</span> en Mocoa
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-primary-foreground/65">
              Escríbenos por WhatsApp y coordinamos tu valoración personalizada.
            </p>
            {bookLink(
              "Agenda por WhatsApp",
              "mt-8 inline-flex items-center gap-3 rounded-full bg-primary-foreground px-8 py-4 text-xs tracking-[0.12em] uppercase text-primary transition hover:bg-gold hover:text-white",
            )}
            <div className="mx-auto mt-9 flex max-w-3xl flex-col items-center justify-center gap-4 border-t border-white/10 pt-6 text-xs text-primary-foreground/70 sm:flex-row sm:gap-8">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-center transition hover:text-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {LOCATION}
              </a>
              <span className="shrink-0">{PHONE_DISPLAY}</span>
            </div>
          </div>
        </section>

        {/* Otros servicios */}
        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
          <h2 className="font-display text-3xl font-light">Otros tratamientos</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {otherServices.map((service) => (
              <li key={service.name}>
                <a
                  href={service.slug ? `/servicios/${service.slug}` : "/#servicios"}
                  className="inline-block rounded-full border border-border/80 px-4 py-2 text-xs text-muted-foreground transition hover:border-gold hover:text-gold"
                >
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex flex-col gap-3 border-t py-8 text-center text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
        <SocialLinks className="mb-2" />
        <p>
          © {new Date().getFullYear()} Mg. Lorena Bahos · Academia y Centro de Belleza Integral
        </p>
        <p className="text-[9px] opacity-60">
          Diseñado y desarrollado por <span>Ing. Yeferson Martinez</span>
        </p>
      </footer>
    </div>
  );
}
