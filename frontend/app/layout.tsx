import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AnglerHub Malang - Premium Fishing Spot & Knowledge Base",
  description: "Explore the most complete fishing encyclopedia, spots, baits, and events in Malang. The premium ecosystem for passionate anglers.",
  keywords: ["fishing malang", "anglerhub", "fishing spots", "fish guide", "baits", "fishing events", "mancing malang"],
  openGraph: {
    title: "AnglerHub Malang",
    description: "Premium Fishing Spot Directory & Knowledge Base for Malang and East Java.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#000000] text-white flex flex-col">
        {children}
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#111',
            color: '#fff',
            border: '1px solid #333',
          },
          success: {
            iconTheme: {
              primary: '#ffd700',
              secondary: '#111',
            },
          },
        }} />
      </body>
    </html>
  );
}

