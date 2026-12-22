export const CLINIC = {
  name: 'Shubham Clinic',
  tagline: 'Caring for Baina families',
  shortLocation: 'Opp. Post Office, Baina',
  address: 'Opp. Post Office, Baina, Vasco da Gama, Mormugao, Goa 403802',
  phoneDisplay: '+91 94059 22552',
  phoneTel: 'tel:+919405922552',
  whatsappNumber: '919405922552',
  rating: '4.9',
  reviewCount: 12,
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shubham+Clinic+Baina+Vasco',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Shubham+Clinic,+Opp.+Post+Office,+Baina,+Vasco+da+Gama,+Goa+403802',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Shubham+Clinic,+Opp.+Post+Office,+Baina,+Vasco+da+Gama,+Goa+403802&t=&z=16&ie=UTF8&iwloc=&output=embed',
  heroImage: '/src/assets/images/clinic_hero_illustration_1797937115707.jpg',
  emergencyLine: 'For medical emergencies, call 108.',
} as const;

export const SERVICES = [
  {
    id: '01',
    title: 'General Consultation',
    description:
      'Day-to-day check-ins for adults, elders, and children in the neighbourhood.',
  },
  {
    id: '02',
    title: 'Fever & Common Illness',
    description:
      'Guidance and evaluation for seasonal fever, cough, cold, and everyday discomfort.',
  },
  {
    id: '03',
    title: 'Health Check-ups',
    description:
      'Routine check-ups to help you and your family stay aware of your wellbeing.',
  },
  {
    id: '04',
    title: 'Follow-up Care',
    description:
      'Simple follow-up visits to review progress and answer ongoing questions.',
  },
] as const;

export const TRUST_POINTS = [
  {
    title: 'Friendly care',
    description:
      'Calm, unhurried visits in a neighbourhood setting where families feel comfortable asking questions.',
  },
  {
    title: 'Close to home',
    description:
      'Conveniently located opposite the Post Office in Baina, easy to reach for local families.',
  },
  {
    title: 'Easy appointments on WhatsApp',
    description:
      'Send your preferred date and a short reason straight on WhatsApp — no complicated portals.',
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Shubham Clinic, I would like to book an appointment.'
);
