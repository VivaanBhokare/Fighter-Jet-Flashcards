import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fighter Jet Flash Cards | Interactive Aircraft Encyclopedia",
  description: "Explore 8 major fighter jets with interactive flash cards. Learn about the F-22 Raptor, Su-57 Felon, F-35 Lightning II, Eurofighter Typhoon, Dassault Rafale, Chengdu J-20, Saab Gripen E, and F-15 Eagle with detailed specifications and stunning visuals.",
  keywords: ["fighter jets", "military aircraft", "aviation", "flash cards", "F-22", "F-35", "Su-57", "Eurofighter", "Rafale", "J-20", "Gripen", "F-15"],
  authors: [{ name: "Fighter Jet Flash Cards" }],
  openGraph: {
    title: "Fighter Jet Flash Cards | Interactive Aircraft Encyclopedia",
    description: "Explore 8 major fighter jets with interactive flash cards and detailed specifications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fighter Jet Flash Cards",
    description: "Explore 8 major fighter jets with interactive flash cards.",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

