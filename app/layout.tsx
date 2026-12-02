import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday Aarchi 💜 | A Special Surprise",
  description:
    "A beautiful birthday surprise made with love, special memories and happiness. Happy Birthday Aarchi!",
  keywords: [
    "Happy Birthday",
    "Aarchi",
    "Birthday Surprise",
    "Birthday Wishes",
  ],
  authors: [{ name: "Satish" }],
  openGraph: {
    title: "Happy Birthday Aarchi 💜",
    description:
      "A little website. A lot of love. A special birthday surprise.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10091f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}