import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Draped - AI Fashion Visualization",
  description: "Turn fashion sketches into editorial renderings on diverse human models."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
