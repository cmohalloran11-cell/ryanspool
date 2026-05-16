import type { Metadata } from "next";
import "./globals.css";
import ScrollReveal from "./scroll-reveal";

export const metadata: Metadata = {
  title: "Ryan's Pool Cleaning & Pressure Washing · Spring Hill, FL",
  description:
    "Weekly pool service and pressure washing across Hernando and Pasco counties. Family-owned by Ryan and his daughter. Reliable, on schedule. Call (352) 678-7901.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-slate-700 font-sans antialiased">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
