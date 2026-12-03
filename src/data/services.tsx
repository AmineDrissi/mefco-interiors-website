import type { ReactNode } from 'react';

export interface Service {
  code: string;
  title: string;
  titleEm: string;
  desc: string;
  glyph: ReactNode;
  /** Hex colors for the material swatch chips in the card header. */
  materials: string[];
  /** Spoken material vocabulary shown below the title. */
  materialNames: string;
}

export const SERVICES: Service[] = [
  {
    code: '01',
    title: 'Hospitality',
    titleEm: 'Interiors',
    materials: ['#C9A86A', '#D9C8A8', '#8C6242'],
    materialNames: 'Brass · Travertine · Cane',
    desc:
      "Restaurants, lounges, hotels & cafés where the room itself is the brand. Award-winning design that finely tunes a client's ideation into a coherent guest experience.",
    glyph: (
      <svg viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.8" />
        <path d="M20 100 L180 100 M100 20 L100 180" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    code: '02',
    title: 'Retail',
    titleEm: 'Build-outs',
    materials: ['#E8DECA', '#8E8478', '#3A332C'],
    materialNames: 'Bone plaster · Brushed steel · Ink wood',
    desc:
      'Stores designed as media. We translate brand essence into a spatial language — fixtures, lighting, finishes — so every visit reinforces the proposition.',
    glyph: (
      <svg viewBox="0 0 200 200" fill="none">
        <path d="M30 50 L170 50 L170 170 L30 170 Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M30 80 L170 80" stroke="currentColor" strokeWidth="0.6" />
        <path d="M60 80 L60 170 M100 80 L100 170 M140 80 L140 170" stroke="currentColor" strokeWidth="0.5" />
        <rect x="55" y="120" width="10" height="40" stroke="currentColor" strokeWidth="0.6" />
        <rect x="135" y="100" width="10" height="20" stroke="currentColor" strokeWidth="0.6" />
      </svg>
    ),
  },
  {
    code: '03',
    title: 'Office',
    titleEm: 'Fit-out',
    materials: ['#3F3A33', '#A89C84', '#4D5B4A'],
    materialNames: 'Smoked oak · Linen · Sage felt',
    desc:
      'Workplaces that hold the air of how you act — sophisticated and classy, or dynamic and colour-led. Turnkey solutions for headquarters and growing teams.',
    glyph: (
      <svg viewBox="0 0 200 200" fill="none">
        <rect x="30" y="40" width="140" height="120" stroke="currentColor" strokeWidth="0.8" />
        <line x1="30" y1="70" x2="170" y2="70" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="100" x2="170" y2="100" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="130" x2="170" y2="130" stroke="currentColor" strokeWidth="0.5" />
        <line x1="70" y1="40" x2="70" y2="160" stroke="currentColor" strokeWidth="0.5" />
        <line x1="100" y1="40" x2="100" y2="160" stroke="currentColor" strokeWidth="0.5" />
        <line x1="130" y1="40" x2="130" y2="160" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    code: '04',
    title: 'Kitchen',
    titleEm: 'Interiors',
    materials: ['#5C3F28', '#E8DDC8', '#9C6E3D'],
    materialNames: 'Walnut · Calacatta · Antique bronze',
    desc:
      'Italian and German cabinetry, bespoke fabrication, premium surfaces. Every kitchen sized to the millimetre — and the way you cook.',
    glyph: (
      <svg viewBox="0 0 200 200" fill="none">
        <rect x="30" y="60" width="60" height="50" stroke="currentColor" strokeWidth="0.8" />
        <rect x="100" y="60" width="70" height="50" stroke="currentColor" strokeWidth="0.8" />
        <rect x="30" y="120" width="140" height="40" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="60" cy="140" r="6" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="100" cy="140" r="6" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="140" cy="140" r="6" stroke="currentColor" strokeWidth="0.6" />
        <line x1="30" y1="80" x2="90" y2="80" stroke="currentColor" strokeWidth="0.4" />
        <line x1="100" y1="80" x2="170" y2="80" stroke="currentColor" strokeWidth="0.4" />
      </svg>
    ),
  },
];

export interface ProcessStep {
  n: string;
  title: string;
  desc: string;
  micro: Array<[string, string]>;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: 'I',
    title: 'Discuss & Design',
    desc: 'We listen first. Requirements, likes, dislikes, budgets — translated into a free design proposal, then value-engineered by our cost team.',
    micro: [
      ['BRIEF', 'Site walk, brand audit, lifestyle interview'],
      ['CONCEPT', 'Moodboards, 3D renders, material schedule'],
      ['BUDGET', 'Value engineering across spec and supplier'],
    ],
  },
  {
    n: 'II',
    title: 'Site Execution',
    desc: 'In-house joinery, MEP and civil teams deliver to a precise schedule. Bespoke custom-made work, end-to-end accountability.',
    micro: [
      ['JOINERY', 'Custom cabinetry from our Dubai workshop'],
      ['MEP', 'Mechanical, electrical, plumbing — owned'],
      ['CIVIL', 'Walls, screeds, finishes — owned'],
    ],
  },
  {
    n: 'III',
    title: 'Key Handover',
    desc: 'Snag-free handover. You sit back; we walk you through every system, every warranty, every after-care path.',
    micro: [
      ['SNAG', 'Defect-free completion in one pass'],
      ['WALK-THRU', 'Full systems training, manuals delivered'],
      ['AFTER-CARE', 'One year of dedicated support included'],
    ],
  },
];

export type WorkMood = 'hospitality' | 'office' | 'retail' | 'kitchen';

export interface WorkItem {
  n: string;
  title: string;
  cat: string;
  year: string;
  /** Visual mood — used for accent treatment + scrim tint. */
  mood: WorkMood;
  /** Short caption shown inside the hover preview. */
  caption: string;
  /** Path to the project photograph (relative to /public). */
  image: string;
}

export const WORKS: WorkItem[] = [
  {
    n: '01',
    title: 'The Pearl Hotel · Lobby & Lounge',
    cat: 'Hospitality',
    year: '2024',
    mood: 'hospitality',
    caption: 'Warm brass · travertine · 940 m²',
    image: '/img/work/01-pearl.webp',
  },
  {
    n: '02',
    title: 'Sentinel HQ · Floor 14',
    cat: 'Office',
    year: '2024',
    mood: 'office',
    caption: 'Smoked oak · linen · open-plan 38 desks',
    image: '/img/work/02-sentinel.webp',
  },
  {
    n: '03',
    title: 'Maison Lumière · Flagship Boutique',
    cat: 'Retail',
    year: '2023',
    mood: 'retail',
    caption: 'Bone plaster · brushed steel · 220 m²',
    image: '/img/work/03-maison.webp',
  },
  {
    n: '04',
    title: 'Villa Khalifa · Italian Open Kitchen',
    cat: 'Kitchen',
    year: '2023',
    mood: 'kitchen',
    caption: 'Walnut · marble island · Pietra Cardosa',
    image: '/img/work/04-villa.webp',
  },
  {
    n: '05',
    title: 'Aurelia Café · Marina Walk',
    cat: 'Hospitality',
    year: '2023',
    mood: 'hospitality',
    caption: 'Terracotta · cane · 60 covers',
    image: '/img/work/05-aurelia.webp',
  },
  {
    n: '06',
    title: 'Al Reem Tower · Penthouse Kitchen',
    cat: 'Kitchen',
    year: '2022',
    mood: 'kitchen',
    caption: 'Burnt oak · Calacatta Viola · German hardware',
    image: '/img/work/06-reem.webp',
  },
  {
    n: '07',
    title: 'Helios Aviation · Executive Suite',
    cat: 'Office',
    year: '2022',
    mood: 'office',
    caption: 'Charcoal felt · ribbed glass · CEO floor',
    image: '/img/work/07-helios.webp',
  },
  {
    n: '08',
    title: 'Atelier Noir · Concept Store',
    cat: 'Retail',
    year: '2022',
    mood: 'retail',
    caption: 'Blackened plaster · cast brass · 180 m²',
    image: '/img/work/08-atelier.webp',
  },
];

export interface Testimonial {
  quote: string;
  who: string;
  role: string;
  org: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Their professionalism and meticulous craftsmanship made us trust MEFCO as our interior design partner — the collaborative approach and outstanding customer service stood out from the first walk-through.',
    who: 'Ajaz Ali Sayed',
    role: 'After-Sales Manager',
    org: 'Al Rostamani Trading Co. LLC',
  },
  {
    quote:
      'Deep understanding of local design trends and seamless project management — a strong network of vendors and artisans that consistently delivers.',
    who: 'Mohammad Imran Ul Haque',
    role: 'Projects Manager',
    org: 'Al Ahli Holding Group',
  },
  {
    quote:
      'Reliable, professional, and remarkably creative. Their team left us confident throughout, and the finished space speaks for itself.',
    who: 'Shahzad Ali',
    role: 'Director, Retail',
    org: 'Bin Dhaher Investments',
  },
  {
    quote:
      'Attentive, trustworthy services that consistently exceed expectations — a stellar reputation, well earned among the engineering side too.',
    who: 'Ajay Naik',
    role: 'Chief Engineer',
    org: 'ITC Gardenia',
  },
  {
    quote:
      'Attention to detail and seamless execution. Personalised, innovative solutions brought to life with quiet competence.',
    who: 'Hero Ikeda',
    role: 'Senior Manager',
    org: 'Sony Middle East',
  },
];
