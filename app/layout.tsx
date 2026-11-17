import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactProvider } from "@/components/contact-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Jisu An — Research, Strategy & Design",
    template: "%s — Jisu An",
  },
  description:
    "Selected work by Jisu An across product strategy, experience design, and brand identity. Explore Clucid, Plort, and Planty.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ContactProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Suspense fallback={<Header fallback />}>
            <Header />
          </Suspense>
          {children}
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}
