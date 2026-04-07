export interface Product {
  id: string
  name: string
  category: string
  price: number
  description: string
  shortDescription: string
  ingredients: string[]
  skinTypes: string[]
  images: string[]
  featured: boolean
  badge?: string
}

export const CATEGORIES = [
  { id: 'limpiadores', label: 'Limpiadores', icon: '🫧', description: 'Limpieza profunda sin resecar' },
  { id: 'hidratantes', label: 'Hidratantes', icon: '💧', description: 'Hidratación intensa y duradera' },
  { id: 'serums', label: 'Sérums', icon: '✨', description: 'Activos concentrados de alto rendimiento' },
  { id: 'protectores', label: 'Protectores Solares', icon: '☀️', description: 'Protección UV de amplio espectro' },
  { id: 'kits', label: 'Kits', icon: '🎁', description: 'Rutinas completas a mejor precio' },
  { id: 'corporales', label: 'Corporales', icon: '🌿', description: 'Cuidado integral para todo el cuerpo' },
  { id: 'maquillaje', label: 'Maquillaje', icon: '💄', description: 'Maquillaje que también cuida tu piel' },
]

export const products: Product[] = [
  // Limpiadores
  {
    id: 'gel-limpiador-hialuronico',
    name: 'Gel Limpiador Ácido Hialurónico',
    category: 'limpiadores',
    price: 68000,
    shortDescription: 'Limpieza suave que hidrata mientras limpia. Formula con ácido hialurónico al 1%.',
    description: 'Nuestro gel limpiador de ácido hialurónico elimina impurezas y maquillaje sin comprometer la barrera hidrolipídica de tu piel. Formulado con ácido hialurónico al 1% para mantener la hidratación durante la limpieza. Apto para uso mañana y noche.',
    ingredients: ['Ácido Hialurónico 1%', 'Aloe Vera', 'Glicerina', 'Pantenol'],
    skinTypes: ['normal', 'seca', 'sensible'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Gel+Limpiador',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Textura',
      'https://placehold.co/600x600/8A9E7B/FAF8F4?text=Ingredientes',
    ],
    featured: true,
    badge: 'Más Vendido',
  },
  {
    id: 'espuma-limpiadora-vitamina-c',
    name: 'Espuma Limpiadora Vitamina C',
    category: 'limpiadores',
    price: 72000,
    shortDescription: 'Espuma suave que ilumina con vitamina C estabilizada al 5%.',
    description: 'Esta espuma limpiadora combina la acción purificante con el poder iluminador de la vitamina C estabilizada. Retira eficazmente el exceso de sebo y las impurezas, dejando la piel limpia, fresca y con un tono más uniforme.',
    ingredients: ['Vitamina C Estabilizada 5%', 'Extracto de Naranja', 'Ácido Cítrico', 'Glicerina'],
    skinTypes: ['mixta', 'grasa', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Espuma+Vit+C',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Aplicación',
    ],
    featured: false,
  },
  {
    id: 'aceite-limpiador-rosa',
    name: 'Aceite Limpiador de Rosa Mosqueta',
    category: 'limpiadores',
    price: 85000,
    shortDescription: 'Método de doble limpieza con aceite de rosa mosqueta puro para disolver el maquillaje.',
    description: 'El primer paso de una doble limpieza efectiva. Este aceite limpiador disuelve maquillaje, protector solar y exceso de sebo sin irritar. El aceite de rosa mosqueta nutre mientras limpia, dejando la piel suave y radiante.',
    ingredients: ['Aceite de Rosa Mosqueta', 'Aceite de Jojoba', 'Vitamina E', 'Extracto de Lavanda'],
    skinTypes: ['seca', 'normal', 'madura'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Aceite+Limpiador',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Rosa+Mosqueta',
    ],
    featured: false,
  },

  // Hidratantes
  {
    id: 'crema-hidratante-ceramidas',
    name: 'Crema Hidratante con Ceramidas',
    category: 'hidratantes',
    price: 95000,
    shortDescription: 'Hidratación de 72 horas con complejo de ceramidas que repara la barrera cutánea.',
    description: 'Nuestra crema hidratante con ceramidas refuerza y repara la barrera cutánea mientras proporciona hidratación de larga duración. El complejo de ceramidas imita la estructura natural de la piel para una hidratación profunda y duradera hasta 72 horas.',
    ingredients: ['Ceramidas NP, AP, EOP', 'Ácido Hialurónico', 'Escualano', 'Mantequilla de Karité'],
    skinTypes: ['seca', 'sensible', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Crema+Ceramidas',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Textura+Rica',
      'https://placehold.co/600x600/8A9E7B/FAF8F4?text=Aplicación',
    ],
    featured: true,
    badge: 'Nuevo',
  },
  {
    id: 'gel-hidratante-niacinamida',
    name: 'Gel Hidratante Niacinamida 10%',
    category: 'hidratantes',
    price: 88000,
    shortDescription: 'Hidratante ligero con niacinamida al 10% para poros minimizados y tono uniforme.',
    description: 'Fórmula en gel ultraligera ideal para pieles grasas y mixtas. La niacinamida al 10% minimiza poros, controla el sebo y unifica el tono, mientras que la glicerina asegura una hidratación sin residuo graso.',
    ingredients: ['Niacinamida 10%', 'Zinc PCA', 'Glicerina', 'Ácido Hialurónico'],
    skinTypes: ['grasa', 'mixta', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Gel+Niacinamida',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Textura+Gel',
    ],
    featured: false,
  },
  {
    id: 'balsamo-hidratante-nocturno',
    name: 'Bálsamo Hidratante Nocturno',
    category: 'hidratantes',
    price: 112000,
    shortDescription: 'Tratamiento intensivo nocturno que regenera mientras duermes.',
    description: 'Aprecha las horas de sueño con este bálsamo reparador intensivo. Su fórmula rica en escualano, mantequilla de karité y extracto de rosa regenera y nutre profundamente la piel durante la noche, despertando con una piel visiblemente transformada.',
    ingredients: ['Escualano', 'Mantequilla de Karité', 'Extracto de Rosa', 'Retinol 0.03%', 'Pantenol'],
    skinTypes: ['seca', 'madura', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Bálsamo+Noche',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Noche',
    ],
    featured: true,
    badge: 'Bestseller',
  },

  // Sérums
  {
    id: 'serum-vitamina-c-15',
    name: 'Sérum Vitamina C 15%',
    category: 'serums',
    price: 135000,
    shortDescription: 'Sérum antioxidante con vitamina C al 15% para piel más luminosa y uniforme.',
    description: 'Nuestro sérum de vitamina C concentrada combate los radicales libres, unifica el tono y estimula la producción de colágeno. La vitamina C estabilizada al 15% junto con vitamina E y ácido ferúlico actúan sinérgicamente para máxima eficacia antioxidante.',
    ingredients: ['Vitamina C 15%', 'Vitamina E', 'Ácido Ferúlico', 'Ácido Hialurónico', 'Niacinamida 3%'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Sérum+Vit+C',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Gotero',
      'https://placehold.co/600x600/8A9E7B/FAF8F4?text=Textura',
    ],
    featured: true,
    badge: 'Más Vendido',
  },
  {
    id: 'serum-retinol-0-5',
    name: 'Sérum Retinol 0.5%',
    category: 'serums',
    price: 145000,
    shortDescription: 'Tratamiento antiedad con retinol al 0.5% para reducir líneas y mejorar textura.',
    description: 'El retinol es el ingrediente antiedad más respaldado por la ciencia. Nuestra fórmula encapsulada al 0.5% libera gradualmente el activo para minimizar la irritación, mientras mejora la textura, reduce líneas finas y estimula la renovación celular.',
    ingredients: ['Retinol Encapsulado 0.5%', 'Escualano', 'Ceramidas', 'Pantenol', 'Niacinamida 5%'],
    skinTypes: ['normal', 'madura', 'mixta'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Sérum+Retinol',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Antiedad',
    ],
    featured: false,
  },
  {
    id: 'serum-acido-hialuronico',
    name: 'Sérum Ácido Hialurónico Triple Peso',
    category: 'serums',
    price: 118000,
    shortDescription: 'Triple peso molecular de ácido hialurónico para hidratación en todas las capas.',
    description: 'Este sérum revolucionario combina tres pesos moleculares de ácido hialurónico para actuar en diferentes capas de la piel: el de alto peso hidrata la superficie, el de peso medio penetra más profundo, y el de bajo peso alcanza las capas más internas.',
    ingredients: ['Ácido Hialurónico Alto Peso', 'Ácido Hialurónico Medio Peso', 'Ácido Hialurónico Bajo Peso', 'Glicerina', 'Alantolna'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Sérum+HA',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Hidratación',
      'https://placehold.co/600x600/8A9E7B/FAF8F4?text=Triple+HA',
    ],
    featured: true,
    badge: 'Nuevo',
  },

  // Protectores Solares
  {
    id: 'protector-spf50-ligero',
    name: 'Protector Solar SPF 50+ Ligero',
    category: 'protectores',
    price: 82000,
    shortDescription: 'Protección solar SPF 50+ con acabado matificante invisible. Ideal como base.',
    description: 'Protección solar de amplio espectro UVA/UVB con SPF 50+. Su fórmula ultraligera no deja residuo blanco ni sensación grasa. Actúa también como primer para maquillaje. Con niacinamida para controlar el sebo durante todo el día.',
    ingredients: ['Filtros UV Modernos', 'Niacinamida 5%', 'Ácido Hialurónico', 'Silicona Mate', 'Extracto de Té Verde'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=SPF+50+Ligero',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Sin+Residuo',
    ],
    featured: true,
    badge: 'Esencial',
  },
  {
    id: 'protector-spf50-tono',
    name: 'Protector Solar con Tono SPF 50',
    category: 'protectores',
    price: 92000,
    shortDescription: 'Protección solar con tono unificador que cubre imperfecciones naturalmente.',
    description: 'El protector solar perfecto para salir sin maquillaje. Combina protección SPF 50 de amplio espectro con un tono unificador adaptable que difumina imperfecciones y unifica el tono sin efecto máscara.',
    ingredients: ['Filtros UV Modernos', 'Óxido de Hierro', 'Ácido Hialurónico', 'Vitamina E', 'Extracto de Centella'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=SPF+con+Tono',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Tono+Natural',
    ],
    featured: false,
  },

  // Kits
  {
    id: 'kit-rutina-basica',
    name: 'Kit Rutina Básica (4 pasos)',
    category: 'kits',
    price: 220000,
    shortDescription: 'Todo lo que necesitas para empezar tu rutina: limpiador, sérum, hidratante y protector.',
    description: 'El kit perfecto para principiantes o quien quiera simplificar. Incluye nuestro Gel Limpiador, Sérum de Ácido Hialurónico, Crema Hidratante con Ceramidas y Protector Solar SPF 50+. Ahorra $48.000 vs. compra individual.',
    ingredients: [],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Kit+Básico',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=4+Productos',
    ],
    featured: true,
    badge: 'Ahorra 18%',
  },
  {
    id: 'kit-antiedad',
    name: 'Kit Anti-Edad Premium',
    category: 'kits',
    price: 310000,
    shortDescription: 'Kit completo antiedad con vitamina C, retinol y crema reparadora nocturna.',
    description: 'Combate los signos del envejecimiento con nuestro kit antiedad premium. Incluye Sérum Vitamina C 15%, Sérum Retinol 0.5% y Bálsamo Nocturno. Una rutina AM/PM completa para piel más joven y luminosa. Ahorra $70.000.',
    ingredients: [],
    skinTypes: ['madura', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Kit+Anti-Edad',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Premium',
    ],
    featured: false,
    badge: 'Premium',
  },

  // Corporales
  {
    id: 'crema-corporal-mantequilla',
    name: 'Crema Corporal Mantequilla de Karité',
    category: 'corporales',
    price: 78000,
    shortDescription: 'Hidratación intensa corporal con mantequilla de karité pura y aceite de argán.',
    description: 'Rica crema corporal con mantequilla de karité sin refinar y aceite de argán para una hidratación profunda y duradera. Absorción rápida sin residuo grasoso. Fragancia suave a vainilla y cacao.',
    ingredients: ['Mantequilla de Karité Sin Refinar', 'Aceite de Argán', 'Vitamina E', 'Aceite de Coco', 'Extracto de Vainilla'],
    skinTypes: ['seca', 'normal'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Crema+Corporal',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Karité',
    ],
    featured: false,
  },
  {
    id: 'exfoliante-corporal-azucar',
    name: 'Exfoliante Corporal de Azúcar y Rosa',
    category: 'corporales',
    price: 65000,
    shortDescription: 'Exfoliante suave de azúcar con aceite de rosa mosqueta para piel satinada.',
    description: 'Exfoliante físico suave que elimina células muertas mientras el aceite de rosa mosqueta nutre e hidrata. Deja la piel increíblemente suave, radiante y preparada para absorber mejor los productos hidratantes.',
    ingredients: ['Azúcar de Caña', 'Aceite de Rosa Mosqueta', 'Aceite de Jojoba', 'Extracto de Rosa', 'Vitamina E'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Exfoliante+Rosa',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=Azúcar',
    ],
    featured: false,
  },

  // Maquillaje
  {
    id: 'bb-cream-spf30',
    name: 'BB Cream SPF 30 con Skincare',
    category: 'maquillaje',
    price: 98000,
    shortDescription: 'BB cream todo en uno: hidratante, corrector y protector solar en un solo producto.',
    description: 'La BB Cream que cuida tu piel mientras te maquillas. Cobertura ligera a media buildable con SPF 30, ácido hialurónico y extracto de centella asiática. 3 tonos adaptables: Light, Medium, Tan.',
    ingredients: ['Ácido Hialurónico', 'Extracto de Centella', 'SPF 30', 'Vitamina E', 'Zinc PCA'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=BB+Cream',
      'https://placehold.co/600x600/E8B4A0/2C2422?text=3+Tonos',
    ],
    featured: true,
    badge: 'Nuevo',
  },
  {
    id: 'balsamo-labial-rosa',
    name: 'Bálsamo Labial Rosa Mosqueta',
    category: 'maquillaje',
    price: 38000,
    shortDescription: 'Labios hidratados y con brillo natural gracias al aceite de rosa mosqueta.',
    description: 'Bálsamo labial nutritivo con aceite de rosa mosqueta puro y mantequilla de karité. Suaviza, hidrata y da un tono levemente rosado natural. Sin fragancia sintética, apto para pieles sensibles.',
    ingredients: ['Aceite de Rosa Mosqueta', 'Mantequilla de Karité', 'Vitamina E', 'Cera de Abeja'],
    skinTypes: ['todos'],
    images: [
      'https://placehold.co/600x600/F8F3EC/C4735A?text=Bálsamo+Labial',
    ],
    featured: false,
  },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export const WHATSAPP_NUMBER = '573044469658'

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppLink(product: Product): string {
  const message = `¡Hola! Me interesa el producto *${product.name}* (${formatPrice(product.price)}). ¿Podrían darme más información sobre disponibilidad y envío? 🌿`
  return buildWhatsAppLink(message)
}
