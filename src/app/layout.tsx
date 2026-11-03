import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "B and Beyond — Building Beyond Expectations",
  description:
    "B and Beyond is a premium web solutions & custom software studio in Kozhikode, Kerala.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e2b19",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} wave`}>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <symbol id="b" viewBox="0 0 40 60">
              <path
                fill="currentColor"
                d="M0 2a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v8h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-8v10h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-8v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zM10 10v10h20V10zm0 20v20h20V30z"
                fillRule="evenodd"
              />
            </symbol>
          </defs>
        </svg>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
