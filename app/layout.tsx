import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devansh Mishra — The Field Line",
  description: "A guided 3D portfolio and case studies by Devansh Mishra, covering Salesforce automation and offline-first web development."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
