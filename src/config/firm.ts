/**
 * Configuración oficial de Cuyubamba Legal (C. Legal — Estudio Jurídico).
 */
export const FIRM_CONFIG = {
  brandName: 'Cuyubamba Legal',
  shortBrand: 'C. Legal',
  subtitle: 'Estudio Jurídico',
  founder: 'Edgard Cuyubamba',
  tagline: 'Defensa legal clara, cercana y efectiva en todo el Perú',
  whatsappNumber: '51953441606',
  whatsappDisplay: '+51 953 441 606',
  location: 'Lima y atención en las 25 regiones del Perú',
  schedule: 'Lunes a Sábado · 8:30 a.m. – 8:00 p.m.',
  responseTime: 'Orientación el mismo día por WhatsApp',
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
