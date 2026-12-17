import type { Metadata, Viewport } from "next";
import { Anton, Zen_Kaku_Gothic_New, Yuji_Syuku, Dela_Gothic_One, Shippori_Mincho_B1 } from "next/font/google";
import { profile } from "@/content/profile";
import "@/worlds/hanabi/styles.css";
import WorldDock from "@/shared/WorldDock";
import { arrivalScript } from "@/shared/worlds";


// Anton: tall, sharp poster lettering for headlines. Zen Kaku Gothic New: body.
// Yuji Syuku: brush calligraphy for the big kanji and seals. Dela Gothic One:
// heavy gothic for katakana sound effects. Shippori Mincho B1: episode labels.
// The Japanese faces ship as unicode-range slices, so only the glyphs on the page load.
const display = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const sans = Zen_Kaku_Gothic_New({ variable: "--font-zen", subsets: ["latin"], weight: ["400", "500", "700"], preload: false });
const brush = Yuji_Syuku({ variable: "--font-yuji", subsets: ["latin"], weight: "400", preload: false });
const gothic = Dela_Gothic_One({ variable: "--font-dela", subsets: ["latin"], weight: "400", preload: false });
const mincho = Shippori_Mincho_B1({ variable: "--font-shippori", subsets: ["latin"], weight: ["700", "800"], preload: false });

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.tagline,
  openGraph: { title: `${profile.name} · ${profile.role}`, description: profile.tagline, type: "website" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1e6d0" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a14" },
  ],
};

// Runs before paint: apply a saved theme so there's no flash of the wrong one,
// and mark the opening title card to play (once per visit, never with reduced motion).
const noFlash = `try{var d=document.documentElement,t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t;if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro=""}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${brush.variable} ${gothic.variable} ${mincho.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: arrivalScript + noFlash }} />
      </head>
      <body>
        {children}
        <WorldDock world="hanabi" />
      </body>
    </html>
  );
}
