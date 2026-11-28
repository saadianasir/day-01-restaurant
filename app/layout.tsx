import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Élan | A Table for the Senses",
  description:
    "Thoughtful seasonal cooking, generous pours, and evenings worth lingering over at Maison Élan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
