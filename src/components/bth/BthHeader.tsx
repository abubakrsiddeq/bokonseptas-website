import { Img } from "@/components/Img";
import { PlayButton } from "./StoreButtons";

type Props = {
  /** "" on /botrygthjemme/ (in-page links), "/botrygthjemme/" on the sub pages */
  base?: string;
  /** Highlights a nav item on the sub pages */
  active?: "veiledning" | "personvern";
};

// Header shared by the three Bo Trygt Hjemme pages. Behaviour (language, menu, shadow) lives in BthController.
export function BthHeader({ base = "", active }: Props) {
  return (
    <header className="site-header">
      <div className="container">
        <div className="nav">
          <a className="brand" href={`${base}#hjem`}>
            <Img src="/img/bth/app-logo.png" alt="" width={42} height={42} loading="eager" />
            {" "}
            <span className="brand-text">
              <span className="brand-name">Bo Trygt Hjemme</span>
              {" "}
              <span className="brand-sub">
                <span data-l="no">fra Bo Konsept AS</span>
                <span data-l="en">by Bo Konsept AS</span>
              </span>
            </span>
          </a>
          <nav className="nav-links" aria-label="Hovedmeny" data-aria-no="Hovedmeny" data-aria-en="Main menu">
            <a href={`${base}#funksjoner`}><span data-l="no">Funksjoner</span><span data-l="en">Features</span></a>
            {" "}
            <a href={`${base}#slik-fungerer-det`}>
              <span data-l="no">Slik fungerer det</span>
              <span data-l="en">How it works</span>
            </a>
            {" "}
            <a href={`${base}#veiledning`} className={active === "veiledning" ? "active" : undefined}><span data-l="no">Veiledning</span><span data-l="en">Guide</span></a>
            {" "}
            <a href={`${base}#portal`}>Portal</a>
            {" "}
            <a href={`${base}#personvern`} className={active === "personvern" ? "active" : undefined}><span data-l="no">Personvern</span><span data-l="en">Privacy</span></a>
            {" "}
            <a href={`${base}#faq`}>FAQ</a>
          </nav>
          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Språk / Language">
              <button type="button" data-set-lang="no" aria-pressed="true" lang="no" title="Norsk">NO</button>
              {" "}
              <button type="button" data-set-lang="en" aria-pressed="false" lang="en" title="English">EN</button>
            </div>
            <a className="btn btn-primary btn-sm nav-dl" href={`${base}#last-ned`}>
              <span className="ms">download</span>
              <span data-l="no">Last ned</span>
              <span data-l="en">Download</span>
            </a>
            {" "}
            <button className="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Meny" data-aria-no="Meny" data-aria-en="Menu">
              <span className="ms">menu</span>
            </button>
          </div>
        </div>
      </div>
      <div className="mobile-menu" id="mobile-menu" hidden>
        <nav aria-label="Mobilmeny" data-aria-no="Mobilmeny" data-aria-en="Mobile menu">
          <a href={`${base}#funksjoner`}>
            <span className="ms">auto_awesome</span>
            <span data-l="no">Funksjoner</span>
            <span data-l="en">Features</span>
          </a>
          {" "}
          <a href={`${base}#roller`}>
            <span className="ms">groups</span>
            <span data-l="no">Roller</span>
            <span data-l="en">Roles</span>
          </a>
          {" "}
          <a href={`${base}#slik-fungerer-det`}>
            <span className="ms">route</span>
            <span data-l="no">Slik fungerer det</span>
            <span data-l="en">How it works</span>
          </a>
          {" "}
          <a href={`${base}#veiledning`}>
            <span className="ms">menu_book</span>
            <span data-l="no">Veiledning</span>
            <span data-l="en">Guide</span>
          </a>
          {" "}
          <a href={`${base}#portal`}><span className="ms">admin_panel_settings</span>Portal</a>
          {" "}
          <a href={`${base}#personvern`}>
            <span className="ms">shield_lock</span>
            <span data-l="no">Personvern</span>
            <span data-l="en">Privacy</span>
          </a>
          {" "}
          <a href={`${base}#faq`}>
            <span className="ms">help</span>
            <span data-l="no">Spørsmål og svar</span>
            <span data-l="en">FAQ</span>
          </a>
          {" "}
          <a href={`${base}#ressurser`}>
            <span className="ms">folder_open</span>
            <span data-l="no">Veiledning og personvern</span>
            <span data-l="en">Guide and privacy</span>
          </a>
          {" "}
          <a href={`${base}#kontakt`}>
            <span className="ms">support_agent</span>
            <span data-l="no">Kontakt</span>
            <span data-l="en">Contact</span>
          </a>
        </nav>
        <div className="store-row">
          <PlayButton />
        </div>
      </div>
    </header>
  );
}
