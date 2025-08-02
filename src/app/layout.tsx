import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Bio Generator - Wygeneruj profesjonalne bio",
  description: "Wygeneruj profesjonalne bio zawodowe w kilka sekund z pomocą AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
