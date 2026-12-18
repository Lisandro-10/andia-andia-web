import type { Metadata } from 'next'
import { Work_Sans } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { absoluteUrl, ORGANIZATION_ID, SITE_URL } from '@/lib/site'

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  display: 'swap',
  weight: ['300', '400', '500'], // Reducido: solo pesos utilizados en el proyecto
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Estudio de Arquitectura e Ingeniería en Mendoza | Andia Andia',
    template: '%s | Andia Andia',
  },
  description:
    'Estudio de arquitectura e ingeniería en Mendoza. Diseño de viviendas, complejos residenciales y desarrollos inmobiliarios de alta calidad.',
  keywords: [
    'arquitecto Mendoza',
    'estudio de arquitectura Mendoza',
    'diseño viviendas Mendoza',
    'arquitectura e ingeniería Mendoza',
    'Andia Andia arquitectura',
    'complejos residenciales Mendoza',
    'arquitectura mendoza',
    'estudio arquitectura',
    'empresa construcción Mendoza',
    'diseño inmobiliario Mendoza',
    'construcción Mendoza',
  ],
  authors: [{ name: 'Lisandro Andia' }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    siteName: 'Estudio Andia Andia',
    title: 'Estudio de Arquitectura e Ingeniería en Mendoza | Andia Andia',
    description: 'Estudio de arquitectura e ingeniería en Mendoza. Diseño de viviendas, complejos residenciales y desarrollos inmobiliarios de alta calidad.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Andia Andia Arquitectura e Ingeniería',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estudio de Arquitectura e Ingeniería en Mendoza | Andia Andia',
    description: 'Estudio de arquitectura e ingeniería en Mendoza. Diseño de viviendas, complejos residenciales y desarrollos inmobiliarios de alta calidad.',
    images: ['/og-image.jpg'],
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
}

const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={workSans.variable}>
      <head>
        {cdnUrl && (
          <>
            <link rel="preconnect" href={cdnUrl} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={cdnUrl} />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": absoluteUrl("/#website"),
              "url": SITE_URL,
              "name": "Estudio Andia Andia",
              "description": "Estudio de arquitectura e ingeniería en Mendoza, Argentina.",
              "publisher": {
                "@id": ORGANIZATION_ID
              },
              "inLanguage": "es-AR"
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["ArchitectsOffice", "LocalBusiness"],
              "@id": ORGANIZATION_ID,
              "name": "Estudio de Arquitectura e Ingeniería en Mendoza | Andia Andia",
              "legalName": "Lisandro Andia - Arquitecto",
              "description": "Estudio de arquitectura e ingeniería en Mendoza. Diseño de viviendas, complejos residenciales y desarrollos inmobiliarios de alta calidad.",
              "url": SITE_URL,
              "logo": {
                "@type": "ImageObject",
                "url": absoluteUrl("/logo.png"),
                "width": "600",
                "height": "200"
              },
              "image": [
                absoluteUrl("/og-image.jpg"),
                ...(cdnUrl ? [`${cdnUrl}/hero-home.jpg`] : [])
              ],
              "telephone": "+54 9 261-537-1582",
              "email": "andiaarquing@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Pierandrei 245",
                "addressLocality": "Villa Nueva",
                "addressRegion": "Mendoza",
                "postalCode": "5521",
                "addressCountry": "AR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-32.90897018430761",
                "longitude": "-68.79175798302947"
              },
              "areaServed": [
                {
                  "@type": "City",
                  "name": "Guaymallén",
                  "containedIn": {
                    "@type": "State",
                    "name": "Mendoza"
                  }
                },
                {
                  "@type": "State",
                  "name": "Mendoza"
                }
              ],
              "sameAs": [
                "https://www.instagram.com/andia.andia_arq/",
                "https://www.facebook.com/profile.php?id=100063653724645",
                "https://www.linkedin.com/in/andia-andia-171a98251/"
              ],
              "founders": [
                {
                  "@type": "Person",
                  "name": "Marcelo Andia",
                  "jobTitle": "Arquitecto"
                },
                {
                  "@type": "Person",
                  "name": "Guillermo Andia",
                  "jobTitle": "Ingeniero en Construcciones"
                }
              ],
              "foundingDate": "1998",
              "knowsAbout": [
                "Arquitectura Residencial",
                "Diseño de Viviendas",
                "Complejos Residenciales",
                "Desarrollos Inmobiliarios",
                "Diseño Arquitectónico",
                "Ingeniería Estructural"
              ],
              "inLanguage": "es-AR"
            })
          }
          }
        />
      </head>

      <body className="font-sans antialiased bg-gray-darker text-white">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Analytics />
          <SpeedInsights />
          <Footer />
          <FloatingWhatsApp
            phoneNumber="5492615371582"
          />
        </MotionProvider>
      </body>
    </html>
  )
}