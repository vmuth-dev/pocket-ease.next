import type { Metadata, Viewport } from "next";
import { Kantumruy_Pro } from "next/font/google";
import "./globals.css";

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-kantumruy-pro",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pocket-ease.com"),
  title: "Pocket Ease (ហោប៉ាវ ធូរ) — Offline-First Software & Full-Stack Engineering",
  description:
    "Pocket Ease (ហោប៉ាវ ធូរ) by Muth Veasna (មុត វាសនា). Makers of Pocket POS — 100% offline Web PWA & Flutter POS for Cambodian SMEs — and senior full-stack engineering services for startups & international clients.",
  openGraph: {
    title: "Pocket Ease (ហោប៉ាវ ធូរ)",
    description:
      "100% offline-first Pocket POS and senior full-stack web & mobile engineering by Muth Veasna.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["km_KH"],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('pe-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var lang = localStorage.getItem('pe-lang');
    if (lang === 'en' || lang === 'km') {
      document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${kantumruyPro.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1120] dark:text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}
