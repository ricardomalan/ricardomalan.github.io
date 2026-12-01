import type { Metadata, Viewport } from "next";
import { Bangers, Chakra_Petch, IBM_Plex_Sans, JetBrains_Mono, Permanent_Marker, Space_Grotesk } from "next/font/google";
import { UniverseProvider, universeBootScript } from "@/components/UniverseProvider";
import { profile } from "@/data/profile";
import { DEFAULT_UNIVERSE } from "@/data/universes";
import "./globals.css";

const sans = Space_Grotesk({ variable: "--font-sans-base", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-base", subsets: ["latin"] });
const manga = Bangers({ variable: "--font-manga", weight: "400", subsets: ["latin"] });
const neon = Chakra_Petch({ variable: "--font-neon", weight: ["600", "700"], subsets: ["latin"] });
const formal = IBM_Plex_Sans({ variable: "--font-formal", weight: ["400", "500", "600"], subsets: ["latin"] });
const street = Permanent_Marker({ variable: "--font-street", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: profile.summary,
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: "Uma carreira contada em temporadas, através do multiverso.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-universe={DEFAULT_UNIVERSE}
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${manga.variable} ${neon.variable} ${street.variable} ${formal.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: universeBootScript }} />
      </head>
      <body>
        <UniverseProvider>{children}</UniverseProvider>
      </body>
    </html>
  );
}
