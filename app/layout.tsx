import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Tracker",
  description: "Track your classes by subject → paper → chapter → class",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
