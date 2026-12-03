import type { Metadata, Viewport } from "next";
import { Gilda_Display, Josefin_Sans, Mrs_Saint_Delafield } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const gilda = Gilda_Display({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-gilda",
});

const josefin = Josefin_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-josefin",
});

const delafield = Mrs_Saint_Delafield({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-delafield",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true },
  // A megosztási kép az app/opengraph-image.jpg és app/twitter-image.jpg fájlból jön.
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "hu_HU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#28263a",
};

// Strukturált adat a keresőknek (schema.org LodgingBusiness).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone.replace(/\s/g, ""),
  image: [`${site.url}/images/szirom-32.jpg`, `${site.url}/images/szirom-16.jpg`, `${site.url}/images/szirom-20.jpg`],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "HU",
  },
  numberOfRooms: 3,
  amenityFeature: ["Ingyenes Wi-Fi", "Zárt parkoló", "Zárt udvar", "Felszerelt konyha", "Légkondicionálás"].map(
    (name) => ({ "@type": "LocationFeatureSpecification", name, value: true })
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hu"
      className={`${gilda.variable} ${josefin.variable} ${delafield.variable} antialiased`}
    >
      <body className="font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {/* JavaScript nélkül a beúszó blokkok azonnal látszanak */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
      </body>
    </html>
  );
}
