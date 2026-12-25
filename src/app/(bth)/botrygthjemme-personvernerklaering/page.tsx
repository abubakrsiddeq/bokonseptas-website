/* eslint-disable react/no-unescaped-entities -- policy text is kept exactly as published */
import type { Metadata } from "next";
import { BthController, type BthMeta } from "@/components/bth/BthController";
import { BthFooter } from "@/components/bth/BthFooter";
import { BthHeader } from "@/components/bth/BthHeader";
import { JsonLd } from "@/components/JsonLd";
import { bthOg } from "@/lib/meta";
import { breadcrumbJsonLd, graph } from "@/lib/seo";

// https://bokonseptas.no/botrygthjemme-personvernerklaering/ – the privacy policy linked from Google Play.
// Text is as published (Norwegian and English), with æ, ø and å restored where the
// original spelled them out as ae, oe and aa; the layout is new.

const META: BthMeta = {
  no: {
    t: "Personvernerklæring for appen Bo Trygt Hjemme",
    d: "Appen Bo Trygt Hjemme behandler blant annet posisjon. Her står hva som samles inn, hva det brukes til, hvor lenge det lagres og hvilke rettigheter du har.",
  },
  en: {
    t: "Privacy policy for the Bo Trygt Hjemme app",
    d: "The Bo Trygt Hjemme app processes location, among other data. Here you can read what is collected, what it is used for, how long it is kept and your rights.",
  },
};

export const metadata: Metadata = {
  title: { absolute: META.no.t },
  description: META.no.d,
  alternates: { canonical: "/botrygthjemme-personvernerklaering/" },
  openGraph: bthOg({ title: META.no.t, description: META.no.d, url: "/botrygthjemme-personvernerklaering/" }),
};

const TOC: [n: number, no: string, en: string][] = [
  [1, "Hvilke opplysninger vi samler inn", "Information We Collect"],
  [2, "Hvordan vi bruker opplysningene", "How We Use Your Information"],
  [3, "Rettslig grunnlag", "Legal Bases"],
  [4, "Tillatelser appen ber om", "App Permissions We Request"],
  [5, "Tredjepartstjenester og deling av data", "Third-Party Services and Data Sharing"],
  [6, "Lagringstid", "Data Retention"],
  [7, "Sikkerhet", "Security"],
  [8, "Internasjonale overføringer", "International Data Transfers"],
  [9, "Dine rettigheter", "Your Privacy Rights"],
  [10, "Barns personvern", "Children's Privacy"],
  [11, "Endringer i erklæringen", "Changes to This Policy"],
  [12, "Kontakt oss", "Contact Us"],
];

function TocLinks() {
  return (
    <nav aria-label="Innhold" data-aria-no="Innhold" data-aria-en="Contents">
      {TOC.map(([n, no, en]) => (
        <a key={n} href={`#seksjon-${n}`}>
          <span className="n">{String(n).padStart(2, "0")}</span>
          <span>
            <span data-l="no">{no}</span>
            <span data-l="en">{en}</span>
          </span>
        </a>
      ))}
    </nav>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbJsonLd([
            { name: "Bo Trygt Hjemme", path: "/botrygthjemme/" },
            { name: "Personvernerklæring", path: "/botrygthjemme-personvernerklaering/" },
          ]),
        )}
      />
      <BthHeader base="/botrygthjemme/" active="personvern" />

      <main id="main">
        <section className="doc-hero">
          <div className="container">
            <nav className="crumbs reveal" aria-label="Brødsmuler" data-aria-no="Brødsmuler" data-aria-en="Breadcrumbs">
              <a href="/botrygthjemme/">Bo Trygt Hjemme</a>
              <span className="sep" aria-hidden="true">
                ›
              </span>
              <span>
                <span data-l="no">Personvernerklæring</span>
                <span data-l="en">Privacy Policy</span>
              </span>
            </nav>
            <span className="pill reveal" style={{ "--d": 1 } as React.CSSProperties}>
              <span className="dot" />
              <span>
                <span data-l="no">Google Play-kompatibel personvernside</span>
                <span data-l="en">Google Play compliant privacy page</span>
              </span>
            </span>
            <h1 className="reveal" style={{ "--d": 2 } as React.CSSProperties}>
              <span data-l="no">Personvernerklæring</span>
              <span data-l="en">Privacy Policy</span>
            </h1>
            <p className="lead reveal" style={{ "--d": 3 } as React.CSSProperties}>
              <span data-l="no">
                Denne siden forklarer hvordan Bo Trygt Hjemme samler inn, bruker, lagrer og beskytter personopplysninger i
                appen.
              </span>
              <span data-l="en">
                This page explains how Bo Trygt Hjemme collects, uses, stores, and protects personal data in the app.
              </span>
            </p>
            <div className="hero-switch reveal" style={{ "--d": 4 } as React.CSSProperties}>
              <div className="lang-toggle" role="group" aria-label="Language switcher">
                <button type="button" data-set-lang="no" aria-pressed="true" lang="no">
                  Norsk
                </button>
                <button type="button" data-set-lang="en" aria-pressed="false" lang="en">
                  English
                </button>
              </div>
            </div>
            <div className="meta-row reveal" style={{ "--d": 5 } as React.CSSProperties}>
              <span>
                <span className="ms">smartphone</span>
                <span>
                  App: <b>Bo Trygt Hjemme</b>
                </span>
              </span>
              <span>
                <span className="ms">event_available</span>
                <span>
                  <span data-l="no">Gjelder fra</span>
                  <span data-l="en">Effective date</span>: <b>22 April 2026</b>
                </span>
              </span>
              <span>
                <span className="ms">update</span>
                <span>
                  <span data-l="no">Sist oppdatert</span>
                  <span data-l="en">Last updated</span>: <b>22 April 2026</b>
                </span>
              </span>
            </div>
          </div>
        </section>

        <div className="container doc-layout">
          <aside className="toc" data-toc>
            <p className="toc-label">
              <span data-l="no">Innhold</span>
              <span data-l="en">Contents</span>
            </p>
            <TocLinks />
          </aside>

          <div className="doc-body">
            <details className="toc-m">
              <summary>
                <span className="ms">toc</span>
                <span>
                  <span data-l="no">Innhold</span>
                  <span data-l="en">Contents</span>
                </span>
                <span className="ms chev">expand_more</span>
              </summary>
              <TocLinks />
            </details>

            <section className="doc-sec policy-intro-card reveal">
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Denne personvernerklæringen gjelder for mobilapplikasjonen{" "}
                  <strong>Bo Trygt Hjemme</strong>
                  {" "}("appen", "vi", "oss" eller "vår"). Erklæringen er laget for brukere av appen og for krav knyttet til publisering i appbutikker, inkludert Google Play.
                </p>
              </div>
              <div data-l="en">
                <p>
                  This Privacy Policy applies to the{" "}
                  <strong>Bo Trygt Hjemme</strong>
                  {" "}mobile application ("the App", "we", "our", or "us"). It is intended for app users and for app store compliance, including Google Play requirements.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-1" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">1</span>
                <h2>
                  <span className="sr-only">1. </span>
                  <span data-l="no">Hvilke opplysninger vi samler inn</span>
                  <span data-l="en">Information We Collect</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <h3>1.1 Konto- og identitetsopplysninger</h3>
                <p>Når du oppretter og bruker en konto, kan vi behandle:</p>
                <ul>
                  <li>Fullt navn</li>
                  <li>E-postadresse</li>
                  <li>Fødselsnummer eller annet ID-nummer som brukeren selv legger inn</li>
                  <li>Telefonnummer</li>
                  <li>Adresse</li>
                  <li>Kjønn, dersom dette oppgis</li>
                  <li>Brukerrolle i gruppe, for eksempel administrator, medlem eller spesialrolle</li>
                </ul>
                <h3>1.2 Lokasjonsdata</h3>
                <p>
                  Appen behandler presise lokasjonsdata, inkludert breddegrad, lengdegrad og tilknyttet metadata, for sikkerhetsfunksjoner og gruppeoversikt. Avhengig av rolle og innstillinger kan lokasjon behandles både i forgrunn og bakgrunn, også når appen ikke er aktivt åpen.
                </p>
                <ul>
                  <li>Tidspunkt for siste lokasjonsoppdatering</li>
                  <li>Status for deling av lokasjon</li>
                  <li>Tilstedeværelses- eller heartbeat-tidspunkt for online/offline-status</li>
                </ul>
                <h3>1.3 Samtale- og kommunikasjonsdata</h3>
                <p>For å støtte sanntidssamtaler og varslingsfunksjoner behandler vi:</p>
                <ul>
                  <li>
                    Samtalemetadata, som samtale-ID, gruppe-ID, kanalnavn, innringer-ID, deltakere, status og tidsstempler
                  </li>
                  <li>Data om innkommende samtaler, som navn på innringer, gruppenavn, mottaker og samtalestatus</li>
                  <li>Tilgang til mikrofon for taleanrop</li>
                  <li>Tilgang til kamera der dette er relevant for samtale- eller mediefunksjoner</li>
                </ul>
                <p>
                  <strong>Viktig:</strong>
                  {" "}Selve lyd- og videotransporten for samtaler leveres via integrerte tredjepartstjenester, se punkt 5.
                </p>
                <h3>1.4 Varsler og enhetstoken</h3>
                <p>For å sende sikkerhetsvarsler og samtalevarsler behandler vi:</p>
                <ul>
                  <li>Push-token, for eksempel FCM-token</li>
                  <li>Interaksjoner med varsler, for eksempel godta eller avslå innkommende samtale</li>
                  <li>Brukerens varslingsinnstillinger</li>
                </ul>
                <h3>1.5 Gruppedata og sikkerhetsvarsler</h3>
                <p>Når du bruker gruppe- og sikkerhetsfunksjoner, kan vi behandle:</p>
                <ul>
                  <li>Gruppedetaljer, som gruppenavn, gruppekode, medlemskap og administratorroller</li>
                  <li>Sikkerhetsvarsler, inkludert type varsel, avsender, tidsstempel og eventuell lokasjon</li>
                  <li>Varslingshistorikk knyttet til slike hendelser</li>
                  <li>Valgfrie gruppebilder eller bilder lastet opp av autoriserte brukere</li>
                </ul>
                <h3>1.6 Tillatelser og enhetsstatus</h3>
                <p>For driftssikkerhet og pålitelig funksjon kan vi lagre:</p>
                <ul>
                  <li>Status for lokasjonstillatelse</li>
                  <li>Status for varslingstillatelse</li>
                  <li>Status for mikrofontillatelse</li>
                  <li>Status for kameratillatelse</li>
                  <li>Om lokasjonstjenester er aktivert eller deaktivert</li>
                  <li>Innloggingsstatus og tidspunkt for siste kontroll av tillatelser</li>
                </ul>
              </div>
              <div data-l="en">
                <h3>1.1 Account and Identity Information</h3>
                <p>When you create and use an account, we may process:</p>
                <ul>
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>National or personal ID number entered by the user</li>
                  <li>Phone number</li>
                  <li>Address</li>
                  <li>Gender, if provided</li>
                  <li>User role in a group, such as admin, member, or special role</li>
                </ul>
                <h3>1.2 Location Data</h3>
                <p>
                  The App processes precise location data, including latitude, longitude, and related metadata, for safety features and group visibility. Depending on role and settings, location may be processed in both foreground and background, including when the App is not actively open.
                </p>
                <ul>
                  <li>Last location update timestamp</li>
                  <li>Location-sharing status</li>
                  <li>Presence or heartbeat timestamp for online or offline status</li>
                </ul>
                <h3>1.3 Call and Communication Data</h3>
                <p>To support real-time calls and alerts, we process:</p>
                <ul>
                  <li>
                    Call metadata such as call ID, group ID, channel name, caller ID, participant IDs, status, and timestamps
                  </li>
                  <li>Incoming call event data such as caller name, group name, recipient ID, and call status</li>
                  <li>Microphone access for voice calling</li>
                  <li>Camera access where relevant to call or media features</li>
                </ul>
                <p>
                  <strong>Important:</strong>
                  {" "}Voice and video transport for calls is handled by integrated third-party communication services. See Section 5.
                </p>
                <h3>1.4 Notifications and Device Tokens</h3>
                <p>To deliver call and safety notifications, we process:</p>
                <ul>
                  <li>Push tokens, such as FCM tokens</li>
                  <li>Notification interaction events, such as accepting or declining an incoming call</li>
                  <li>User notification preferences</li>
                </ul>
                <h3>1.5 Group and Safety Alert Data</h3>
                <p>When you use group and safety features, we may process:</p>
                <ul>
                  <li>Group details such as group name, group code, memberships, and admin assignments</li>
                  <li>Safety alert records, including alert type, sender, timestamps, and optional location</li>
                  <li>Notification history linked to those events</li>
                  <li>Optional group images or photos uploaded by authorized users</li>
                </ul>
                <h3>1.6 Permission and Device Status Data</h3>
                <p>For reliability and operational safety, we may store:</p>
                <ul>
                  <li>Location permission status</li>
                  <li>Notification permission status</li>
                  <li>Microphone permission status</li>
                  <li>Camera permission status</li>
                  <li>Whether device location services are enabled or disabled</li>
                  <li>Login status and timestamp of the last permission check</li>
                </ul>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-2" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">2</span>
                <h2>
                  <span className="sr-only">2. </span>
                  <span data-l="no">Hvordan vi bruker opplysningene</span>
                  <span data-l="en">How We Use Your Information</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>Vi bruker personopplysningene for å:</p>
                <ul>
                  <li>Opprette og administrere brukerkontoer</li>
                  <li>Autentisere brukere og sikre tilgang til appen</li>
                  <li>Opprette og administrere grupper og medlemskap</li>
                  <li>Tilby lokasjonsdeling for trygghet og sikkerhet</li>
                  <li>Aktivere sanntidsfunksjoner for samtaler og deltakelse</li>
                  <li>Sende push-varsler for samtaler og sikkerhetshendelser</li>
                  <li>Vise oppdatert tilstedeværelsesstatus i en sikkerhetskontekst</li>
                  <li>Vedlikeholde tjenesten, feilsoke og forebygge misbruk</li>
                </ul>
              </div>
              <div data-l="en">
                <p>We use personal data to:</p>
                <ul>
                  <li>Create and manage user accounts</li>
                  <li>Authenticate users and secure access to the App</li>
                  <li>Create and manage groups and memberships</li>
                  <li>Provide safety-focused location sharing</li>
                  <li>Enable real-time calling and participation features</li>
                  <li>Deliver push notifications for calls and safety events</li>
                  <li>Provide updated presence status in a safety context</li>
                  <li>Maintain the service, troubleshoot issues, and prevent misuse</li>
                </ul>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-3" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">3</span>
                <h2>
                  <span className="sr-only">3. </span>
                  <span data-l="no">Rettslig grunnlag</span>
                  <span data-l="en">Legal Bases</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Der personvernregelverk som GDPR gjelder, behandler vi personopplysninger basert på ett eller flere av følgende grunnlag:
                </p>
                <ul>
                  <li>Avtaleoppfyllelse, for å levere appens kjernefunksjoner</li>
                  <li>Berettigede interesser, som sikkerhet, stabilitet og forebygging av misbruk</li>
                  <li>Samtykke, der dette kreves, spesielt ved enkelte tillatelser</li>
                  <li>Rettslige forpliktelser, der dette er aktuelt</li>
                </ul>
              </div>
              <div data-l="en">
                <p>
                  Where privacy laws such as the GDPR apply, we process personal data under one or more of the following legal bases:
                </p>
                <ul>
                  <li>Performance of a contract, to provide the core functionality of the App</li>
                  <li>Legitimate interests, such as safety, service integrity, and prevention of misuse</li>
                  <li>Consent, where required, especially for certain permissions</li>
                  <li>Legal obligations, where applicable</li>
                </ul>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-4" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">4</span>
                <h2>
                  <span className="sr-only">4. </span>
                  <span data-l="no">Tillatelser appen ber om</span>
                  <span data-l="en">App Permissions We Request</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Avhengig av enhet, plattform og funksjoner du velger å bruke, kan appen be om følgende tillatelser:
                </p>
                <ul>
                  <li>Presis eller omtrentlig lokasjon, inkludert bakgrunnslokasjon</li>
                  <li>Mikrofon</li>
                  <li>Kamera</li>
                  <li>Varsler</li>
                  <li>Forgrunns- og bakgrunnstjenester som er nødvendige for lokasjon og samtalefunksjoner</li>
                </ul>
                <p>
                  Du kan når som helst trekke tilbake tillatelser via innstillingene på enheten din. Enkelte funksjoner kan da bli utilgjengelige eller fungere begrenset.
                </p>
              </div>
              <div data-l="en">
                <p>
                  Depending on your device, platform, and the features you choose to use, the App may request the following permissions:
                </p>
                <ul>
                  <li>Precise or approximate location, including background location</li>
                  <li>Microphone</li>
                  <li>Camera</li>
                  <li>Notifications</li>
                  <li>Foreground and background service permissions needed for location and calling behavior</li>
                </ul>
                <p>
                  You can withdraw permissions at any time through your device settings. Some features may stop working or work in a limited way if permissions are denied.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-5" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">5</span>
                <h2>
                  <span className="sr-only">5. </span>
                  <span data-l="no">Tredjepartstjenester og deling av data</span>
                  <span data-l="en">Third-Party Services and Data Sharing</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Vi bruker betrodde tjenesteleverandører for å drifte appen. Opplysninger deles bare i den grad det er nødvendig for å levere funksjonaliteten.
                </p>
                <ul>
                  <li>
                    <strong>Supabase</strong>
                    : autentisering, database, sanntidsabonnementer, serverfunksjoner og lagring
                  </li>
                  <li>
                    <strong>Google Firebase Cloud Messaging (FCM)</strong>
                    : levering av push-varsler for samtaler og sikkerhetshendelser
                  </li>
                  <li><strong>Agora</strong>: sanntids transport av lyd og video ved samtaler</li>
                </ul>
                <p>Basert på dagens implementasjon bruker appen ikke tredjeparts annonse-SDK-er.</p>
              </div>
              <div data-l="en">
                <p>
                  We use trusted service providers to operate the App. Data is shared only where needed to provide functionality.
                </p>
                <ul>
                  <li>
                    <strong>Supabase</strong>
                    : authentication, database, real-time subscriptions, server functions, and storage
                  </li>
                  <li>
                    <strong>Google Firebase Cloud Messaging (FCM)</strong>
                    : delivery of push notifications for calls and safety alerts
                  </li>
                  <li><strong>Agora</strong>: real-time audio and video transport for calls</li>
                </ul>
                <p>Based on the current implementation, the App does not use third-party advertising SDKs.</p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-6" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">6</span>
                <h2>
                  <span className="sr-only">6. </span>
                  <span data-l="no">Lagringstid</span>
                  <span data-l="en">Data Retention</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Vi lagrer personopplysninger så lenge det er nødvendig for å levere tjenesten, opprettholde sikkerhetsfunksjoner, løse tvister og oppfylle lovkrav. Lagringstiden kan variere mellom ulike datatyper:
                </p>
                <ul>
                  <li>Konto- og profildata lagres så lenge kontoen er aktiv</li>
                  <li>
                    Gruppe-, samtale- og varslingshistorikk lagres så lenge det er relevant for drift og sikkerhet
                  </li>
                  <li>
                    Lokasjons- og statusfelt oppdateres eller slettes i henhold til appens logikk og gruppens livssyklus
                  </li>
                  <li>Push-token lagres og ryddes opp dersom de blir ugyldige</li>
                </ul>
              </div>
              <div data-l="en">
                <p>
                  We retain personal data for as long as needed to provide the service, maintain safety features, resolve disputes, and comply with legal obligations. Retention may vary depending on the type of data:
                </p>
                <ul>
                  <li>Account and profile data is retained while the account remains active</li>
                  <li>Group, call, and alert history is retained while relevant for operations and safety</li>
                  <li>
                    Location and status fields are updated or cleared according to the App's logic and group lifecycle
                  </li>
                  <li>Push tokens are retained and cleaned up when they become invalid</li>
                </ul>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-7" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">7</span>
                <h2>
                  <span className="sr-only">7. </span>
                  <span data-l="no">Sikkerhet</span>
                  <span data-l="en">Security</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Vi bruker rimelige tekniske og organisatoriske tiltak for å beskytte personopplysninger, inkludert tilgangskontroll, autentisering og rollebaserte tilganger der det er relevant. Ingen overføring eller lagring er likevel hundre prosent sikker.
                </p>
              </div>
              <div data-l="en">
                <p>
                  We use reasonable technical and organizational measures to protect personal data, including access controls, authentication, and role-based permissions where relevant. However, no method of transmission or storage is completely secure.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-8" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">8</span>
                <h2>
                  <span className="sr-only">8. </span>
                  <span data-l="no">Internasjonale overføringer</span>
                  <span data-l="en">International Data Transfers</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Opplysningene dine kan bli behandlet i andre land enn landet du befinner deg i, avhengig av hvor infrastrukturen og tjenesteleverandørene våre opererer. Ved behov bruker vi egnede sikkerhetstiltak etter gjeldende regelverk.
                </p>
              </div>
              <div data-l="en">
                <p>
                  Your information may be processed in countries other than your own, depending on where our infrastructure and service providers operate. Where required, we rely on appropriate safeguards under applicable law.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-9" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">9</span>
                <h2>
                  <span className="sr-only">9. </span>
                  <span data-l="no">Dine rettigheter</span>
                  <span data-l="en">Your Privacy Rights</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Avhengig av hvilket land eller hvilken region du tilhører, kan du ha rett til innsyn, retting, sletting, begrensning, dataportabilitet eller å protestere mot behandling. Der behandlingen bygger på samtykke, kan dette trekkes tilbake.
                </p>
                <p>Kontakt oss via opplysningene nedenfor dersom du vil utøve rettighetene dine.</p>
              </div>
              <div data-l="en">
                <p>
                  Depending on your country or region, you may have rights to access, correct, delete, restrict, port, or object to the processing of your personal data. Where processing is based on consent, you may withdraw that consent.
                </p>
                <p>Please contact us using the details below if you want to exercise your rights.</p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-10" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">10</span>
                <h2>
                  <span className="sr-only">10. </span>
                  <span data-l="no">Barns personvern</span>
                  <span data-l="en">Children's Privacy</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Appen er ikke ment for barn under minstealder etter lokal lovgivning. Vi samler ikke bevisst inn personopplysninger fra barn i strid med gjeldende regler.
                </p>
              </div>
              <div data-l="en">
                <p>
                  The App is not intended for children under the minimum age required by local law. We do not knowingly collect personal data from children in violation of applicable law.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-11" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">11</span>
                <h2>
                  <span className="sr-only">11. </span>
                  <span data-l="no">Endringer i erklæringen</span>
                  <span data-l="en">Changes to This Policy</span>
                </h2>
              </div>
              <div className="policy-body">
              <div data-l="no">
                <p>
                  Vi kan oppdatere denne personvernerklæringen fra tid til annen. Ved vesentlige endringer oppdaterer vi datoen for siste oppdatering og gir eventuelt ytterligere varsel der dette kreves.
                </p>
              </div>
              <div data-l="en">
                <p>
                  We may update this Privacy Policy from time to time. If material changes are made, we will update the last updated date and may provide additional notice where required.
                </p>
              </div>
              </div>
            </section>

            <section className="doc-sec reveal" id="seksjon-12" data-toc-target>
              <div className="doc-sec-head">
                <span className="num" aria-hidden="true">12</span>
                <h2>
                  <span className="sr-only">12. </span>
                  <span data-l="no">Kontakt oss</span>
                  <span data-l="en">Contact Us</span>
                </h2>
              </div>
              <div className="policy-body">
              <div className="contact-box">
                <div data-l="no">
                  <p><strong>Behandlingsansvarlig / app-eier:</strong> Bo Konsept AS</p>
                  <p><strong>E-post:</strong> <a href="mailto:post@bokonseptas.no">post@bokonseptas.no</a></p>
                  <p>
                    <strong>Adresse:</strong>
                    {" "}Kristian Bogneruds vei 43, 0956 Oslo, Norway
                  </p>
                </div>
                <div data-l="en">
                  <p><strong>Data Controller / App Owner:</strong> Bo Konsept AS</p>
                  <p><strong>Email:</strong> <a href="mailto:post@bokonseptas.no">post@bokonseptas.no</a></p>
                  <p>
                    <strong>Address:</strong>
                    {" "}Kristian Bogneruds vei 43, 0956 Oslo, Norway
                  </p>
                </div>
              </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <BthFooter base="/botrygthjemme/" />
      <BthController meta={META} />
    </>
  );
}
