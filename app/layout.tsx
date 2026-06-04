import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Downtime SMS Alerter — SMS alerts when your APIs go down",
  description: "Monitors your API endpoints and sends instant SMS alerts when they fail. Configurable retry logic and escalation rules via Twilio."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="90784d78-3454-4f7a-b0cc-20f6fd4383c3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
