import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Shantell_Sans, Dela_Gothic_One } from "next/font/google";
import { profile } from "@/content/profile";
import "@/worlds/rakugaki/styles.css";
import WorldDock from "@/shared/WorldDock";
import { arrivalScript } from "@/shared/worlds";


// Display: a chunky grotesque, like comic-cover lettering. Body: a friendly sans.
// Hand: Shantell Sans, drawn from marker handwriting, for the accent word,
// eyebrows and margin notes. Dela Gothic One: the Japanese marks.
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"] });
const sans = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const hand = Shantell_Sans({ variable: "--font-shantell", subsets: ["latin"], axes: ["BNCE", "INFM"] });
const jp = Dela_Gothic_One({ variable: "--font-dela", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.tagline,
  openGraph: { title: `${profile.name} · ${profile.role}`, description: profile.tagline, type: "website" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4ecdd" },
    { media: "(prefers-color-scheme: dark)", color: "#16141a" },
  ],
};

// Runs before paint: apply a saved theme so there's no flash of the wrong one.
const noFlash = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${hand.variable} ${jp.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: arrivalScript + noFlash }} />
      </head>
      <body>
        {children}
        <WorldDock world="rakugaki" />
      </body>
    </html>
  );
}
