/**
 * Configuración central de Cuyubamba Legal (C. Legal — Estudio Jurídico).
 * Actualiza whatsappNumber con el número oficial del estudio (código de país + número, sin '+' ni espacios).
 */
export const FIRM_CONFIG = {
  brandName: 'Cuyubamba Legal',
  shortBrand: 'C. Legal',
  subtitle: 'Estudio Jurídico',
  tagline: 'Defensa clara, rápida y estratégica en todo el Perú',
  // Ejemplo Perú: '51987654321' -> Reemplaza con tu número real de WhatsApp Business
  whatsappNumber: '51999999999',
  whatsappDisplay: '+51 999 999 999',
  email: 'consultas@cuyubambalegal.pe',
  location: 'Lima y atención remota en las 25 regiones del Perú',
  schedule: 'Lunes a Sábado · 8:30 a.m. – 8:00 p.m.',
  responseTime: 'Respuesta promedio en menos de 15 min',
};

export const PERU_REGIONS = [
  'Lima',
  'Callao',
  'Arequipa',
  'La Libertad (Trujillo)',
  'Cusco',
  'Piura',
  'Lambayeque (Chiclayo)',
  'Junín (Huancayo)',
  'Huánuco',
  'Ica',
  'Áncash',
  'Cajamarca',
  'Loreto (Iquitos)',
  'Puno',
  'Tacna',
  'San Martín',
  'Ucayali',
  'Ayacucho',
  'Huancavelica',
  'Apurímac',
  'Moquegua',
  'Pasco',
  'Amazonas',
  'Tumbes',
  'Madre de Dios',
  'Desde el extranjero (peruano en el exterior)',
];

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = FIRM_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
