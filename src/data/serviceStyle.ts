import {
  Baby,
  Briefcase,
  CircleHelp,
  FileText,
  Gavel,
  HeartCrack,
  KeyRound,
  Landmark,
  LucideIcon,
  Mail,
  Scale,
  TriangleAlert,
  Users,
} from 'lucide-react';

export interface ServiceStyle {
  icon: LucideIcon;
  /** Una sola línea clara para la tarjeta */
  line: string;
  /** Foto de la tarjeta y de la encuesta */
  photo: string;
  /** Encuadre de la foto */
  focus?: string;
  /** Color propio del servicio */
  color: string;
}

export const SERVICE_STYLE: Record<string, ServiceStyle> = {
  'demanda-alimentos': {
    icon: Baby,
    line: 'Aunque el padre no esté en planilla. Sin tasas judiciales.',
    photo: '/images/svc-alimentos.jpg',
    focus: '50% 35%',
    color: '#E4572E',
  },
  'incumplimiento-redam': {
    icon: TriangleAlert,
    line: 'Si ya no paga la pensión: REDAM y denuncia.',
    photo: '/images/palacio-justicia.jpg',
    color: '#B3261E',
  },
  'sucesion-intestada': {
    icon: Landmark,
    line: 'Herencia sin testamento, por notaría o juzgado.',
    photo: '/images/svc-sucesion.jpg',
    color: '#6A4C93',
  },
  'minuta-compraventa': {
    icon: FileText,
    line: 'Compra o venta de casa, terreno o vehículo.',
    photo: '/images/svc-minuta.jpg',
    color: '#0F8B8D',
  },
  'cartas-notariales': {
    icon: Mail,
    line: 'Cobros, desalojos y avisos con valor legal.',
    photo: '/images/contrato.jpg',
    color: '#C98A00',
  },
  'aumento-reduccion-alimentos': {
    icon: Scale,
    line: 'Subir, bajar o dejar de pagar una pensión.',
    photo: '/images/svc-pension.jpg',
    color: '#D1495B',
  },
  divorcio: {
    icon: HeartCrack,
    line: 'Rápido por mutuo acuerdo o por causal.',
    photo: '/images/svc-divorcio.jpg',
    color: '#8E3B6E',
  },
  'tenencia-visitas': {
    icon: Users,
    line: 'Custodia de tus hijos y régimen de visitas.',
    photo: '/images/svc-tenencia.jpg',
    color: '#A0522D',
  },
  'desalojo-inmobiliario': {
    icon: KeyRound,
    line: 'Recupera tu casa o local de inquilinos.',
    photo: '/images/svc-desalojo.jpg',
    color: '#6B7F1A',
  },
  'defensa-penal': {
    icon: Gavel,
    line: 'Te citaron o te denunciaron: te defendemos.',
    photo: '/images/mazo.jpg',
    color: '#3F4A55',
  },
  'derecho-laboral': {
    icon: Briefcase,
    line: 'Despido, beneficios sociales y CTS impagos.',
    photo: '/images/svc-laboral.jpg',
    focus: '50% 30%',
    color: '#1D7FA8',
  },
  'otro-caso': {
    icon: CircleHelp,
    line: '¿No está tu caso? Cuéntanos y te orientamos.',
    photo: '/images/editorial-library.jpg',
    color: '#7D6B5D',
  },
};

export const FALLBACK_STYLE: ServiceStyle = {
  icon: CircleHelp,
  line: '',
  photo: '/images/editorial-library.jpg',
  color: '#3F4A55',
};
