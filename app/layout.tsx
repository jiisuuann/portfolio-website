import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactProvider } from "@/components/contact-provider";
import { CustomCursor } from "@/components/custom-cursor";
import { defaultLocale } from "@/content/site";
import { profile } from "@/content/profile";
import "./globals.css";
import { Analytics } from "@/components/analytics";
const freesentation = localFont({
  src: "../public/fonts/FreesentationVF.ttf",
  // Verified against the font's embedded fvar/wght axis.
  weight: "100 800",
  style: "normal",
  variable: "--font-freesentation",
  display: "swap",
});
export const metadata: Metadata = {
  title: { default: "Jisu An", template: "%s — Jisu An" },
  description: profile.introduction,
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={defaultLocale}
      className={freesentation.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <ContactProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <CustomCursor />
          <Analytics />
        </ContactProvider>
      </body>
    </html>
  );
}
