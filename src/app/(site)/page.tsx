import type { Metadata } from "next";
import { Hero } from "@/components/site/home/Hero";
import { Audience } from "@/components/site/home/Audience";
import { About } from "@/components/site/home/About";
import { Services } from "@/components/site/home/Services";
import { Reform } from "@/components/site/home/Reform";
import { LatestPosts } from "@/components/site/home/LatestPosts";
import { WhyUs } from "@/components/site/home/WhyUs";
import { homeFonts } from "@/components/site/home/fonts";
import { siteOg } from "@/lib/meta";
import { SITE } from "@/lib/site";

const TITLE = "Bo Konsept AS – velferdsteknologi og trygghet ved demens";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: siteOg({ title: TITLE, description: SITE.description, url: "/" }),
};

export default function HomePage() {
  return (
    <div className={`${homeFonts} bg-nordic-alabaster font-jakarta text-nordic-ink`}>
      <Hero />
      <Audience />
      <About />
      <Services />
      <Reform />
      <LatestPosts />
      <WhyUs />
    </div>
  );
}
