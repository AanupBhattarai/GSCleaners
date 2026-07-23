import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/app/components/ui/toaster";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://gscleaners.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GS Cleaning | Cleaning Services in Vancouver & Surrey, BC",
  description:
    "Professional residential and commercial cleaning services in Vancouver, Surrey, White Rock and the Greater Vancouver Area, BC. Get a free quote today.",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "GS Cleaning | Cleaning Services in Vancouver & Surrey, BC",
    description:
      "Professional residential and commercial cleaning services in Vancouver, Surrey, White Rock and the Greater Vancouver Area, BC.",
    url: siteUrl,
    siteName: "GS Cleaning",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "GS Cleaning - Professional Cleaning Services",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GS Cleaning | Cleaning Services in Vancouver & Surrey, BC",
    description:
      "Professional residential and commercial cleaning services in Vancouver, Surrey, White Rock and the Greater Vancouver Area, BC.",
    images: ["/logo.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GS Cleaning",
  alternateName: "GS Cleaning - Professional Cleaning Services",
  description:
    "Professional residential and commercial cleaning services serving Vancouver, Surrey, White Rock and the Greater Vancouver Area, British Columbia.",
  url: siteUrl,
  image: `${siteUrl}/logo.png`,
  email: "contact@gscleaners.org",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "City", name: "Vancouver" },
    { "@type": "City", name: "Surrey" },
    { "@type": "City", name: "White Rock" },
    { "@type": "AdministrativeArea", name: "Greater Vancouver" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
        <Toaster />
        <SpeedInsights />

        {/* Tawk.to Script */}
        {/* <Script
          id="tawkto-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/66e8b88f50c10f7a00ab8a7d/1i7uh1s9f';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        /> */}

        {/* Google Tag Manager Script */}
        <Script
          id="gtag-js"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-WLZMXYBEE1"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WLZMXYBEE1');
            `,
          }}
        />
      </body>
    </html>
  );
}
