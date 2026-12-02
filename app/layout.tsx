import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Humble Club — Movement, Recovery & Wellness in Kedungu",
  description:
    "A wellness club in Kedungu, Bali, bringing together gym, recovery, classes, café and co-working.",
  icons: { icon: "/images/humble-club-logo-beige-rgb.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={archivo.variable}>{children}</body>
    </html>
  );
}
