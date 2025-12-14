import type { Metadata } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import '../styles/globals.css';

// Font configurations
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Men Africa Company | Finance, Industrie & Commerce',
    template: '%s | Men Africa Company',
  },
  description:
    'Men Africa Company - Votre partenaire de confiance en Finance, Industrie et Commerce en Côte d\'Ivoire. Solutions de financement, béton de qualité et services d\'import-export.',
  keywords: [
    'Men Africa Company',
    'Finance Côte d\'Ivoire',
    'Béton Abidjan',
    'Import Export Afrique',
    'Investissement Afrique',
    'BTP Côte d\'Ivoire',
  ],
  authors: [{ name: 'Men Africa Company' }],
  creator: 'Men Africa Company',
  publisher: 'Men Africa Company',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'fr_CI',
    alternateLocale: 'en_US',
    url: '/',
    siteName: 'Men Africa Company',
    title: 'Men Africa Company | Finance, Industrie & Commerce',
    description:
      'Votre partenaire de confiance en Finance, Industrie et Commerce en Côte d\'Ivoire.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Men Africa Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Men Africa Company',
    description:
      'Votre partenaire de confiance en Finance, Industrie et Commerce en Côte d\'Ivoire.',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className={`${playfairDisplay.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Plausible Analytics */}
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        )}
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
