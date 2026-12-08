# Apple Glow Business Showcase

genea una web luxuri con buen seo para este negocio ahi estan los servicios tines una foto tambein de ella. el diseño debe4 implenetar animaciones y estecia muy profesional combinando la estecia apple

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy and social previews

Set `VITE_SITE_URL` to the site's public origin at build time (for example,
`https://www.example.com`). The homepage uses it to generate absolute canonical and Open Graph URLs.
The social preview image is served from `/social-share.webp`.

`public/_headers` configures long-lived immutable caching for hashed build assets and shorter
caching for the social preview and favicon on hosts that support the Cloudflare Pages `_headers`
format. Configure equivalent response headers in your hosting provider if it does not support this
file.

The public crawler files are `public/robots.txt` and `public/sitemap.xml`. If the site's domain
changes, update the sitemap URL in `robots.txt` and the canonical URL in `sitemap.xml` to match
`VITE_SITE_URL`. After deployment, add the site in Google Search Console, verify domain ownership,
and submit `https://mglorenabahos.netlify.app/sitemap.xml`. Discovery and indexing are controlled
by search engines and are not guaranteed by these files alone.

## Agenda por WhatsApp y n8n

El formulario de citas envía las solicitudes al webhook de n8n cuando se configura
`VITE_N8N_BOOKING_WEBHOOK`. Para probar n8n localmente, define la variable en
`.env.development.local` y reinicia el servidor de desarrollo. Este archivo es local y no se incluye
en Git ni en el build de producción. Para producción, configura `VITE_N8N_BOOKING_WEBHOOK` con la
URL HTTPS pública del nodo Webhook en el entorno de build/despliegue. La URL es pública en el
navegador: no pongas tokens ni credenciales en variables `VITE_`.

El formulario se abre en un modal desde **Agendar** y envía `type`, `channel`, `name`, `phone`,
`service`, `date`, `schedule`, `responseMode: "audio"`, `notes`, `whatsappBusiness`,
`whatsappOptIn`, `timezone`, `consent` y `submittedAt`. Configura n8n para validar la solicitud,
registrar la autorización, consultar horarios/duración en Supabase y responder con una pregunta de
voz o una confirmación hablada. Confirma la cita solo después de reservar un horario real. El webhook
responde HTTP 2xx al recibir la solicitud; eso significa "solicitud recibida", no "cita confirmada".

Sin webhook configurado, el formulario prepara la solicitud y abre WhatsApp para que la persona la
envíe manualmente. El número de prueba configurado es **+57 318 549 1295**. No se incluye un token
ni credenciales de WhatsApp porque deben pertenecer a la cuenta e instancia n8n del negocio.

### Base Supabase y asistente de voz

La migración base `supabase/migrations/20261028000000_whatsapp_appointments.sql` crea las tablas de
solicitudes, conversaciones, mensajes y bloqueos para el proyecto Supabase `ufafxadeptrgppvzvsyd`.
Como la migración base ya fue aplicada, ejecuta también
`supabase/migrations/20261028020000_seed_booking_hours_and_services.sql` en **Supabase → SQL
Editor**. Esta agrega el horario semanal y el catálogo con duraciones estimadas. La aplicación no
conecta directamente con la base de datos: n8n debe usar una credencial Supabase con `service_role`,
que nunca se debe poner en el navegador ni en una variable `VITE_`. Las tablas tienen RLS habilitado
y acceso de cliente revocado.

La tabla `appointments` solo permite citas confirmadas con intervalo horario asignado y bloquea
reservas solapadas en la base de datos. El agente debe tratar la fecha del formulario como
preferencia, consultar `appointment_business_hours`, `appointment_services` y `blocked_times`,
ofrecer alternativas disponibles y asignar `slot_start`/`slot_end` al confirmar. Los horarios y
duraciones son una propuesta inicial editable por el negocio: lunes a viernes de 08:00 a 12:00 y de
14:00 a 18:00; sábado de 08:00 a 13:00; domingo cerrado. Zona horaria `America/Bogota`. Duraciones
estimadas: valoración 30 min; hidratación, párpados, terapia regenerativa, melasma, aclaramiento y
sueroterapia 60 min; labios y señales 45 min; tatuajes/micropigmentación 60 min. Se reserva además
un margen de preparación de 10–15 min. Confirma los horarios y tiempos reales con el centro antes
de atender reservas automáticas; se pueden editar en Supabase.

Para el asistente bidireccional con Twilio, configura un flujo separado para el webhook entrante de
WhatsApp. Una secuencia recomendada:

1. Configura la URL HTTPS del Webhook de n8n en el remitente de Twilio. Acepta el formulario
   `application/x-www-form-urlencoded`, valida `X-Twilio-Signature` y deduplica `MessageSid` como
   `provider_message_id` en `whatsapp_messages`.
2. Normaliza `From` a E.164 y crea/actualiza `whatsapp_conversations`.
3. Usa `Body` para mensajes de texto. Si `NumMedia` es mayor que cero y el tipo es audio, descarga
   `MediaUrl0` autenticándose con credenciales de Twilio; transcribe el audio y pasa la transcripción
   al mismo agente. No guardes las grabaciones de voz de forma permanente.
4. Consulta citas, intervalos, servicios y disponibilidad en Supabase. Si faltan datos, pregunta en
   audio por el nombre, servicio, fecha u horario; ofrece horas reales libres y espera la elección
   explícita del cliente antes de confirmar. Guarda el mensaje entrante y el estado de la conversación.
5. El formulario envía `responseMode: "audio"`: genera la respuesta con TTS. Para enviar una nota
   de voz por Twilio, aloja el audio generado en una URL HTTPS accesible por Twilio y envíala como
   `MediaUrl`. Mantén el audio breve y envía la respuesta de texto equivalente si falla la generación.
6. Envía con Twilio Programmable Messaging y guarda el mensaje saliente y su estado en
   `whatsapp_messages`. Pide confirmación humana ante ambigüedad, falta de disponibilidad o temas
   médicos; nunca confirmes una cita sin asignar un intervalo disponible.

Guarda Account SID/Auth Token de Twilio, credenciales del modelo de transcripción/TTS y Supabase
como credenciales cifradas de n8n. Para que Twilio llame al webhook entrante, n8n necesita una URL
HTTPS pública; `localhost` solo sirve para solicitudes salientes desde el navegador de este equipo.
Respeta `whatsapp_opt_in` y las reglas de ventana de conversación/plantillas de WhatsApp de Twilio;
el consentimiento para tratar datos no sustituye el consentimiento para recibir mensajes.
El formulario actual envía solicitudes web, pero el flujo inbound, la transcripción, la voz
sintetizada y la escritura remota en Supabase requieren configurar las credenciales/nodos de n8n y
aplicar la migración en el proyecto.
