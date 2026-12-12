export const SITE_PHONE_DISPLAY = '01029752463';
export const SITE_PHONE_E164 = '+201029752463';
export const SITE_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '201029752463';

export function getTelHref(): string {
  return `tel:${SITE_PHONE_E164}`;
}

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${SITE_WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
