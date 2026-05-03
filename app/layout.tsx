import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runway Tracker — Burn rate alerts before you run out",
  description: "Connect your bank accounts, track burn rate, predict runway, and get weekly alerts. Built for pre-Series A founders managing $10K–$500K runway."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="82200aa7-04c0-4c17-9fa1-a60a8fa4cae3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
