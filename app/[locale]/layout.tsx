import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { GoogleAnalytics } from '@next/third-parties/google';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../globals.css"; // Ajustado para subir un nivel ya que ahora está dentro de [locale]

// Definimos el tipo de la prop params como una Promesa en Next.js moderno
interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

// SEO base compartido; cada página puede definir su título y descripción.
export const metadata = {
  manifest: '/manifest.json',
  title: {
    template: "%s | Elly's Party Rental",
    default: "Elly's Party Rental",
  },
  description:
    'Bounce Houses, Water Slides, Tents, Tables, Chairs & Party Rentals serving Lynn, Lynnfield, Peabody, Salem, Saugus, Revere, Beverly, Danvers and surrounding Massachusetts areas.',
  metadataBase: new URL('https://ellyspartyrental.com'),
  openGraph: {
    type: 'website',
    siteName: "Elly's Party Rental",
  },
}

// Estructura común de todas las páginas: idioma, navegación, pie y analítica.
export default async function LocaleLayout({ children, params }: LayoutProps) {
  // 1. Resolvemos la promesa de params usando await antes de usar "locale"
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // 2. Obtenemos los mensajes de traducción correspondientes al idioma actual
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {/* Datos del negocio para buscadores; sincronizar con Contacto y Footer. */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": "https://ellyspartyrental.com/#business",
                name: "Elly's Party Rental",
                description:
                  "Bounce Houses, Water Slides, Tents, Tables, Chairs & Party Rentals in Massachusetts",
                url: "https://ellyspartyrental.com",
                telephone: "+1-781-473-8286",
                email: "ellyspartyrental@gmail.com",
                sameAs: [
                  "https://www.facebook.com/profile.php?id=61562728685865",
                  "https://www.instagram.com/ellyspartyrentals/",
                ],
                areaServed: [
                  "Lynn",
                  "Lynnfield",
                  "Peabody",
                  "Salem",
                  "Saugus",
                  "Revere",
                  "Beverly",
                  "Danvers",
                  "Massachusetts",
                ],
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Lynn",
                  addressRegion: "MA",
                  addressCountry: "US",
                },
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                    ],
                    opens: "09:00",
                    closes: "18:00",
                  },
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Saturday", "Sunday"],
                    opens: "08:00",
                    closes: "19:00",
                  },
                ],
              // Evita que un carácter "<" del contenido cierre el script.
              }).replace(/</g, '\\u003c'),
            }}
          />
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
        {/* Analítica opcional: configurar NEXT_PUBLIC_GA_ID en el entorno de despliegue. */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  );
}
