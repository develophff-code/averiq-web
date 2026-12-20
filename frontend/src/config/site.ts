export const SITE_CONTACT = {
  whatsappNumber: '5492643163414',
  instagramUrl: 'https://www.instagram.com/averiqsj.ai',
  facebookUrl: 'https://www.facebook.com/averiqsj',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
