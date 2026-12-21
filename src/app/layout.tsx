import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CLINIC } from "@/data/clinic";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjivani Dental Clinic | Dental Care in Azad Nagar, Ludhiana",
  description:
    "Sanjivani Dental Clinic on Dhuri Line Road, Azad Nagar, Ludhiana, Punjab. Patient-focused dental consultations and family oral care. Book an appointment on WhatsApp at +91 98721 84839.",
  keywords: [
    "Sanjivani Dental Clinic",
    "Dental Clinic Ludhiana",
    "Dentist Azad Nagar Ludhiana",
    "Dentist Dhuri Line Road Ludhiana",
    "Family Dental Care Punjab",
    "Dental Consultation Ludhiana",
  ],
  openGraph: {
    title: "Sanjivani Dental Clinic | Healthy Smiles. Better Living.",
    description:
      "Professional dental care for you and your family in Azad Nagar, Ludhiana, Punjab. Contact us on WhatsApp: +91 98721 84839.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanjivani Dental Clinic",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  telephone: "+919872184839",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "BXVII-1288/1, Dhuri Line Road, Opposite Baba Balak Nath Mandir, Azad Nagar",
    addressLocality: CLINIC.city,
    addressRegion: CLINIC.state,
    postalCode: CLINIC.postalCode,
    addressCountry: CLINIC.country,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${manrope.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
