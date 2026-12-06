import type { Metadata } from "next";
import Script from "next/script";
import { Kanit, Shadows_Into_Light } from "next/font/google";
import PortfolioLoader from "./PortfolioLoader";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const shadowsIntoLight = Shadows_Into_Light({
  variable: "--font-shadows",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-omega-sand-89.vercel.app"),
  title: "Adam Mbori | Creative Developer & AI Builder",
  description:
    "The personal portfolio of Adam Mbori (Uncbatman): creative websites, practical AI integrations, and automations built with curiosity.",
  openGraph: {
    title: "Adam Mbori | Creative Developer & AI Builder",
    description:
      "Creative websites, practical AI integrations, and automations—built with curiosity by Adam Mbori.",
    type: "website",
    images: ["/projects/nextlevel-3.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Mbori | Creative Developer & AI Builder",
    description:
      "Creative websites, practical AI integrations, and automations—built with curiosity by Adam Mbori.",
    images: ["/projects/nextlevel-3.webp"],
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
      className={`${kanit.variable} ${shadowsIntoLight.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body>
        <Script id="portfolio-theme-init" strategy="beforeInteractive">
          {`(function(){try{var theme=localStorage.getItem("adam-portfolio-theme");if(theme==="light"||theme==="dark"){document.documentElement.dataset.theme=theme;}}catch(_){}})();`}
        </Script>
        <PortfolioLoader />
        {children}
      </body>
    </html>
  );
}
