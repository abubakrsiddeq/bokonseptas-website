import { Fragment_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";

// Fonts of the editorial design (code.html), loaded once in the site layout:
// Plus Jakarta Sans for text, Newsreader for headings, Fragment Mono for numbers.
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const mono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  // Only small labels use it: not worth competing with the hero image for bandwidth
  preload: false,
  variable: "--font-fragment-mono",
});

export const editorialFonts = `${newsreader.variable} ${jakarta.variable} ${mono.variable}`;
