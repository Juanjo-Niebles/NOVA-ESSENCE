import posthog from "posthog-js";

// PostHog: el "contador" de la tienda. Cuenta visitas y clics, sin datos personales.
const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;
if (clave) {
  posthog.init(clave, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    defaults: "2026-08-30", // cuenta cada página visitada, también al navegar sin recargar
    person_profiles: "identified_only", // visitantes anónimos: nunca nombre, correo ni celular
    mask_all_text: true, // los clics no envían el texto de la pantalla (ej. tu nombre en "Mi cuenta")
    mask_all_element_attributes: true, // ni los enlaces (el de WhatsApp lleva la dirección)
    disable_session_recording: true, // sin grabaciones de pantalla
  });
}
