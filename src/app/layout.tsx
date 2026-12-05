import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { SocialSide } from "@/components/layout/SocialSide";
import { EmailSide } from "@/components/layout/EmailSide";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { HashScrollRestorer } from "@/components/layout/HashScrollRestorer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kaushalbaid.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Kaushal Baid | Software Engineer",
    template: "%s | Kaushal Baid",
  },
  description:
    "Software Engineer based in Hyderabad, India. Building scalable Java & Spring Boot microservices, event-driven systems, and agentic AI workflows.",
  authors: [{ name: "Kaushal Baid", url: "https://kaushalbaid.vercel.app" }],
  creator: "Kaushal Baid",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Kaushal Baid",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Apache Kafka",
    "Agentic AI",
    "Next.js",
    "TypeScript",
    "Hyderabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kaushalbaid.vercel.app",
    siteName: "Kaushal Baid",
    title: "Kaushal Baid | Software Engineer",
    description:
      "Software Engineer based in Hyderabad, India. Building scalable Java & Spring Boot microservices, event-driven systems, and agentic AI workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaushal Baid | Software Engineer",
    description:
      "Software Engineer based in Hyderabad, India. Building scalable backend systems and agentic AI workflows.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Kaushal Baid",
      alternateName: ["Kaushal Baid Portfolio", "kaushalbaid"],
      url: "https://kaushalbaid.vercel.app/",
    },
    {
      "@type": "Person",
      name: "Kaushal Baid",
      url: "https://kaushalbaid.vercel.app/",
      jobTitle: "Software Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Wells Fargo",
      },
      sameAs: [
        "https://github.com/kaushal168",
        "https://www.linkedin.com/in/kaushal-baid-16010708/",
        "https://instagram.com/kaushal168",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} ${lora.variable} font-heading min-h-screen flex flex-col bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <HashScrollRestorer />
          <CommandPalette />
          <SocialSide />
          <EmailSide />
          <main className="pt-24 px-6 md:px-24 max-w-7xl mx-auto flex-1 w-full">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}