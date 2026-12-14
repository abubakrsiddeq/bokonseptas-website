import { Fragment_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";

// Fonts for the home page design only; the rest of the site keeps Poppins.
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
  variable: "--font-fragment-mono",
});

export const homeFonts = `${newsreader.variable} ${jakarta.variable} ${mono.variable}`;
