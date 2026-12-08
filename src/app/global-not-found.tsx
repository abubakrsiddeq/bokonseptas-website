import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./(site)/globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Siden finnes ikke - BO KONSEPT AS",
  robots: { index: false },
  icons: { icon: "/brand/icon-32.png" },
};

export default function GlobalNotFound() {
  return (
    <html lang="nb" className={poppins.variable}>
      <body>
        <main className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-cream px-6 py-20 text-center">
          <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgb(78_180_178/0.22),transparent_65%)]" />
          <div>
            <p className="text-[clamp(5rem,3rem+8vw,9rem)] leading-none font-semibold text-brand/30">404</p>
            <h1 className="mt-4 text-[clamp(1.8rem,1.3rem+2vw,2.6rem)] font-semibold text-ink">Siden finnes ikke</h1>
            <p className="mx-auto mt-4 max-w-md">
              Siden du leter etter er flyttet eller finnes ikke lenger.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="/" className="btn btn-primary">
                Hjem
              </a>
              <a href="/siste-nytt/" className="btn btn-light">
                Siste nytt
              </a>
              <a href="/kontakt-oss/" className="btn btn-light">
                Kontakt oss
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
