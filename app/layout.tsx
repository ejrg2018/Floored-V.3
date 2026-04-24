import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Floored — Never overpay for tickets again",
  description:
    "Track ticket prices for UFC, NBA, NFL, F1, and concerts. Set price alerts, compare across StubHub, Ticketmaster, SeatGeek, and Vivid, and see how prices moved for similar events.",
  openGraph: {
    title: "Floored",
    description: "Never overpay for tickets again.",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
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
