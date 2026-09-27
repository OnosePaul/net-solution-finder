export const WHATSAPP_NUMBER = "2349025073903";
export const WHATSAPP_DISPLAY = "090 2507 3903";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
