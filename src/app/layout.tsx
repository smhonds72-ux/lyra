// src/app/layout.tsx
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
