import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bilal & Co | Moving Pakistan Forward",
  description: "Elite Logistics and Freight Solutions since 2008.",
  openGraph: {
    title: 'Bilal & Co | Elite Logistics & Freight',
    description: 'Moving Pakistan Forward since 2008. Road Freight, Warehousing, and Cold Chain solutions.',
    url: 'https://bilalandco.net',
    siteName: 'Bilal & Co',
    images: [{ url: '/favicon.ico', width: 800, height: 600 }], // Points to your logo
    locale: 'en_PK',
    type: 'website',
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      {/* Ensure NO max-width or centering is applied here */}
      <body className="min-h-full flex flex-col m-0 p-0">
        {children}
      </body>
    </html>
  );
}