export interface PhoneContact {
  display: string;
  href: string;
}

export const contactConfig = {
  officeTitle: 'Corporate Office',
  location: 'Texvalley, Erode, Tamil Nadu, India.',
  mapsUrl: 'https://maps.google.com/?q=Texvalley,+Erode,+Tamil+Nadu,+India',
  primaryPhone: {
    display: '7550067704',
    href: 'tel:+917550067704',
  },
  phones: [
    { display: '7550067704', href: 'tel:+917550067704' },
    { display: '7550067723', href: 'tel:+917550067723' },
    { display: '7550067707', href: 'tel:+917550067707' },
  ] as PhoneContact[],
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '917550067721').replace(/\D/g, ''),
  whatsappPrefill:
    'Hello TeesZone team, we would like to discuss customised school uniform requirements for the 2027-28 academic year.',
  socialLinks: {
    instagram: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
    facebook: import.meta.env.VITE_SOCIAL_FACEBOOK || '',
    youtube: import.meta.env.VITE_SOCIAL_YOUTUBE || '',
    linkedin: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
  },
} as const;
