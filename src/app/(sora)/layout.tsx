import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Instrument_Serif, Dela_Gothic_One } from "next/font/google";
import { profile } from "@/content/profile";
import "@/worlds/sora/styles.css";
import WorldDock from "@/shared/WorldDock";
import { arrivalScript, returnToWorldScript } from "@/shared/worlds";


// Display: expressive grotesque for headlines. Body: friendly geometric sans.
// Serif italic: the one emphasised word in a headline. Dela Gothic One: the
// Japanese accents (theme names and section marks), anime-poster style.
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"] });
const sans = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["italic"] });
const jp = Dela_Gothic_One({ variable: "--font-dela", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.tagline,
  openGraph: { title: `${profile.name} · ${profile.role}`, description: profile.tagline, type: "website" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0a22" },
  ],
};

// Runs before paint: apply a saved theme so there's no flash of the wrong one.
const noFlash = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${serif.variable} ${jp.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: returnToWorldScript + arrivalScript + noFlash }} />
      </head>
      <body>
        {children}
        <WorldDock world="sora" />
      </body>
    </html>
  );
}
