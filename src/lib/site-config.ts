export const SITE_CONFIG = {
  name: "Kradha Security & Housekeeping Services",
  shortName: "Kradha Security",
  monogram: "K",
  tagline: "Disciplined Protection. Spotless Spaces.",
  description:
    "Professional security guard services and industrial & commercial housekeeping manpower across Kanpur, Uttar Pradesh. Verified personnel, 24/7 operational supervision, and rapid deployment.",
  city: "Kanpur",
  state: "Uttar Pradesh",
  country: "India",
  pincode: "208001",
  addressLine1: "Near Bada Chauraha Metro Station",
  addressLine2: "Kotwali, Kanpur Nagar, Uttar Pradesh 208001, India",
  fullAddress:
    "Near Bada Chauraha Metro Station, Kotwali, Kanpur, Uttar Pradesh 208001, India",
  landmark: "Adjacent to Bada Chauraha Metro Station (Orange Line), near Z Square Mall",
  coordinates: {
    lat: 26.47232,
    lng: 80.35125,
  },
  officeHours: "Mon – Sat: 9:00 AM – 7:00 PM | Dispatch Desk: 24×7",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 83185 52847",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_COMPANY_PHONE || "+918318552847").replace(/[^\d+]/g, "")}`,
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918318552847").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "kfmsservice@gmail.com",
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  owner: {
    name: "Abhishek Tiwari",
    designation: "Founder & Owner",
    company: "Kradha Security & Housekeeping Services",
    location: "Kanpur, Uttar Pradesh",
    photo: "/images/owner-abhishek.jpg",
    bio: "Founded with a clear commitment to disciplined manpower, reliable supervision, and ethical workforce management in Kanpur. Under Abhishek Tiwari's direct leadership, Kradha Security & Housekeeping Services partners with factories, corporate offices, commercial buildings, and residential societies to deliver dependable protection and spotless facility upkeep around the clock.",
    quote:
      "Security and cleanliness are the quiet foundations of every successful workplace. Every guard and housekeeping associate we deploy carries our personal accountability.",
  },
  developer: {
    name: "Harsh Tiwari",
    designation: "Website Developer",
    photo: "/images/developer-harsh.jpg",
    note: "Designed and engineered the official Kradha Security & Housekeeping Services web platform, customer OTP enquiry portal, and centralized admin dashboard.",
  },
  serviceAreas: [
    "Bada Chauraha & Civil Lines",
    "Panki Industrial Area",
    "Dada Nagar Industrial Estate",
    "Swaroop Nagar",
    "Kidwai Nagar & Govind Nagar",
    "Barra & Kalyanpur",
    "Jajmau & Unnao Corridor",
    "Kanpur Dehat & Nearby UP Hubs",
  ],
  industries: [
    "Factories & Manufacturing Units",
    "Corporate Offices & IT Workspaces",
    "Residential Societies & Apartments",
    "Commercial Malls & Retail Showrooms",
    "Hospitals & Healthcare Clinics",
    "Schools, Colleges & Institutions",
  ],
};

export function getGoogleMapsEmbedUrl(): string {
  const query = encodeURIComponent(
    "Bada Chauraha Metro Station, Kanpur, Uttar Pradesh 208001, India"
  );
  if (SITE_CONFIG.googleMapsApiKey) {
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
      SITE_CONFIG.googleMapsApiKey
    )}&q=${query}&zoom=16`;
  }
  return `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function getGoogleMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${SITE_CONFIG.coordinates.lat},${SITE_CONFIG.coordinates.lng}&travelmode=driving`;
}

export function getGoogleMapsSearchUrl(): string {
  const query = encodeURIComponent(
    "Bada Chauraha Metro Station, Kanpur, Uttar Pradesh 208001, India"
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Kradha Security & Housekeeping Services, I would like to enquire about security guard / housekeeping staff in Kanpur.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export interface ServiceOffering {
  slug: string;
  category: "SECURITY" | "HOUSEKEEPING";
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  highlights: string[];
  shifts: string;
}

export const SECURITY_SERVICES: ServiceOffering[] = [
  {
    slug: "industrial-factory-security",
    category: "SECURITY",
    title: "Security Guards for Companies & Factories",
    shortTitle: "Factory & Industrial Security",
    description:
      "Round-the-clock perimeter protection, gate-pass verification, material inward/outward logging, and shift discipline tailored for manufacturing plants, warehouses, and industrial estates in Panki, Dada Nagar, and Jajmau.",
    image: "/images/industrial-security.jpg",
    highlights: [
      "Material gate pass & vehicle entry/exit registers",
      "Perimeter patrolling & night shift alertness checks",
      "Fire-safety readiness & emergency response drills",
      "Dedicated site supervisor & relief replacement",
    ],
    shifts: "8-hr / 12-hr / 24×7 Rotation",
  },
  {
    slug: "office-commercial-security",
    category: "SECURITY",
    title: "Security Personnel for Offices & Commercial Buildings",
    shortTitle: "Office & Commercial Security",
    description:
      "Well-groomed, courteous front-desk and lobby security officers who maintain a welcoming reception experience while enforcing strict visitor screening, ID checks, and access control.",
    image: "/images/office-security.jpg",
    highlights: [
      "Smart uniformed reception & lobby security officers",
      "Digital/register visitor screening & badge control",
      "CCTV monitoring room & parking discipline support",
      "Professional client communication etiquette",
    ],
    shifts: "Day, Evening & 24×7 Coverage",
  },
  {
    slug: "residential-society-security",
    category: "SECURITY",
    title: "Security Staff for Residential Societies & Apartments",
    shortTitle: "Residential Society Security",
    description:
      "Trustworthy, attentive gatekeepers and patrol guards dedicated to protecting families, verifying delivery partners and domestic visitors, managing parking, and securing common amenities day and night.",
    image: "/images/hero-security-team.jpg",
    highlights: [
      "24×7 main gate verification & intercom coordination",
      "Delivery, cab & vendor entry tracking logs",
      "Night patrolling of towers, basements & boundaries",
      "Polite, family-friendly resident assistance",
    ],
    shifts: "24×7 Dedicated Society Roster",
  },
  {
    slug: "trained-verified-personnel",
    category: "SECURITY",
    title: "Trained & Professional Security Personnel",
    shortTitle: "Trained & Verified Staff",
    description:
      "Every deployed guard undergoes background checks, identity verification, uniform briefing, and practical training in access control, incident reporting, crowd management, and workplace discipline.",
    image: "/images/training-operations.jpg",
    highlights: [
      "Aadhaar, address & police verification process",
      "Briefed in visitor handling & incident escalation",
      "Regular surprise night checks by area officers",
      "Guaranteed stand-by replacement for absentees",
    ],
    shifts: "Flexible Short & Annual Contracts",
  },
];

export const HOUSEKEEPING_SERVICES: ServiceOffering[] = [
  {
    slug: "housekeeping-boys-cleaning-staff",
    category: "HOUSEKEEPING",
    title: "Housekeeping Boys & Cleaning Staff",
    shortTitle: "Housekeeping Boys & Staff",
    description:
      "Dependable, uniformed housekeeping boys and multipurpose cleaning staff deployed on daily, monthly, or contract basis for offices, clinics, showrooms, apartments, and institutions across Kanpur.",
    image: "/images/office-housekeeping.jpg",
    highlights: [
      "Sweeping, mopping, dusting & restroom sanitization",
      "Pantry support & basic office assistance staff",
      "Punctual attendance tracked by site supervisor",
      "Background-verified & neatly groomed manpower",
    ],
    shifts: "Morning, Full-Day & Split Shifts",
  },
  {
    slug: "office-cleaning-services",
    category: "HOUSEKEEPING",
    title: "Office & Corporate Cleaning Services",
    shortTitle: "Office Cleaning Services",
    description:
      "Spotless workstations, glass partitions, boardrooms, reception lounges, and washrooms maintained discreetly around your team's schedule to uphold a healthy, client-ready corporate image.",
    image: "/images/office-housekeeping.jpg",
    highlights: [
      "Workstation, cabin & conference room detailing",
      "Glass, mirror & stainless-steel surface polishing",
      "Hygiene-grade washroom & pantry upkeep checklists",
      "Waste segregation & scheduled bin clearance",
    ],
    shifts: "Pre-Office, During-Hours & After-Hours",
  },
  {
    slug: "factory-industrial-housekeeping",
    category: "HOUSEKEEPING",
    title: "Factory & Industrial Housekeeping",
    shortTitle: "Factory & Industrial Cleaning",
    description:
      "Heavy-duty cleaning crews trained to maintain shop floors, warehouses, loading bays, corridors, and industrial canteens safely without interrupting active production lines.",
    image: "/images/industrial-housekeeping.jpg",
    highlights: [
      "Shop-floor degreasing & mechanized scrubbing support",
      "Warehouse aisle, rack & loading-bay dust control",
      "Worker canteen, locker room & washroom sanitation",
      "Safety-conscious crews wearing PPE on duty",
    ],
    shifts: "Multi-Shift Industrial Rosters",
  },
  {
    slug: "commercial-building-maintenance",
    category: "HOUSEKEEPING",
    title: "Commercial Building Maintenance & Cleaning Staff",
    shortTitle: "Building Maintenance Staff",
    description:
      "Integrated cleaning and facility upkeep teams for multi-floor complexes, shopping plazas, banks, coaching institutes, and hospitals — keeping lobbies, staircases, elevators, and exteriors spotless.",
    image: "/images/training-operations.jpg",
    highlights: [
      "Common area, corridor, staircase & lift cleaning",
      "Facade, entrance glass & reception floor upkeep",
      "Restroom consumables check & odor control",
      "Single-window supervisor & monthly audit reports",
    ],
    shifts: "7-Day Commercial Coverage",
  },
];
