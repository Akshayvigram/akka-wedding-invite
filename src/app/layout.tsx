import type { Metadata } from "next";
import { Cormorant_Garamond, Tangerine, EB_Garamond } from "next/font/google";
import "./globals.css";
import SideVine from "@/components/decor/SideVine";
import PetalsRain from "@/components/decor/PetalsRain";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const script = Tangerine({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["700"],
});

const body = EB_Garamond({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const title = "Nirmal & Sivadharshini - Wedding Invitation";
const description =
  "Join us as we celebrate the wedding of Nirmal Vijay R & Sivadharshini A K, December 2026, Samayapuram.";

export const metadata: Metadata = {
  title,
  description,
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nirmal & Sivadharshini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${script.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-[var(--maroon)]">
        <PetalsRain />
        <SideVine side="left" />
        <SideVine side="right" />
        <div className="relative z-10 flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
