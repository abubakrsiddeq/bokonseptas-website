import type { Metadata } from "next";
import { editorialFonts } from "@/components/site/fonts";
import "./(site)/globals.css";

export const metadata: Metadata = {
  title: "Siden finnes ikke - BO KONSEPT AS",
  robots: { index: false },
  icons: { icon: "/brand/icon-32.png" },
};

export default function GlobalNotFound() {
  return (
    <html lang="nb" className={editorialFonts}>
      <body>
        <main className="grid min-h-svh place-items-center px-6 py-20 text-center">
          <div>
            <p className="font-editorial text-[clamp(5rem,3rem+8vw,9rem)] leading-none font-semibold text-nordic-teal/25">404</p>
            <span className="eyebrow mt-6">Bo Konsept AS</span>
            <h1 className="page-title mt-5">Siden finnes ikke</h1>
            <p className="mx-auto mt-4 max-w-md text-nordic-muted">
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
