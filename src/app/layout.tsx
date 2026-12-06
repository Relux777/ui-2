import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import BackgroundComponent from "@/components/background";
import HeaderComponent from "@/components/header";
import NavBarComponent from "@/components/navbar";

import { SCROLL_SCRIPT } from "@/config/scroll-state";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/site";
import { TEXT_SIZE_SCRIPT } from "@/config/text-size";
import { THEME_COLOR_SCRIPT, THEME_COLORS, THEME_KEY } from "@/config/theme";
import { WEAK_SCRIPT } from "@/config/weak";

import { ThemeProvider } from "@/providers/theme-provider";

import "@/assets/scss/RenDit_UI.scss";
import "@/assets/scss/generated/rendit-code.css";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "technology",
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: new URL("/opengraph-image", SITE_URL),
        width: 1200,
        height: 630,
        alt: "RenDit UI — компонентная система и CSS-движок",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [new URL("/opengraph-image", SITE_URL)],
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false, address: false, email: false },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL.toString(),
  description: SITE_DESCRIPTION,
  inLanguage: "ru-RU",
};

const googleSans = localFont({
  src: "../assets/fonts/GoogleSans.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-google-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${googleSans.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: свой постоянный скрипт без пользовательских данных
          dangerouslySetInnerHTML={{ __html: THEME_COLOR_SCRIPT }}
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: статическая Schema.org разметка
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: свой постоянный скрипт без пользовательских данных
          dangerouslySetInnerHTML={{
            __html: `${TEXT_SIZE_SCRIPT};${SCROLL_SCRIPT};${WEAK_SCRIPT};`,
          }}
        />
        <ThemeProvider storageKey={THEME_KEY}>
          <HeaderComponent />
          {children}
          <NavBarComponent />
          <BackgroundComponent />
        </ThemeProvider>
      </body>
    </html>
  );
}
