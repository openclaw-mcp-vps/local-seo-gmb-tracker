import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LocalRank — Google My Business Tracker",
  description: "Monitor Google My Business rankings and competitor changes. Track local search rankings, GMB post performance, and competitor activity with automated alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c5cde089-74dc-412a-afe6-8e88a03f372b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
