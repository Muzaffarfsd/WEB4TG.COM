import type { Metadata } from 'next';
import '@/index.css';
import { StudioProvider } from '@/lib/studio-context';
import { ArchitecturalChrome } from '@/components/ui/ArchitecturalChrome';

export const metadata: Metadata = {
  title: 'WEB4TG — Разработка премиальных Telegram-приложений для бизнеса в СНГ',
  description:
    'Создаём Telegram Mini Apps под ключ за 7–14 дней: магазины одежды, обуви, кроссовок, техники Apple, салоны красоты, косметика и B2B. Прямые оплаты СБП, ЮKassa, Kaspi без комиссий маркетплейсов. 13 живых демо на сайте.',
  authors: [{ name: 'WEB4TG Studio' }],
  metadataBase: new URL('https://web4tg.com'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'WEB4TG Studio',
    title: 'WEB4TG — Telegram-приложения для бизнеса в СНГ за 7–14 дней',
    description:
      'Магазины одежды, кроссовок, техники Apple, салоны красоты и B2B внутри Telegram. 0% комиссий маркетплейсов, прямые оплаты и 13 живых демо.',
    url: 'https://web4tg.com/',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'WEB4TG Studio — 3D витрина Telegram Mini Apps для бизнеса',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WEB4TG — Telegram Mini Apps для бизнеса в СНГ',
    description:
      'Магазины одежды, кроссовок, техники Apple, салоны красоты и B2B внутри Telegram за 7–14 дней.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: { url: '/favicon.svg', type: 'image/svg+xml' },
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
  other: {
    'theme-color': '#CBE4FA',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': 'https://web4tg.com/#organization',
      name: 'WEB4TG Studio',
      url: 'https://web4tg.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://web4tg.com/og-image.png',
        width: 1200,
        height: 630,
      },
      description:
        'Студия разработки премиальных Telegram Mini Apps для бизнеса в СНГ: магазины одежды, обуви, кроссовок, техники Apple, салоны красоты, косметика и B2B.',
      foundingDate: '2024',
      priceRange: 'от 150 000 ₽',
      areaServed: ['Россия', 'Казахстан', 'Кыргызстан', 'Беларусь', 'Узбекистан'],
      knowsLanguage: ['ru', 'en'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        url: 'https://t.me/web4tgs',
        availableLanguage: ['Russian', 'English'],
      },
      sameAs: [
        'https://t.me/web4tgs',
        'https://t.me/w4tg_bot',
        'https://t.me/web4_tg',
        'https://instagram.com/web4tg',
        'https://tiktok.com/@web4tg',
        'https://youtube.com/@WEB4TG',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://web4tg.com/#website',
      url: 'https://web4tg.com',
      name: 'WEB4TG Studio',
      publisher: { '@id': 'https://web4tg.com/#organization' },
      inLanguage: 'ru',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-theme="day" suppressHydrationWarning>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=5"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <StudioProvider>
          <a href="#main-content" className="skip-link">
            Перейти к содержимому
          </a>
          <ArchitecturalChrome />
          {children}
        </StudioProvider>
      </body>
    </html>
  );
}
