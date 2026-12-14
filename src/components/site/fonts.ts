import { Fragment_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";

// Editorial fonts from the home page design (code.html). Loaded in the site
// layout so the header and footer can use them too; page bodies keep Poppins.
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

export const editorialFonts = `${newsreader.variable} ${jakarta.variable} ${mono.variable}`;
