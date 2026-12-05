import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, DM_Serif_Display, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

const display = localFont({
  src: "../../public/fonts/roboto-serif-cond.woff2",
  variable: "--font-roboto-serif-cond",
  weight: "400",
  display: "swap",
  preload: true,
});
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Wunna Aung - Software Engineer Portfolio",
  description:
    "Wunna Aung, software engineer. Case files of business software built in Yangon and Bangkok: AI agent workflows, a coworking PMS, a competition platform and an industrial laundry system.",
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = { themeColor: "#10141d", colorScheme: "dark" };

/**
 * Runs before paint. Enables the motion layer (`html.js`) only when motion is allowed,
 * plays the hero once per session, and falls back to the final state if hydration stalls.
 */
const boot = `(function(){var d=document.documentElement;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js');if(sessionStorage.getItem('heroSeen')==='1')d.classList.add('hero-instant');sessionStorage.setItem('heroSeen','1')}catch(e){}setTimeout(function(){if(!window.__wReady){d.classList.add('hero-instant');d.classList.remove('js')}},4000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${cormorant.variable} ${dmSerif.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body id="top">
        {children}
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
