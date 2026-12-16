export type PetType = "Cat" | "Dog" | "Bird" | "Other";

export const PET_TYPES: PetType[] = ["Cat", "Dog", "Bird", "Other"];

export type UrgencyLevel = "Low" | "Moderate" | "Urgent Emergency";

export interface PetTriageResult {
  possibleConditions: string[];
  urgencyLevel: UrgencyLevel;
  visualObservations: string;
  immediateCareTips: string[];
  recommendedNextStep: string;
  isDemoMode?: boolean;
}

export interface VetService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  duration: string;
  highlights: string[];
  prepNote: string;
  featured?: boolean;
  urgent?: boolean;
}

export interface AppointmentSlot {
  id: string;
  time: string;
  label: string;
  available: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const CLINIC_PHONE_DISPLAY = "0303-9234115";
export const CLINIC_PHONE_RAW = "+923039234115";
export const CLINIC_EMAIL = "Petvetclinic25@gmail.com";
export const CLINIC_ADDRESS = "Dalazak Road Near Auqaf Plaza, Peshawar";
export const CLINIC_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dalazak+Road+Near+Auqaf+Plaza+Peshawar";

export const CLINIC_SOCIALS = {
  whatsappDisplay: "0303-9234115",
  instagramHandle: "@Petv.etclinic",
  instagramUrl: "https://www.instagram.com/petv.etclinic/",
  tiktokHandle: "@Patvet.clinic",
  tiktokUrl: "https://www.tiktok.com/@patvet.clinic",
  email: "Petvetclinic25@gmail.com",
  emailUrl: "mailto:Petvetclinic25@gmail.com",
};

export const CLINIC_FACILITIES = [
  "Pet Consultation",
  "Vaccination & Deworming",
  "Diagnostic",
  "Hospitalization",
  "Minor & Major Surgeries",
  "Professional Grooming",
  "Pet Accessories & Quality Feed",
];

export function getClinicWhatsAppNumber(): string {
  const configured = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP?.replace(/\D/g, "");
  return configured && configured.length >= 10 ? configured : "923039234115";
}

export function buildWhatsAppUrl(message: string): string {
  const number = getClinicWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const TODAY_SLOTS: AppointmentSlot[] = [
  { id: "slot-1", time: "10:30 AM", label: "Morning Checkup", available: true },
  { id: "slot-2", time: "12:15 PM", label: "Feline Consult", available: true },
  { id: "slot-3", time: "03:00 PM", label: "Diagnostics / Scan", available: false },
  { id: "slot-4", time: "05:30 PM", label: "Evening Consult", available: true },
  { id: "slot-5", time: "07:15 PM", label: "Late Afternoon", available: true },
];

export const VET_SERVICES: VetService[] = [
  {
    id: "feline-medicine",
    title: "Feline Medicine & Cat Care",
    subtitle: "Cat-First Clinical Wing",
    description:
      "Dedicated low-stress consultations for Persian, Siamese, and domestic cats — respiratory care, urinary health, skin checks, and internal medicine.",
    badge: "Specialty",
    duration: "30–40 mins",
    featured: true,
    highlights: [
      "Quiet, dog-free feline examination suites",
      "Feline lower urinary tract (FLUTD) & renal screening",
      "Gentle, scruff-free clinical handling protocols",
      "Targeted dermatology & ear mite microscopy",
    ],
    prepNote:
      "Bring your cat in a secure, towel-covered carrier. Bring any previous prescriptions or vaccination cards if available.",
  },
  {
    id: "vaccinations-deworming",
    title: "Vaccinations & Deworming",
    subtitle: "Preventive Immunity",
    description:
      "Cold-chain verified core and lifestyle vaccines (Tricat, Rabies, DHPPiL) paired with weight-accurate internal & external parasite control.",
    badge: "Cold-Chain Verified",
    duration: "20 mins",
    highlights: [
      "Feline Tricat & Rabies immunization schedules",
      "Canine 5-in-1 / 7-in-1 & Rabies protocols",
      "Broad-spectrum deworming & flea/tick prevention",
      "Official stamped clinic vaccination passport",
    ],
    prepNote:
      "Pets must be fever-free and eating normally on the day of vaccination. Avoid bathing for 48 hours post-vaccine.",
  },
  {
    id: "soft-tissue-surgery",
    title: "Soft-Tissue Surgery",
    subtitle: "Sterile Operating Suite",
    description:
      "Spay & neuter procedures, wound reconstruction, abscess drainage, and tumor removals performed under continuous vital monitoring and sterile anesthesia.",
    badge: "Sterile OT",
    duration: "60–120 mins",
    highlights: [
      "Pre-anesthetic physical & bloodwork screening",
      "Autoclave-sterilized surgical instrumentation",
      "Dedicated post-op warming & recovery monitoring",
      "Detailed take-home pain & wound care plan",
    ],
    prepNote:
      "Withhold solid food for 8 hours before scheduled surgery (water may be given until 2 hours prior, unless advised otherwise).",
  },
  {
    id: "diagnostics-ultrasound",
    title: "Diagnostics & Ultrasound",
    subtitle: "Same-Day In-House Lab",
    description:
      "Point-of-care abdominal ultrasound, CBC blood panels, liver/kidney biochemistry, urinalysis, and rapid viral snap tests with fast clinical answers.",
    badge: "Rapid Results",
    duration: "30–45 mins",
    featured: true,
    highlights: [
      "Pregnancy & abdominal organ ultrasound imaging",
      "Complete Blood Count (CBC) & organ panel",
      "FPV (Parvo/Panleukopenia) & FIV/FeLV rapid tests",
      "Skin scraping & fungal Wood's lamp screening",
    ],
    prepNote:
      "A small patch of fur may be gently clipped for ultrasound contact. Results are reviewed directly with you the same day.",
  },
  {
    id: "dental-grooming",
    title: "Dental & Medical Grooming",
    subtitle: "Oral Health & Coat Hygiene",
    description:
      "Ultrasonic dental scaling, periodontal checks, medicated dermatology baths, and sanitary trims performed safely under veterinary supervision.",
    badge: "Hygiene Care",
    duration: "45–75 mins",
    highlights: [
      "Feline stomatitis & gingivitis evaluation",
      "Ultrasonic tartar scaling & polishing",
      "Anti-fungal & tick-control medicated washes",
      "Mat removal without stressful restraint",
    ],
    prepNote:
      "Inform Dr. Meer if your pet has bad breath, drooling, or sensitive skin before the session begins.",
  },
  {
    id: "emergency-trauma",
    title: "Emergency & Trauma Care",
    subtitle: "Rapid Stabilization",
    description:
      "Immediate triage for acute breathing distress, poisoning, heatstroke, urinary blockages, high-rise falls, and trauma injuries in Peshawar.",
    badge: "Priority Triage",
    duration: "Immediate",
    urgent: true,
    highlights: [
      "IV fluid resuscitation & oxygen therapy",
      "Acute toxin & poisoning decontamination",
      "Urinary catheterization for blocked male cats",
      "Direct emergency phone & WhatsApp line",
    ],
    prepNote:
      "Call ahead on your way to the clinic so our team can prepare oxygen, IV access, and stabilization equipment before arrival.",
  },
];

export const WORKING_HOURS = [
  { day: "Monday – Thursday", hours: "10:00 AM – 09:00 PM", note: "Full Clinic & Diagnostics" },
  { day: "Friday", hours: "03:00 PM – 09:30 PM", note: "Afternoon & Evening Consults" },
  { day: "Saturday", hours: "10:00 AM – 09:00 PM", note: "Full Clinic & Surgeries" },
  { day: "Sunday", hours: "11:00 AM – 06:00 PM", note: "Urgent Care & Scheduled Visits" },
  { day: "Emergency Line", hours: "24/7 On-Call Triage", note: "Call / WhatsApp for critical cases" },
];

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: "faq-vaccines",
    category: "Vaccination Timelines",
    question: "When should my kitten or puppy start vaccinations in Peshawar?",
    answer:
      "Kittens typically begin their core Tricat (FVRCP) series at 8 weeks of age, followed by boosters every 3–4 weeks until 16 weeks, plus Rabies at 12–16 weeks. Puppies follow a similar schedule starting at 6–8 weeks with DHPPiL and Rabies. After the initial series, an annual booster keeps immunity strong.",
  },
  {
    id: "faq-spay-neuter",
    category: "Cat Spay / Neuter Prep",
    question: "How should I prepare my cat for spay or neuter surgery?",
    answer:
      "Cats are generally ready for spaying or neutering from 5–6 months of age once vaccinated and healthy. Please withhold food for 8 hours before the morning surgical slot (small sips of water are fine up to 2 hours prior). Bring your cat in a clean, secure carrier lined with a familiar towel, and plan for a quiet recovery area at home for 5–7 days.",
  },
  {
    id: "faq-emergency",
    category: "Emergency Protocols",
    question: "What signs count as an urgent veterinary emergency?",
    answer:
      "Open-mouth breathing or panting in a cat, repeated unproductive trips to the litter box (possible urinary blockage), uncontrolled bleeding, ingestion of lilies/human medications/rat poison, collapse, seizures, or high-rise falls require immediate veterinary care. Call our emergency line immediately while en route so we can prep triage.",
  },
  {
    id: "faq-ai-check",
    category: "AI Photo Triage",
    question: "Does the AI Pet Photo Check replace visiting Dr. Meer?",
    answer:
      "No. Our AI Visual Symptom Checker is a preliminary educational triage tool designed to help pet owners in Peshawar spot visible warning signs, learn safe comfort steps, and gauge urgency. A licensed veterinarian must examine your pet in person before any diagnosis or medication is prescribed.",
  },
  {
    id: "faq-cat-stress",
    category: "Feline-Friendly Visits",
    question: "My cat gets very anxious during clinic visits. How do you handle stressed cats?",
    answer:
      "We keep a calm, feline-focused exam flow with minimal wait times, quiet rooms away from barking dogs, soft towel wraps instead of harsh restraint, and gentle pacing. You can also message us on WhatsApp ahead of time so we escort your cat straight into a quiet consultation room upon arrival.",
  },
];
