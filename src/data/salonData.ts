export type BranchId = 'khairtabad' | 'banjara-hills';

export type ServiceCategory = 'Hair' | 'Beauty' | 'Other';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
}

export interface BranchInfo {
  id: BranchId;
  area: string;
  businessName: string;
  label: string;
  address: string;
  phoneDisplay: string;
  phoneDigits: string; // E.164 digits without '+'
  telHref: string;
  googleRating: string;
  googleReviewCount: number;
  hoursDisplay: string;
  hoursNote: string;
  instagramUrl?: string;
  instagramHandle?: string;
  googleMapsUrl: string;
  /**
   * Reserved for a future owner-verified booking platform URL.
   * Keep null until officially verified by HBH Unisex Salon.
   */
  verifiedBookingUrl: string | null;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  detail: string;
  aspect: 'wide' | 'portrait' | 'landscape';
}

export const BRAND_ASSETS = {
  logoOriginal: '/assets/hbh/hbh-logo.png',
  logoEmblem: '/assets/hbh/hbh-emblem.png',
  heroWide: '/assets/hbh/salon-main-floor.jpg',
  heroDetail: '/assets/hbh/salon-detail-mirrors.jpg',
  mirrorsWash: '/assets/hbh/salon-mirrors-wash.jpg',
  lounge: '/assets/hbh/salon-lounge.jpg',
  stylingDetail: '/assets/hbh/salon-detail-styling.jpg',
  brandWallDetail: '/assets/hbh/salon-detail-brand.jpg',
} as const;

export const BRAND_COPY = {
  name: 'HBH Unisex Salon',
  description:
    'HBH Unisex Salon brings professional hair, beauty and salon services together, with branches in Khairtabad and Banjara Hills, Hyderabad.',
  experienceNote:
    'The Khairtabad branch Instagram profile notes 15 years of experience in hair, skin and beauty services. Shared here as a business-provided statement.',
} as const;

export const BRANCHES: BranchInfo[] = [
  {
    id: 'khairtabad',
    area: 'Khairtabad',
    businessName: 'HBH Unisex Salon',
    label: 'Branch 01',
    address:
      'Manappuram Gold, beside, Chintal Basti Main Road, Anand Nagar Colony, Khairtabad, Hyderabad, Telangana 500004.',
    phoneDisplay: '089683 61526',
    phoneDigits: '918968361526',
    telHref: 'tel:+918968361526',
    googleRating: '4.8',
    googleReviewCount: 143,
    hoursDisplay: 'Closes 9:00 PM',
    hoursNote: 'Listed closing time. Call to confirm opening hours.',
    instagramUrl: 'https://www.instagram.com/hbhunisexsalonkhairtabad/',
    instagramHandle: '@hbhunisexsalonkhairtabad',
    googleMapsUrl:
      'https://maps.google.com/maps?sca_esv=2b8f598250b9392b&udm&fvr=1&pvq=Cg0vZy8xMXhyeHBzcDJkIiMKHUhCSCB1bmlzZXggc2Fsb24gYWxsIGJyYW5jaGVzEAIYA4kB6q1_iF-wO1c&lqi=Ch1IQkggdW5pc2V4IHNhbG9uIGFsbCBicmFuY2hlc0jMqPHK37yAgAhaLxAAEAEQAhADEAQYABgBGAIiHWhiaCB1bmlzZXggc2Fsb24gYWxsIGJyYW5jaGVzkgESdW5pc2V4X2hhaXJkcmVzc2Vy&vet=10CAAQoqAOahcKEwio1Ye7-OiYAxUAAAAAHQAAAAAQFA..i&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3bcb9764e4d709b1:0x573bb05f887fadea',
    verifiedBookingUrl: null,
  },
  {
    id: 'banjara-hills',
    area: 'Banjara Hills',
    businessName: 'HBH Unisex Salon',
    label: 'Branch 02',
    address:
      "2nd Floor, Owner's Pride Building, Road No. 12, Sri Ram Nagar Road, Banjara Hills, Hyderabad, Telangana 500028.",
    phoneDisplay: '070133 35285',
    phoneDigits: '917013335285',
    telHref: 'tel:+917013335285',
    googleRating: '5.0',
    googleReviewCount: 56,
    hoursDisplay: 'Call for hours',
    hoursNote: 'Contact the Banjara Hills branch directly for current timings.',
    googleMapsUrl:
      'https://maps.google.com/maps?sca_esv=2b8f598250b9392b&udm&fvr=1&pvq=Cg0vZy8xMXlyX2J4NXBiIiMKHUhCSCB1bmlzZXggc2Fsb24gYWxsIGJyYW5jaGVzEAIYA4kBx-pTDL2jxG4&lqi=Ch1IQkggdW5pc2V4IHNhbG9uIGFsbCBicmFuY2hlc0iqrbj1372AgAhaLxAAEAEQAhADEAQYABgBGAIiHWhiaCB1bmlzZXggc2Fsb24gYWxsIGJyYW5jaGVzkgESdW5pc2V4X2hhaXJkcmVzc2Vy&vet=10CAAQoqAOahcKEwio1Ye7-OiYAxUAAAAAHQAAAAAQCw..i&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3bcb972c70b79877:0x6ec4a3bd0c53eac7',
    verifiedBookingUrl: null,
  },
];

export const SERVICES: SalonService[] = [
  // Hair
  { id: 'haircuts', name: 'Haircuts', category: 'Hair' },
  { id: 'hairstyling', name: 'Hairstyling', category: 'Hair' },
  { id: 'hair-colouring', name: 'Hair colouring', category: 'Hair' },
  { id: 'balayage', name: 'Balayage', category: 'Hair' },
  { id: 'hair-highlighting', name: 'Hair highlighting', category: 'Hair' },
  { id: 'ombre-hair-colour', name: 'Ombre hair colour', category: 'Hair' },
  { id: 'blow-dry', name: 'Blow-dry', category: 'Hair' },
  { id: 'curly-hair-services', name: 'Curly hair services', category: 'Hair' },
  { id: 'braiding', name: 'Braiding', category: 'Hair' },
  { id: 'dreadlocks', name: 'Dreadlocks', category: 'Hair' },
  { id: 'hair-extensions', name: 'Hair extensions', category: 'Hair' },
  { id: 'hair-treatments', name: 'Hair treatments', category: 'Hair' },
  { id: 'keratin-treatments', name: 'Keratin treatments', category: 'Hair' },
  { id: 'shampoo-and-conditioning', name: 'Shampoo and conditioning', category: 'Hair' },
  { id: 'hair-regrowth-services', name: 'Hair regrowth services', category: 'Hair' },
  // Beauty
  { id: 'body-waxing', name: 'Body waxing', category: 'Beauty' },
  { id: 'make-up-services', name: 'Make-up services', category: 'Beauty' },
  { id: 'bridal-services', name: 'Bridal services', category: 'Beauty' },
  { id: 'bridal-hairstyling', name: 'Bridal hairstyling', category: 'Beauty' },
  // Other
  { id: 'childrens-haircuts', name: "Children's haircuts", category: 'Other' },
];

export const SERVICE_CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Hair',
  'Beauty',
  'Other',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-styling-floor',
    src: BRAND_ASSETS.heroWide,
    alt: 'HBH Unisex Salon main floor with black leather styling chairs, marble walls, crystal chandelier, reception desk, and lounge seating.',
    caption: 'The Main Salon Floor',
    detail: 'Styling stations, chandelier lighting, marble-finished walls, and reception.',
    aspect: 'wide',
  },
  {
    id: 'mirrors-wash-perspective',
    src: BRAND_ASSETS.mirrorsWash,
    alt: 'Interior view of HBH Unisex Salon from the black-and-gold wash chair looking toward the illuminated mirrors and styling stations.',
    caption: 'Mirrors & Wash Station',
    detail: 'Backlit full-length mirrors lined alongside the black-and-gold shampoo lounge.',
    aspect: 'landscape',
  },
  {
    id: 'lounge-and-reception',
    src: BRAND_ASSETS.lounge,
    alt: 'Waiting lounge seating beside the black marble reception counter, treatment equipment, and HBH branded wall.',
    caption: 'Reception & Waiting Lounge',
    detail: 'Dedicated client seating and treatment equipment beside the reception desk.',
    aspect: 'landscape',
  },
  {
    id: 'illuminated-mirror-detail',
    src: BRAND_ASSETS.heroDetail,
    alt: 'Detail view of warm-lit vertical mirrors, styling chairs, and black-and-gold shampoo chair inside HBH Unisex Salon.',
    caption: 'Station Lighting Detail',
    detail: 'Warm backlit framing mirrors and gold-accented seating.',
    aspect: 'portrait',
  },
  {
    id: 'styling-chairs-detail',
    src: BRAND_ASSETS.stylingDetail,
    alt: 'Close view of the black leather styling chairs with metallic armrests and the HBH branded backdrop inside the salon.',
    caption: 'Styling Chairs & Studio Floor',
    detail: 'Padded leather stations facing the studio backdrop and treatment zone.',
    aspect: 'portrait',
  },
  {
    id: 'brand-wall-detail',
    src: BRAND_ASSETS.brandWallDetail,
    alt: 'Close view of the checkered HBH Unisex Salon branded wall next to the client lounge chair and hair steamer.',
    caption: 'HBH Brand Wall & Care Zone',
    detail: 'Signature checkered HBH wall paired with hair steam equipment.',
    aspect: 'portrait',
  },
];

export interface EnquiryPayload {
  branch: BranchInfo;
  name: string;
  phone: string;
  service: string;
  preferredTime?: string;
  notes?: string;
}

export function formatEnquiryMessage(payload: EnquiryPayload): string {
  const lines = [
    `Hello HBH Unisex Salon (${payload.branch.area}),`,
    '',
    'I would like to enquire about pricing and availability.',
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Service: ${payload.service || 'General enquiry'}`,
  ];

  if (payload.preferredTime?.trim()) {
    lines.push(`Preferred time: ${payload.preferredTime.trim()}`);
  }
  if (payload.notes?.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  lines.push('', 'Please let me know what works. Thank you.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const base = `https://wa.me/${phoneDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getBranchById(id: BranchId): BranchInfo {
  return BRANCHES.find((b) => b.id === id) ?? BRANCHES[0];
}
