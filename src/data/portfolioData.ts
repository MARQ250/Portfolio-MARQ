export type NavSectionId = 'presentacion' | 'servicios' | 'contacto';

export type ServiceId = 'identidad' | 'publicitario' | 'empaques' | 'comunicacion';

export interface ToolRating {
  name: string;
  level: number; // out of 5 skulls
  column: 'left' | 'right';
}

export interface PaletteSwatch {
  hexLabel: string;
  swatchColor: string;
  rgb: string;
  cmyk: string;
  hookImage: string;
}

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

export const TOOL_RATINGS: ToolRating[] = [
  { name: 'Illustrator', level: 4, column: 'left' },
  { name: 'Photoshop', level: 4, column: 'right' },
  { name: 'Premiere', level: 3, column: 'left' },
  { name: 'Krita', level: 4, column: 'right' },
  { name: 'InDesign', level: 2, column: 'left' },
  { name: 'English', level: 3, column: 'right' },
];

export const MR_MITT_PALETTE: PaletteSwatch[] = [
  {
    hexLabel: '#DAA8B5',
    swatchColor: '#0AA8B5',
    rgb: 'R: 10 G: 168 B: 181',
    cmyk: 'C: 75% M: 9% Y: 30% K: 0%',
    hookImage: '/assets/extracted/hook-1.png',
  },
  {
    hexLabel: '#A167A8',
    swatchColor: '#A167A8',
    rgb: 'R: 161 G: 103 B: 168',
    cmyk: 'C: 44% M: 67% Y: 0% K: 0%',
    hookImage: '/assets/extracted/hook-2.png',
  },
  {
    hexLabel: '#F39200',
    swatchColor: '#F39200',
    rgb: 'R: 243 G: 146 B: 0',
    cmyk: 'C: 0% M: 50% Y: 97% K: 0%',
    hookImage: '/assets/extracted/hook-3.png',
  },
  {
    hexLabel: '#EB587A',
    swatchColor: '#EB587A',
    rgb: 'R: 235 G: 88 B: 122',
    cmyk: 'C: 0% M: 78% Y: 31% K: 0%',
    hookImage: '/assets/extracted/hook-4.png',
  },
  {
    hexLabel: '#DDF1FA',
    swatchColor: '#DDF1FA',
    rgb: 'R: 221 G: 241 B: 250',
    cmyk: 'C: 16% M: 0% Y: 2% K: 0%',
    hookImage: '/assets/extracted/hook-5.png',
  },
];

export interface ServiceItem {
  id: ServiceId;
  title: string;
  previewImage: string;
  headerGradient: string;
  description: string;
  projectLead: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'identidad',
    title: '1. Diseño de identidad visual',
    previewImage: '/assets/extracted/mrmitt-sunset-banner.png',
    headerGradient:
      'linear-gradient(180deg, rgba(251,208,103,0.92) 0%, rgba(235,204,142,0.88) 48%, rgba(202,158,150,0.84) 100%)',
    description:
      'Creación de logotipos, paletas de colores, tipografías y elementos gráficos que representen la esencia de cada marca.',
    projectLead: 'Proyecto creado enfocado en esto:',
  },
  {
    id: 'publicitario',
    title: '2. Diseño publicitario',
    previewImage: '/assets/extracted/jcdecaux-mockup.png',
    headerGradient:
      'linear-gradient(180deg, rgba(213,102,103,0.88) 0%, rgba(196,128,125,0.84) 52%, rgba(218,209,198,0.90) 100%)',
    description:
      'Creación de piezas gráficas para redes sociales, publicidad digital y material promocional.',
    projectLead: 'Proyecto creado enfocado en esto:',
  },
  {
    id: 'empaques',
    title: '3. Diseño de empaques',
    previewImage: '/assets/extracted/mrmitt-box-boceto.png',
    headerGradient:
      'linear-gradient(180deg, rgba(0,122,124,0.92) 0%, rgba(143,184,178,0.86) 55%, rgba(226,222,210,0.92) 100%)',
    description:
      'Desarrollo de propuestas visuales para empaques y presentación de productos.',
    projectLead: 'Proyecto creado enfocado en esto:',
  },
  {
    id: 'comunicacion',
    title: '4. Comunicación visual para marcas',
    previewImage: '/assets/extracted/frenaton-facade-2.png',
    headerGradient:
      'linear-gradient(180deg, rgba(132,150,206,0.90) 0%, rgba(194,199,212,0.88) 55%, rgba(233,228,214,0.94) 100%)',
    description:
      'Creación de recursos gráficos atractivos y versátiles que permitan transmitir mensajes y conectar con los clientes.',
    projectLead: 'Proyecto creado enfocado en:',
  },
];

export const CONTACT_SERVICES = [
  'Diseño de identidad visual',
  'Diseño de empaques',
  'Diseño publicitario',
  'Diseño visual para marcas',
];

export const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp (+57 312 7943989)',
    href: 'https://wa.me/573127943989',
    icon: '/assets/extracted/icon-whatsapp.png',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/shrimp_marq',
    icon: '/assets/extracted/icon-x.png',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/restrepo.marq/',
    icon: '/assets/extracted/icon-instagram.png',
  },
  {
    id: 'behance',
    label: 'Behance',
    href: 'https://www.behance.net/miguel2restrep',
    icon: '/assets/extracted/icon-behance.png',
  },
];
