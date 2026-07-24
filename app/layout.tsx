import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONADI Home Developers",
  description:
    "Professional House Construction, Renovation, Architectural Design and Engineering Services in Sri Lanka.",
  keywords: [
    "ONADI",
    "Home Developers",
    "Construction",
    "House Builders",
    "Sri Lanka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}