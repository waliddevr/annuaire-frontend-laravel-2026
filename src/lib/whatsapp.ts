export function getWhatsAppUrl(message: string): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP || '+212661934524';
  const clean = raw.replace(/[^0-9]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
