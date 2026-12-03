import type { Metadata } from "next";
import { Inter, Space_Grotesk, Unbounded, Poppins, Fraunces, Lexend } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import AIChatWidget from "@/components/AIChatWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],   // 900 was declared and never used
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* PrepMate's own typeface. Loaded only so the HTML phone replica and the
   design-system specimen are set in the font the product actually uses —
   otherwise the live mockup renders in Inter while the screenshots beside it
   and the system documenting it are Poppins. Weights limited to the four the
   PrepMate type scale defines: regular, medium, semibold, bold. */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* Only the wordmark uses Unbounded — the navbar lockup and the hero
   letterforms — and both set 500. The other four weights were never rendered.
   Narrowing to one weight cut the served file from 51.2 KB to 20.4 KB: with a
   single weight next/font ships a static instance instead of the full variable
   face. Measured, not assumed — the @font-face rules all point at one file per
   family either way, which makes this look free when it is not. */
/* Trial pairing for the PrepMate replica only — Fraunces headlines over Lexend
   body. Lexend was developed with reading-proficiency research, which is an
   argument an SAT prep product can actually make. Fraunces replaced Instrument
   Serif here because Instrument ships Regular only: its headlines came out
   lighter than the 16px labels beneath them and the hierarchy inverted. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  // No `weight`: Fraunces is variable, and per the next/font docs a variable
  // font omits it. Asking for static instances of a multi-axis face (opsz,
  // SOFT, WONK) builds a URL Turbopack's resolver rejects outright. Only the
  // wght axis ships by default, so opsz stays fixed — fine for two headings.
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Galina Kupina — UX Designer Portfolio",
  description: "UX Designer specializing in UX Research, UX/UI Design, and AI Product Experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${unbounded.variable} ${poppins.variable} ${fraunces.variable} ${lexend.variable}`}>
      <body className="font-body bg-white text-[#1a1a1a] antialiased overflow-x-hidden">
        <CustomCursor />
        {children}
        <AIChatWidget />
      </body>
    </html>
  );
}
