import type { PropertyInfo } from '@/types/content';

const CONTACT_PHONE_DIGITS = '8250581797';

export const PROPERTY_INFO: PropertyInfo = {
  name: 'The Mukhian Homestay',
  managedBy: 'The Mukhian Family',
  phoneDisplay: CONTACT_PHONE_DIGITS,
  phoneHref: `tel:${CONTACT_PHONE_DIGITS}`,
  timezone: 'Asia/Kolkata',
  checkOutTime: '11:00 AM',
  quietHours: '10:00 PM – 7:00 AM',
  diningAreaSummary:
    'Meals are served in the designated dining area. Please avoid carrying food into the rooms to prevent spills and stains.',
  logo: {
    src: '/images/brand/mukhian-logo.png',
    width: 6250,
    height: 3516,
    alt: 'The Mukhian Homestay logo',
  },
  wifi: {
    ssid: 'Mukhiyahomestay ext',
    securityType: 'WPA',
    passwordConfigured: true,
    password: 'QWERTYUIOP',
    qrImageSrc: '/images/wifi/mukhian-wifi-qr.webp',
    qrImageAlt: 'Wi-Fi QR code for Mukhiyahomestay ext',
    instructions:
      "Open Wi-Fi settings on your device, select Mukhiyahomestay ext, and enter the provided password to connect.",
  },
  externalLinks: {
    googleMapsUrl: 'https://maps.app.goo.gl/maqg8ujdoUvSrufQ6',
    googleReviewUrl: 'https://share.google/lsOczLd8EIunXdO7m',
    instagramUrl:
      'https://www.instagram.com/the_mukhian_homestay?dmpr=Yzd3YXcwdm83YW9k',
    instagramHandle: '@the_mukhian_homestay',
    facebookUrl: 'https://www.facebook.com/share/1A4qcCzse5/',
    whatsappUrl: null,
  },
} as const;
