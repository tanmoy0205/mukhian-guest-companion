import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Mukhian Homestay — Guest Companion',
  description:
    'Digital guest companion for The Mukhian Homestay: dining schedule, kitchen menu, Wi-Fi access, guest guide, and host assistance.',
  openGraph: {
    title: 'The Mukhian Homestay — Guest Companion',
    description:
      'Dining schedule, kitchen menu, Wi-Fi access, guest guide, and host assistance for guests staying at The Mukhian Homestay.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Mukhian Homestay — Guest Companion',
    description:
      'Digital guest companion for guests staying at The Mukhian Homestay.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#294B3B',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
