import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "llms.txt Scraper",
  description: "Download and concatenate all files from an llms.txt",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
