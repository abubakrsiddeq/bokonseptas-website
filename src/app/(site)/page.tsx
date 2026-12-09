import type { Metadata } from "next";
import { Hero } from "@/components/site/home/Hero";
import { About } from "@/components/site/home/About";
import { Services } from "@/components/site/home/Services";
import { Reform } from "@/components/site/home/Reform";
import { LatestPosts } from "@/components/site/home/LatestPosts";
import { Remember } from "@/components/site/home/Remember";
import { WhyUs } from "@/components/site/home/WhyUs";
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
    <>
      <Hero />
      <About />
      <Services />
      <Reform />
      <LatestPosts />
      <Remember />
      <WhyUs />
    </>
  );
}
