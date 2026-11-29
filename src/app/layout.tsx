import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { meta, NAME, SITE_URL } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: meta.title,
  description: meta.description,
  applicationName: NAME,
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/index.md" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: NAME,
    title: meta.title,
    description: meta.description,
    locale: "en_US",
    videos: [
      {
        url: `${SITE_URL}/media/paddington-terminal-v1.mp4`,
        type: "video/mp4",
        width: 1280,
        height: 700,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  keywords: [
    "ComfyUI video",
    "local AI video generation",
    "MiniMax H3",
    "character swap",
    "ComfyUI frontend",
    "self-hosted Sora alternative",
    "open-source AI video",
    "local AI music",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f3f3" },
    { media: "(prefers-color-scheme: dark)", color: "#121313" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-dvh bg-bg text-fg">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
