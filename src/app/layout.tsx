import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Engineer Precision — Senior Next.js Developer",
  description:
    "Portfolio of a Senior Next.js Developer operating at the intersection of deep engineering architecture and uncompromising artistic direction.",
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
