import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lilish Beauty Empire | Luxury Hair, Salon & Spa — Port Harcourt",
  description:
    "Shop luxury wigs, hair care, skincare, body care, diffusers & beauty essentials or book salon & spa services at Lilish Beauty Empire — No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt.",
  applicationName: "Lilish Beauty Empire",
  keywords: [
    "Lilish Beauty Empire",
    "Port Harcourt salon",
    "wigs",
    "hair care",
    "skincare",
    "body care",
    "diffusers",
    "beauty store",
    "Port Harcourt",
    "Nigeria",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${greatVibes.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-[100dvh] w-full bg-black text-[#E01936] font-sans selection:bg-[#E01936] selection:text-white">
        {children}
      </body>
    </html>
  );
}
