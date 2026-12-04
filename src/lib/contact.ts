import { site } from "@/content/site";

/** true quando um número de WhatsApp válido foi configurado */
export const hasWhatsApp = /^\d{10,15}$/.test(site.whatsappNumber);

/**
 * Link principal de contato.
 * Com número configurado → wa.me com a mensagem pré-preenchida.
 * Sem número → anúncio no Airbnb, para que nenhum botão fique sem função.
 */
export function contactHref(message: string = site.whatsappMessage): string {
  if (hasWhatsApp) {
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
  return site.airbnbUrl;
}

export const contactLabel = hasWhatsApp ? "WhatsApp" : "Airbnb";
