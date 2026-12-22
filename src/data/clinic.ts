export const CLINIC = {
  name: "Sanjivani Dental Clinic",
  category: "Dental Clinic",
  tagline: "Healthy Smiles. Better Living.",
  subtitle: "Professional Dental Care for You and Your Family.",
  label: "WELCOME TO SANJIVANI DENTAL CLINIC",
  address:
    "BXVII-1288/1, Dhuri Line Road, Opposite Baba Balak Nath Mandir, Azad Nagar, Ludhiana, Punjab 141002",
  shortLocation: "Azad Nagar, Ludhiana, Punjab",
  city: "Ludhiana",
  state: "Punjab",
  postalCode: "141002",
  country: "IN",
  phoneDisplay: "+91 98721 84839",
  phoneHref: "tel:+919872184839",
  whatsappNumber: "919872184839",
  whatsappBaseUrl: "https://wa.me/919872184839",
  defaultWhatsAppMessage:
    "Hello Sanjivani Dental Clinic, I found your website and would like to enquire about a dental appointment. Please share the available timings.",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=BXVII-1288%2F1%2C+Dhuri+Line+Road%2C+Opposite+Baba+Balak+Nath+Mandir%2C+Azad+Nagar%2C+Ludhiana%2C+Punjab+141002",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=BXVII-1288/1,+Dhuri+Line+Road,+Opposite+Baba+Balak+Nath+Mandir,+Azad+Nagar,+Ludhiana,+Punjab+141002&output=embed",
  // Update these URLs with Sanjivani Dental Clinic's official social media profiles when ready.
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;

export interface DentalService {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imagePosition?: "top" | "center";
  /**
   * Suggested service toggle — set to `false` to hide any service
   * until confirmed by the clinic.
   */
  enabled: boolean;
}

/**
 * Editable list of suggested dental service categories.
 * Publish only services confirmed by Sanjivani Dental Clinic.
 */
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "general-consultation",
    title: "General Dental Consultation",
    shortDescription:
      "Thorough oral checkups and personalised guidance to understand your dental health clearly.",
    image: "/images/service-consultation.jpg",
    imageAlt:
      "Indian female dentist holding a mouth mirror and clipboard during a warm consultation with a smiling Indian male patient",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortDescription:
      "Gentle, careful evaluation and care aimed at addressing tooth discomfort and preserving natural teeth.",
    image: "/images/service-root-canal.jpg",
    imageAlt:
      "Indian male dentist in medical blue scrubs and loupes providing calm, attentive dental care",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "teeth-cleaning-polishing",
    title: "Teeth Cleaning & Polishing",
    shortDescription:
      "Routine oral hygiene cleaning to help maintain fresh breath, clean teeth, and healthy gums.",
    image: "/images/service-cleaning.jpg",
    imageAlt:
      "Smiling young Indian woman admiring her clean, natural teeth in a mirror with an Indian female dentist behind her",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "dental-fillings",
    title: "Dental Fillings",
    shortDescription:
      "Restorative tooth care consultations to help repair cavities and protect everyday chewing comfort.",
    image: "/images/service-fillings.jpg",
    imageAlt:
      "Indian male dentist showing a clean white tooth model to an attentive young Indian patient",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    shortDescription:
      "Calm, reassuring dental care and step-by-step aftercare guidance when a tooth requires removal.",
    image: "/images/service-extraction.jpg",
    imageAlt:
      "Gloved dental hands demonstrating a tooth cross-section model in medical blue clinical attire",
    imagePosition: "center",
    enabled: true,
  },
  {
    id: "braces-teeth-alignment",
    title: "Braces & Teeth Alignment",
    shortDescription:
      "Personalised alignment consultations for teens and adults seeking balanced, confident smiles.",
    image: "/images/service-braces.jpg",
    imageAlt:
      "Smiling young Indian woman wearing clear ceramic braces while an Indian dentist shows a transparent aligner model",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    shortDescription:
      "Dedicated consultations to discuss options for replacing missing teeth and restoring everyday comfort.",
    image: "/images/service-implants.jpg",
    imageAlt:
      "Dentist showing a clear anatomical dental implant model across a consultation desk to a smiling Indian man",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    shortDescription:
      "Thoughtful smile-focused consultations tailored around natural appearance and healthy oral care.",
    image: "/images/service-cosmetic.jpg",
    imageAlt:
      "Indian woman with a radiant, natural healthy smile inside a sunlit modern dental clinic lounge",
    imagePosition: "top",
    enabled: true,
  },
  {
    id: "childrens-dental-care",
    title: "Children's Dental Care",
    shortDescription:
      "Friendly, patient dental visits designed to help young children feel relaxed and build healthy habits.",
    image: "/images/service-pediatric.jpg",
    imageAlt:
      "Happy young Indian boy holding a tooth model in a dental chair with his smiling mother and an Indian female dentist",
    imagePosition: "top",
    enabled: true,
  },
];

export const ACTIVE_SERVICES = DENTAL_SERVICES.filter((s) => s.enabled);

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  aspect: "tall" | "wide" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "clinic-interior",
    src: "/images/gallery-interior.jpg",
    alt: "Modern Indian dental clinic operatory featuring a medical blue dental chair and aqua glass accents",
    title: "Modern Clinic Interior",
    category: "Clinic Space",
    aspect: "tall",
  },
  {
    id: "patient-consultation",
    src: "/images/gallery-consultation.jpg",
    alt: "Indian female dentist discussing oral health care with a smiling Indian male patient",
    title: "Personalised Consultations",
    category: "Patient Care",
    aspect: "wide",
  },
  {
    id: "treatment-environment",
    src: "/images/gallery-treatment.jpg",
    alt: "Bright white and aqua dental treatment suite with clean ergonomic chairs",
    title: "Clean Treatment Environment",
    category: "Clinic Space",
    aspect: "wide",
  },
  {
    id: "oral-wellness",
    src: "/images/gallery-hygiene.jpg",
    alt: "Neat sterile stainless steel dental mirror and oral hygiene instruments",
    title: "Focus on Oral Wellness",
    category: "Dental Hygiene",
    aspect: "tall",
  },
  {
    id: "family-smiles",
    src: "/images/gallery-family.jpg",
    alt: "Happy Indian parents smiling warmly with their young child",
    title: "Smiles for Every Generation",
    category: "Family Care",
    aspect: "square",
  },
  {
    id: "childrens-care",
    src: "/images/gallery-child.jpg",
    alt: "Happy young Indian girl smiling brightly with healthy teeth",
    title: "Healthy, Confident Young Smiles",
    category: "Kids Care",
    aspect: "square",
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    id: "patient-focused",
    title: "Patient-Focused Dental Care",
    description:
      "Every visit centres on listening carefully to your concerns so you feel informed, respected, and genuinely cared for.",
    icon: "HeartHandshake" as const,
  },
  {
    id: "personalised",
    title: "Personalised Consultation",
    description:
      "Clear, unhurried discussions tailored to your individual oral health needs, questions, and comfort level.",
    icon: "ClipboardCheck" as const,
  },
  {
    id: "family-friendly",
    title: "Family-Friendly Approach",
    description:
      "A calm, welcoming environment suitable for children, adults, and senior family members visiting together.",
    icon: "Users" as const,
  },
  {
    id: "oral-hygiene",
    title: "Focus on Oral Hygiene",
    description:
      "Strong emphasis on clean clinical surroundings, everyday preventive guidance, and long-term dental wellness habits.",
    icon: "ShieldCheck" as const,
  },
  {
    id: "comfortable",
    title: "Comfortable Patient Experience",
    description:
      "Thoughtful scheduling, gentle communication, and a peaceful clinic atmosphere that helps ease dental visit worries.",
    icon: "Smile" as const,
  },
];

export const HERO_IMAGE = {
  src: "/images/hero-consultation.jpg",
  alt: "Indian dentist in medical blue scrubs consulting warmly with a smiling Indian woman patient in a modern dental clinic",
};

export const ABOUT_IMAGE = {
  src: "/images/about-clinic.jpg",
  alt: "Modern Indian dental clinic reception and waiting lounge with ice-blue seating and warm wood accents",
};

export const WHY_CHOOSE_IMAGE = {
  src: "/images/why-choose-us.jpg",
  alt: "Calm Indian woman smiling comfortably in a dental chair beside a gentle Indian female dentist",
};
