import type { Metadata, Viewport } from "next";
import { Cairo, Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--cairo" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--poppins" });

export const metadata: Metadata = {
  title: "Mr. Sayed – English Portal",
  description: "English lessons, exams and quizzes from Grade 1 Primary to Grade 3 Preparatory.",
  applicationName: "Mr. Sayed",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: "Mr. Sayed", statusBarStyle: "default" },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F8FAFC" }, { media: "(prefers-color-scheme: dark)", color: "#0B1120" }],
};
// Applies a saved Arabic choice before first paint; English is the default.
const langScript = `try{if(localStorage.getItem("lang")==="ar"){var d=document.documentElement;d.lang="ar";d.dir="rtl"}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${cairo.variable} ${poppins.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: langScript }} /></head>
      <body  suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system">
          <I18nProvider>
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
