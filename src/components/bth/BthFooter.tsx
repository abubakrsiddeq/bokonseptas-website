import { Img } from "@/components/Img";
import { APP_STORE_URL, PLAY_URL } from "./StoreButtons";

// Footer shared by the three Bo Trygt Hjemme pages.
export function BthFooter({ base = "" }: { base?: string }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href={`${base}#hjem`}>
              <Img src="/img/bth/app-logo.png" alt="" width={42} height={42} />
              {" "}
              <span className="brand-text">
                <span className="brand-name">Bo Trygt Hjemme</span>
                <span className="brand-sub">
                  <span data-l="no">fra Bo Konsept AS</span>
                  <span data-l="en">by Bo Konsept AS</span>
                </span>
              </span>
            </a>
            <p data-l="no">
              Trygghet, mestring og selvstendighet i hverdagen – for den som bor hjemme, og for familien rundt.
            </p>
            <p data-l="en">
              Safety, mastery and independence in everyday life – for the person at home, and for the family around them.
            </p>
          </div>
          <div className="foot-col">
            <h4 data-l="no">Produkt</h4>
            <h4 data-l="en">Product</h4>
            <ul>
              <li><a href={`${base}#funksjoner`}><span data-l="no">Funksjoner</span><span data-l="en">Features</span></a></li>
              <li><a href={`${base}#roller`}><span data-l="no">Roller</span><span data-l="en">Roles</span></a></li>
              <li>
                <a href={`${base}#slik-fungerer-det`}>
                  <span data-l="no">Slik fungerer det</span>
                  <span data-l="en">How it works</span>
                </a>
              </li>
              <li>
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer">
                  Google Play
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
              <li>
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                  App Store
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="foot-col">
            <h4 data-l="no">Hjelp</h4>
            <h4 data-l="en">Help</h4>
            <ul>
              <li>
                <a href={`${base}#veiledning`}>
                  <span data-l="no">Installasjonsveiledning</span>
                  <span data-l="en">Installation guide</span>
                </a>
              </li>
              <li>
                <a href="/botrygthjemme/hvordan-bruke-appen/">
                  <span data-l="no">Brukerveiledning</span>
                  <span data-l="en">User guide</span>
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
              <li><a href={`${base}#faq`}><span data-l="no">Spørsmål og svar</span><span data-l="en">FAQ</span></a></li>
              <li>
                <a href="https://portal.bokonseptas.no/" target="_blank" rel="noopener noreferrer">
                  Portal
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
              <li><a href={`${base}#kontakt`}><span data-l="no">Kontakt oss</span><span data-l="en">Contact us</span></a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4 data-l="no">Juridisk</h4>
            <h4 data-l="en">Legal</h4>
            <ul>
              <li>
                <a href="/botrygthjemme-personvernerklaering/">
                  <span data-l="no">Personvernerklæring</span>
                  <span data-l="en">Privacy policy</span>
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
              <li>
                <a href={`${base}#personvern`}><span data-l="no">Dine rettigheter</span><span data-l="en">Your rights</span></a>
              </li>
              <li>
                <a href="/">
                  bokonseptas.no
                  <span className="ms">arrow_outward</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            ©{" "}
            <span id="yr">{new Date().getFullYear()}</span>
            {" "}Bo Konsept AS.{" "}
            <span data-l="no">Alle rettigheter forbeholdt.</span>
            <span data-l="en">All rights reserved.</span>
          </span>
          {" "}
          <span>
            <span data-l="no">Utviklet av </span>
            <span data-l="en">Developed by </span>
            <a className="bkr-credit" href="https://bkrtechsolutions.com.pk" target="_blank" rel="noopener noreferrer">
              <Img src="/img/bth/bkr-symbol-light.png" alt="" width={40} height={14} />
              BKR Tech Solutions
            </a>
          </span>
        </div>
        <div className="foot-mark" aria-hidden="true">Bo Trygt Hjemme</div>
      </div>
    </footer>
  );
}
