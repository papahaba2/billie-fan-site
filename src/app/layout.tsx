import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Дисплейный шрифт для крупных заголовков (стиль референсов)
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://billie-fan-site.example"),
  title: {
    default: "Billie Eilish — Official Fan Site",
    template: "%s | Billie Eilish Fan Site",
  },
  description:
    "Фан-сайт Billie Eilish: биография, дискография, галерея, видео, форум и чат фанатов.",
  keywords: ["Billie Eilish", "fan site", "музыка", "альбомы", "форум"],
  openGraph: {
    title: "Billie Eilish — Official Fan Site",
    description:
      "Биография, дискография, галерея, видео, форум и чат фанатов Billie Eilish.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <Header />
          {/* src/app/template.tsx автоматически оборачивает {children} в анимацию перехода */}
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
