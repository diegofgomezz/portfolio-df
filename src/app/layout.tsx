import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroller } from "@/components/SmoothScroller";
import { TopProgress } from "@/components/TopProgress";
import { Preloader } from "@/components/Preloader";
import { personal } from "@/config/personal";

export const metadata: Metadata = {
  title: `${personal.name} — Portfolio`,
  description: personal.tagline,
  openGraph: {
    title: `${personal.name} — Portfolio`,
    description: personal.tagline,
    type: "website",
    url: "https://localhost/",
  },
  
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Preloader />
        <TopProgress />
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)',  color: '#000000'  },
  ],
};