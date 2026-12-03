import type { Metadata } from "next";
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
  title: "Szirom Apartman | Szállás Szeged-Tápén",
  description: site.description,
  openGraph: {
    title: "Szirom Apartman | Szállás Szeged-Tápén",
    description: site.description,
    locale: "hu_HU",
    type: "website",
    images: ["/images/szirom-16.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hu"
      className={`${gilda.variable} ${josefin.variable} ${delafield.variable} antialiased`}
    >
      <body className="font-sans">
        {children}
        {/* JavaScript nélkül a beúszó blokkok azonnal látszanak */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
      </body>
    </html>
  );
}
