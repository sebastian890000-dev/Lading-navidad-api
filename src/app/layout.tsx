import type { Metadata } from "next";
import { Geist, Mountains_of_Christmas } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const christmas = Mountains_of_Christmas({
  variable: "--font-christmas",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Feliz Navidad",
  description: "Cuenta regresiva para Navidad, tradiciones y recetas navideñas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${christmas.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
