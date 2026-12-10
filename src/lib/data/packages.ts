export const WHATSAPP_ORDER_NUMBER = '573207116676';
export const WHATSAPP_ORDER_DISPLAY = '+57 320 711 6676';

export type PackageBilling = 'monthly' | 'yearly' | 'one-time';

export interface PackageItem {
  id: string;
  name: string;
  category: 'plan' | 'addon';
  badge?: string;
  priceMonthly: number;
  priceYearly?: number;
  priceOneTime?: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  accentColor?: string;
}

export const SAMPLE_PACKAGES: PackageItem[] = [
  {
    id: 'free',
    name: 'Exposición Estándar',
    category: 'plan',
    badge: 'Gratuito',
    priceMonthly: 0,
    priceYearly: 0,
    description: 'Ideal para pequeños comercios y profesionales independientes que están comenzando.',
    features: [
      'Perfil comercial básico en el directorio',
      'Hasta 2 fotos en la galería',
      'Teléfono y dirección de contacto',
      'Publicación en 1 categoría principal',
      'Búsquedas por zona de Atlanta',
    ],
    isPopular: false,
    accentColor: 'border-purple-200',
  },
  {
    id: 'pro',
    name: 'Destacado Pro',
    category: 'plan',
    badge: 'Más Popular',
    priceMonthly: 49,
    priceYearly: 39,
    description: 'Aumenta tu alcance con prioridad en búsquedas, botón directo a WhatsApp y estadísticas.',
    features: [
      'Todo lo del plan Estándar',
      'Insignia de Comercio Verificado (Check Verde)',
      'Botón de contacto directo a WhatsApp',
      'Hasta 8 fotos HD y logotipo oficial',
      'Prioridad en resultados de búsqueda',
      'Panel de métricas (visitas, clics y llamadas)',
      'Respuesta directa a reseñas de clientes',
    ],
    isPopular: true,
    accentColor: 'border-[#008753] ring-2 ring-[#008753]/30',
  },
  {
    id: 'vip',
    name: 'VIP Premier Atlanta',
    category: 'plan',
    badge: 'Máximo Impacto',
    priceMonthly: 99,
    priceYearly: 79,
    description: 'Ubicación privilegiada en la portada principal, espacio rotativo y atención personalizada.',
    features: [
      'Todo lo del plan Destacado Pro',
      'Ubicación destacada VIP en la portada principal',
      'Etiqueta dorada VIP Premier en las tarjetas',
      'Galería ilimitada de imágenes y video',
      'Promoción en nuestras redes sociales',
      'Publicación en 3 categorías al mismo tiempo',
      'Asesor personal para tu cuenta en Atlanta',
    ],
    isPopular: false,
    accentColor: 'border-amber-400 ring-2 ring-amber-400/40 bg-gradient-to-b from-amber-50/40 to-white',
  },
];

export const SAMPLE_ADDONS: PackageItem[] = [
  {
    id: 'addon-revista-media',
    name: 'Espacio en Revista Digital (1/2 Página)',
    category: 'addon',
    badge: 'Muestra',
    priceMonthly: 75,
    priceOneTime: 75,
    description: 'Anuncio visual dentro de nuestra edición mensual de La Guía Atlanta en visor 3D.',
    features: [
      'Diseño adaptado a página de revista',
      'Enlace directo a tu WhatsApp o web',
      'Visible todo el mes en el catálogo digital',
    ],
  },
  {
    id: 'addon-redes-express',
    name: 'Impulso Express en Redes + WhatsApp',
    category: 'addon',
    badge: 'Promo',
    priceMonthly: 35,
    priceOneTime: 35,
    description: 'Publicación promocional de tu negocio en historias y grupos locales de Atlanta.',
    features: [
      '1 post destacado + 3 historias',
      'Botón directo hacia tu WhatsApp',
      'Segmentado para comunidad hispana en GA',
    ],
  },
  {
    id: 'addon-flyer-pro',
    name: 'Diseño de Flyer / Arte Comercial',
    category: 'addon',
    badge: 'Nuevo',
    priceMonthly: 60,
    priceOneTime: 60,
    description: 'Creamos un flyer profesional listo para publicar en La Guía Atlanta y tus redes.',
    features: [
      'Entrega en alta calidad (PNG y PDF)',
      'Hasta 2 rondas de cambios incluidos',
      'Formato cuadrado y vertical para historias',
    ],
  },
];

export const ATLANTA_ORDER_ZONES = [
  'Atlanta Centro / Midtown',
  'Norcross / Peachtree Corners',
  'Duluth / Suwanee',
  'Marietta / Smyrna',
  'Lawrenceville / Gwinnett',
  'Roswell / Alpharetta',
  'Otra zona de Georgia',
];

export interface CartPackageItem {
  pkg: PackageItem;
  billing: PackageBilling;
  quantity: number;
}

export function getPackageUnitPrice(pkg: PackageItem, billing: PackageBilling): number {
  if (pkg.category === 'addon' || billing === 'one-time') {
    return pkg.priceOneTime ?? pkg.priceMonthly;
  }
  return billing === 'yearly' ? (pkg.priceYearly ?? pkg.priceMonthly) : pkg.priceMonthly;
}

export function buildWhatsAppOrderMessage(params: {
  items: CartPackageItem[];
  businessName: string;
  contactName: string;
  zone: string;
  notes: string;
}): string {
  const { items, businessName, contactName, zone, notes } = params;

  const lines: string[] = [
    '¡Hola! *La Guía Atlanta* 👋',
    'Quiero adquirir los siguientes paquetes para mi negocio:',
    '',
  ];

  let total = 0;

  items.forEach((item, index) => {
    const unitPrice = getPackageUnitPrice(item.pkg, item.billing);
    const subtotal = unitPrice * item.quantity;
    total += subtotal;

    const cycleLabel =
      item.pkg.category === 'addon' || item.billing === 'one-time'
        ? 'Pago único'
        : item.billing === 'yearly'
        ? 'Plan Anual (20% OFF)'
        : 'Plan Mensual';

    const unitSuffix =
      item.pkg.category === 'addon' || item.billing === 'one-time'
        ? 'c/u'
        : '/mes';

    lines.push(
      `*${index + 1}. ${item.pkg.name}*`,
      `   • Modalidad: ${cycleLabel}`,
      `   • Cantidad: ${item.quantity} × $${unitPrice}${unitSuffix} = *$${subtotal}*`
    );
  });

  lines.push('');
  lines.push(`💰 *Total estimado: $${total} USD*`);
  lines.push('');
  lines.push('📋 *Datos del comercio:*');
  if (businessName.trim()) lines.push(`• Negocio: ${businessName.trim()}`);
  if (contactName.trim()) lines.push(`• Contacto: ${contactName.trim()}`);
  if (zone.trim()) lines.push(`• Zona: ${zone.trim()}`);
  if (notes.trim()) lines.push(`• Notas: ${notes.trim()}`);
  if (!businessName.trim() && !contactName.trim()) {
    lines.push('• (Por completar en el chat)');
  }
  lines.push('');
  lines.push('¿Me confirman los pasos para activarlo? ¡Gracias!');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_ORDER_NUMBER}?text=${encodeURIComponent(message)}`;
}
