export type GalleryCategory =
  | 'corporate'
  | 'industrial'
  | 'hospitality'
  | 'healthcare'
  | 'school-sports'
  | 'branding';

export interface GalleryItem {
  id: number;
  code: string;
  src: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  tags: string[];
}

const CATEGORY_CYCLE: {
  category: GalleryCategory;
  label: string;
  titles: string[];
  tags: string[];
}[] = [
  {
    category: 'corporate',
    label: 'Corporate & Polos',
    titles: [
      'Executive Tailored Corporate Uniform',
      'Custom Embroidered Corporate Polo',
      'Bespoke Office & Front-Desk Attire',
      'Premium Pique Collar Team Shirt',
    ],
    tags: ['corporate', 'polo', 'embroidery', 'office'],
  },
  {
    category: 'industrial',
    label: 'Industrial & Safety',
    titles: [
      'Heavy-Duty Industrial Workwear',
      'High-Visibility Safety Coverall',
      'Reflective Factory & Site Uniform',
      'Reinforced Twill Cargo & Jacket',
    ],
    tags: ['industrial', 'safety', 'coverall', 'hi-vis'],
  },
  {
    category: 'hospitality',
    label: 'Hospitality & F&B',
    titles: [
      'Chef & Kitchen Brigade Uniform',
      'Hospitality Front-of-House Attire',
      'Custom Bistro Apron & Service Shirt',
      'Hotel Concierge & Steward Wear',
    ],
    tags: ['hospitality', 'chef', 'apron', 'hotel'],
  },
  {
    category: 'healthcare',
    label: 'Healthcare & Scrubs',
    titles: [
      'Antimicrobial Clinical Scrub Set',
      'Tailored Medical Lab Coat',
      '4-Way Stretch Nursing Uniform',
      'Hospital & Clinic Team Wear',
    ],
    tags: ['healthcare', 'scrubs', 'medical', 'clinic'],
  },
  {
    category: 'school-sports',
    label: 'School & Sports',
    titles: [
      'Custom School Uniform & Blazer',
      'Full-Color Sublimation Team Jersey',
      'Dri-Fit Athletic & PE Kit',
      'Academy Crest Embroidered Set',
    ],
    tags: ['school', 'sports', 'jersey', 'sublimation'],
  },
  {
    category: 'branding',
    label: 'Embroidery & Print',
    titles: [
      '3D Puff & Tajima Stitch Detail',
      'High-Definition DTF Garment Print',
      'Custom Woven Patch & Badge Work',
      'Precision Screen & Heat-Transfer Finish',
    ],
    tags: ['embroidery', 'dtf', 'print', 'branding'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = Array.from({ length: 77 }, (_, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, '0');
  const group = CATEGORY_CYCLE[idx % CATEGORY_CYCLE.length];
  const titleBase = group.titles[Math.floor(idx / CATEGORY_CYCLE.length) % group.titles.length];

  return {
    id: num,
    code: `US81-${padded}`,
    src: `/images/gallery/gallery-${padded}.jpeg`,
    title: `${titleBase} #${padded}`,
    category: group.category,
    categoryLabel: group.label,
    tags: [...group.tags, `us81-${padded}`, `#${padded}`],
  };
});

export const GALLERY_CATEGORIES: { id: 'all' | GalleryCategory | 'favorites'; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'corporate', label: 'Corporate & Polos' },
  { id: 'industrial', label: 'Industrial & Safety' },
  { id: 'hospitality', label: 'Hospitality & F&B' },
  { id: 'healthcare', label: 'Healthcare & Scrubs' },
  { id: 'school-sports', label: 'School & Sports' },
  { id: 'branding', label: 'Embroidery & Print' },
];

export interface GalleryCatalog {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  fileSize: string;
  pdfUrl: string;
  coverImage: string;
  badge: string;
}

export const GALLERY_CATALOGS: GalleryCatalog[] = [
  {
    id: 'cat-safety',
    title: 'Safety Wear Catalog — US81',
    subtitle: 'Industrial coveralls, FR workwear, high-visibility vests & certified PPE garments.',
    category: 'Industrial & Safety',
    fileSize: '8.6 MB',
    pdfUrl: '/catalogs/safety-wear-catalog-us81.pdf',
    coverImage: '/images/efzee/industrial-1.png',
    badge: 'Product Catalog',
  },
  {
    id: 'cat-healthcare',
    title: 'Healthcare Uniform Catalog 2024',
    subtitle: 'Antimicrobial scrubs, lab coats, nursing uniforms & 4-way stretch clinical apparel.',
    category: 'Healthcare',
    fileSize: '1.1 MB',
    pdfUrl: '/catalogs/healthcare-uniform-catalog-2024-us81.pdf',
    coverImage: '/images/efzee/health-1.png',
    badge: 'Medical Line',
  },
  {
    id: 'cat-winter',
    title: 'Winter Jacket Brochure — US81',
    subtitle: 'Fleece, bomber & waterproof corporate winter jackets engineered for UAE & GCC teams.',
    category: 'Winter Outerwear',
    fileSize: '3.3 MB',
    pdfUrl: '/catalogs/winter-jacket-brochure-us81.pdf',
    coverImage: '/images/efzee/feature-1.png',
    badge: 'Seasonal Brochure',
  },
  {
    id: 'cat-us81-profile',
    title: 'Uniform Studio 81 — Brand Profile',
    subtitle: 'Complete capabilities overview, custom branding methods, and enterprise solutions.',
    category: 'Company Profile',
    fileSize: '3.0 MB',
    pdfUrl: '/catalogs/uniform-studio-81-profile.pdf',
    coverImage: '/images/efzee/showroom-team.jpg',
    badge: 'Studio Profile',
  },
  {
    id: 'cat-efzee-us81',
    title: 'EFZEE × US81 Master Profile',
    subtitle: 'Comprehensive 35+ year manufacturing portfolio, machinery, and GCC client showcase.',
    category: 'Master Portfolio',
    fileSize: '29.2 MB',
    pdfUrl: '/catalogs/efzee-us81-profile.pdf',
    coverImage: '/images/efzee/hero-1.jpg',
    badge: 'Full Portfolio',
  },
  {
    id: 'cat-efzee-tailoring',
    title: 'EFZEE Fashion Tailoring Profile',
    subtitle: 'Bespoke corporate suiting, hospitality uniforms & Ajman production facility profile.',
    category: 'Tailoring Profile',
    fileSize: '7.3 MB',
    pdfUrl: '/catalogs/efzee-fashion-tailoring-profile.pdf',
    coverImage: '/images/efzee/hospitality-1.png',
    badge: 'Factory Profile',
  },
  {
    id: 'cat-efzee-brochure',
    title: 'EFZEE Classic Corporate Brochure',
    subtitle: 'Signature uniform collections, polo programs, and promotional apparel archive.',
    category: 'Corporate Brochure',
    fileSize: '5.6 MB',
    pdfUrl: '/catalogs/efzee-brochure.pdf',
    coverImage: '/images/efzee/hero-3.jpg',
    badge: 'Archive Brochure',
  },
];
