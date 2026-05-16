import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noroc · Viaggio in Romania",
  description: "Compagno mobile-first per un roadtrip in Romania basato su dati locali curati.",
  applicationName: "Noroc",
  appleWebApp: {
    capable: true,
    title: "Noroc Romania",
    statusBarStyle: "black-translucent"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FCD116"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
