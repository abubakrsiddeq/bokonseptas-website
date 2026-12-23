import type { Metadata } from "next";
import { BthController, type BthMeta } from "@/components/bth/BthController";
import { BthFooter } from "@/components/bth/BthFooter";
import { BthHeader } from "@/components/bth/BthHeader";
import { T, type GuideKey } from "@/components/bth/T";
import { JsonLd } from "@/components/JsonLd";
import { bthOg } from "@/lib/meta";
import { breadcrumbJsonLd, graph } from "@/lib/seo";
import { SITE } from "@/lib/site";

const META: BthMeta = {
  no: {
    t: "Slik bruker du Bo Trygt Hjemme – steg for steg",
    d: "Last ned appen, opprett konto, gi tillatelser, lag en gruppe og koble til en person med demens. Brukerveiledning for iPhone og Android.",
  },
  en: {
    t: "How to use Bo Trygt Hjemme – step by step",
    d: "Download the app, create an account, allow permissions, set up a group and connect a person with dementia. User guide for iPhone and Android.",
  },
};

export const metadata: Metadata = {
  title: { absolute: META.no.t },
  description: META.no.d,
  alternates: { canonical: "/botrygthjemme/hvordan-bruke-appen/" },
  openGraph: bthOg({ title: META.no.t, description: META.no.d, url: "/botrygthjemme/hvordan-bruke-appen/" }),
};

// Sections in page order: id (kept from the original page, so old links still land), TOC label
const TOC: [id: string, label: GuideKey][] = [
  ["bth-sysreq", "toc.systemRequirements"],
  ["bth-s1", "toc.downloadInstall"],
  ["bth-s2", "toc.launchApp"],
  ["bth-s3", "toc.selectLanguage"],
  ["bth-s4", "toc.createAccount"],
  ["bth-s5", "toc.accountDetails"],
  ["bth-s6", "toc.setPermissions"],
  ["bth-s8", "toc.joinCreateGroup"],
  ["bth-s9", "toc.afterGroup"],
  ["demens-retningslinjer", "toc.assignDementia"],
  ["bth-s11", "toc.commonIssues"],
  ["bth-s12", "toc.helpSupport"],
];
const num = (id: string) => TOC.findIndex(([x]) => x === id) + 1;

const ACCOUNT_ROWS: [field: GuideKey, example: string, note: GuideKey][] = [
  ["step5.fullNameField", "John Doe", "step5.fullNameNote"],
  ["step5.genderField", "Mann / Kvinne / Annet", "step5.genderNote"],
  ["step5.nationalIdField", "12345678901", "step5.nationalIdNote"],
  ["step5.emailField", "john.doe@gmail.com", "step5.emailNote"],
  ["step5.phoneField", "+47 98765432", "step5.phoneNote"],
  ["step5.addressField", "Storgata 123, 0001 Oslo", "step5.addressNote"],
  ["step5.passwordField", "MySecurePass123!", "step5.passwordNote"],
];

const PERMISSIONS: { icon: string; name: GuideKey; why: GuideKey; req: GuideKey; required: boolean; note?: GuideKey }[] = [
  { icon: "location_on", name: "step6.location", why: "step6.locationWhy", req: "step6.locationRequired", required: true, note: "step6.locationDementia" },
  { icon: "notifications_active", name: "step6.notifications", why: "step6.notificationsWhy", req: "step6.notificationsRequired", required: true },
  { icon: "mic", name: "step6.microphone", why: "step6.microphoneWhy", req: "step6.microphoneRequired", required: true },
  { icon: "photo_camera", name: "step6.camera", why: "step6.cameraWhy", req: "step6.cameraRequired", required: false },
  { icon: "image", name: "step6.photos", why: "step6.photosWhy", req: "step6.photosRequired", required: false },
  { icon: "contacts", name: "step6.contacts", why: "step6.contactsWhy", req: "step6.contactsRequired", required: false },
];

const APP_PAGES: [icon: string, title: GuideKey, desc: GuideKey][] = [
  ["home", "afterGroup.homeTitle", "afterGroup.homeDesc"],
  ["group", "afterGroup.membersTitle", "afterGroup.membersDesc"],
  ["map", "afterGroup.locationTitle", "afterGroup.locationDesc"],
  ["settings", "afterGroup.settingsTitle", "afterGroup.settingsDesc"],
];

const GUIDELINES: [icon: string, tone: string, title: GuideKey, items: GuideKey[]][] = [
  ["shield", "", "assignDementia.safetyTitle", ["assignDementia.safety1", "assignDementia.safety2", "assignDementia.safety3", "assignDementia.safety4"]],
  ["medical_information", "red", "assignDementia.medicalTitle", ["assignDementia.medical1", "assignDementia.medical2", "assignDementia.medical3", "assignDementia.medical4"]],
  ["family_restroom", "sand", "assignDementia.familyTitle", ["assignDementia.family1", "assignDementia.family2", "assignDementia.family3", "assignDementia.family4"]],
  ["smartphone", "green", "assignDementia.deviceTitle", ["assignDementia.device1", "assignDementia.device2", "assignDementia.device3", "assignDementia.device4"]],
  ["emergency", "amber", "assignDementia.emergencyTitle", ["assignDementia.emergency1", "assignDementia.emergency2", "assignDementia.emergency3", "assignDementia.emergency4"]],
];

const ISSUES = [1, 2, 3, 4, 5].map((n) => [`commonIssues.issue${n}Title`, `commonIssues.issue${n}Solution`] as [GuideKey, GuideKey]);

const HOURS = { no: "24-48 timer", en: "24-48 hours" };

function SecHead({ id, title }: { id: string; title: GuideKey }) {
  return (
    <div className="doc-sec-head">
      <span className="num" aria-hidden="true">
        {num(id)}
      </span>
      <h2>
        <T k={title} />
      </h2>
    </div>
  );
}

function Steps({ keys }: { keys: GuideKey[] }) {
  return (
    <ol className="ol-steps">
      {keys.map((k) => (
        <li key={k}>
          <div>
            <T k={k} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Bullets({ keys }: { keys: GuideKey[] }) {
  return (
    <ul className="bul">
      {keys.map((k) => (
        <li key={k}>
          <div>
            <T k={k} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function TocLinks() {
  return (
    <nav aria-label="Innhold" data-aria-no="Innhold" data-aria-en="Contents">
      {TOC.map(([id, label], i) => (
        <a key={id} href={`#${id}`}>
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <T k={label} />
          </span>
        </a>
      ))}
    </nav>
  );
}

export default function GuidePage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbJsonLd([
            { name: "Bo Trygt Hjemme", path: "/botrygthjemme/" },
            { name: "Brukerveiledning", path: "/botrygthjemme/hvordan-bruke-appen/" },
          ]),
        )}
      />
      <BthHeader base="/botrygthjemme/" active="veiledning" />

      <main id="main">
        <section className="doc-hero">
          <div className="container">
            <nav className="crumbs reveal" aria-label="Brødsmuler" data-aria-no="Brødsmuler" data-aria-en="Breadcrumbs">
              <a href="/botrygthjemme/">Bo Trygt Hjemme</a>
              <span className="sep" aria-hidden="true">
                ›
              </span>
              <span>
                <T k="header.installationGuide" />
              </span>
            </nav>
            <span className="pill reveal" style={{ "--d": 1 } as React.CSSProperties}>
              <span className="dot" />
              <span>
                <T k="header.installationGuide" />
              </span>
            </span>
            <h1 className="reveal" style={{ "--d": 2 } as React.CSSProperties}>
              Bo Trygt <em className="serif">Hjemme</em>
            </h1>
            <p className="lead reveal" style={{ "--d": 3 } as React.CSSProperties}>
              <T k="hero.subtitle" />
            </p>
            <div className="meta-row reveal" style={{ "--d": 4 } as React.CSSProperties}>
              <span>
                <span className="ms">event</span>
                <span>
                  <T k="conclusion.updated" />
                </span>
              </span>
            </div>
          </div>
        </section>

        <div className="container doc-layout">
          <aside className="toc" data-toc>
            <p className="toc-label">
              <T k="toc.title" />
            </p>
            <TocLinks />
            <div className="toc-help">
              <b>
                <T k="helpSupport.title" />
              </b>
              <a href={`mailto:${SITE.email}`}>
                <span className="ms">mail</span>
                {SITE.email}
              </a>
              <a href={SITE.phoneHref}>
                <span className="ms">call</span>
                {SITE.phone}
              </a>
            </div>
          </aside>

          <div className="doc-body">
            <details className="toc-m">
              <summary>
                <span className="ms">toc</span>
                <span>
                  <T k="toc.title" />
                </span>
                <span className="ms chev">expand_more</span>
              </summary>
              <TocLinks />
            </details>

            {/* 1 – System requirements */}
            <section className="doc-sec reveal" id="bth-sysreq" data-toc-target>
              <SecHead id="bth-sysreq" title="sysReq.title" />
              <p className="doc-sub">
                <T k="sysReq.subtitle" />
              </p>
              <div className="doc-grid">
                <div className="box">
                  <h3>
                    <span className="ms">phone_iphone</span>
                    <span>
                      <T k="sysReq.iosTitle" />
                    </span>
                  </h3>
                  <Bullets keys={["sysReq.ios1", "sysReq.ios2", "sysReq.ios3"]} />
                </div>
                <div className="box">
                  <h3>
                    <span className="ms">android</span>
                    <span>
                      <T k="sysReq.androidTitle" />
                    </span>
                  </h3>
                  <Bullets keys={["sysReq.android1", "sysReq.android2", "sysReq.android3", "sysReq.android4"]} />
                </div>
              </div>
            </section>

            {/* 2 – Download & install */}
            <section className="doc-sec reveal" id="bth-s1" data-toc-target>
              <SecHead id="bth-s1" title="step1.title" />
              <div data-platform-group data-active="ios">
                <div className="pf-switch" role="group" aria-label="iPhone / Android">
                  <button type="button" data-platform="ios" aria-pressed="true">
                    <span className="ms">phone_iphone</span>iPhone
                  </button>
                  <button type="button" data-platform="android" aria-pressed="false">
                    <span className="ms">android</span>Android
                  </button>
                </div>
                <div className="box pf-view pf-ios">
                  <h3>
                    <span className="ms">store</span>
                    <span>
                      <T k="step1.iosStore" />
                    </span>
                  </h3>
                  <Steps keys={["step1.ios1", "step1.ios2", "step1.ios3", "step1.ios4", "step1.ios5"]} />
                </div>
                <div className="box pf-view pf-android">
                  <h3>
                    <span className="ms">store</span>
                    <span>
                      <T k="step1.androidStore" />
                    </span>
                  </h3>
                  <Steps keys={["step1.android1", "step1.android2", "step1.android3", "step1.android4", "step1.android5"]} />
                </div>
              </div>
            </section>

            {/* 3 – Launch */}
            <section className="doc-sec reveal" id="bth-s2" data-toc-target>
              <SecHead id="bth-s2" title="step2.title" />
              <Steps keys={["step2.1", "step2.2", "step2.3"]} />
            </section>

            {/* 4 – Language */}
            <section className="doc-sec reveal" id="bth-s3" data-toc-target>
              <SecHead id="bth-s3" title="step3.title" />
              <p className="doc-sub">
                <T k="step3.subtitle" />
              </p>
              <p className="flag-chips">
                <span>
                  <span aria-hidden="true">🇬🇧</span> <T k="step3.english" />
                </span>
                <span>
                  <span aria-hidden="true">🇳🇴</span> <T k="step3.norwegian" />
                </span>
              </p>
              <p style={{ marginTop: 16 }}>
                <T k="step3.instruction" />
              </p>
            </section>

            {/* 5 – Create account */}
            <section className="doc-sec reveal" id="bth-s4" data-toc-target>
              <SecHead id="bth-s4" title="step4.title" />
              <Steps keys={["step4.1", "step4.2", "step4.3", "step4.4", "step4.5", "step4.6", "step4.7"]} />
            </section>

            {/* 6 – Account details */}
            <section className="doc-sec reveal" id="bth-s5" data-toc-target>
              <SecHead id="bth-s5" title="step5.title" />
              <div className="table-wrap">
                <table className="doc-table">
                  <thead>
                    <tr>
                      <th>
                        <T k="step5.field" />
                      </th>
                      <th>
                        <T k="step5.required" />
                      </th>
                      <th>
                        <T k="step5.example" />
                      </th>
                      <th>
                        <T k="step5.notes" />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ACCOUNT_ROWS.map(([field, example, note]) => (
                      <tr key={field}>
                        <td data-label-no="Felt" data-label-en="Field">
                          <T k={field} />
                        </td>
                        <td className="req" data-label-no="Påkrevd" data-label-en="Required">
                          ✅
                        </td>
                        <td data-label-no="Eksempel" data-label-en="Example">
                          <code>{example}</code>
                        </td>
                        <td data-label-no="Merknader" data-label-en="Notes">
                          <T k={note} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 7 – Permissions */}
            <section className="doc-sec reveal" id="bth-s6" data-toc-target>
              <SecHead id="bth-s6" title="step6.title" />
              <p className="doc-sub">
                <T k="step6.subtitle" />
              </p>
              <div className="perm-list">
                {PERMISSIONS.map((p) => (
                  <div className="perm" key={p.name}>
                    <span className={`icon-tile${p.required ? "" : " sand"}`}>
                      <span className="ms">{p.icon}</span>
                    </span>
                    <div>
                      <h4>
                        <span>
                          <T k={p.name} />
                        </span>
                        <span className={`tag ${p.required ? "req" : "opt"}`}>
                          <T k={p.req} />
                        </span>
                      </h4>
                      <p>
                        <T k={p.why} />
                      </p>
                      {p.note && (
                        <p className="sub">
                          <span className="ms">info</span>
                          <span>
                            <T k={p.note} />
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 8 – Join or create a group */}
            <section className="doc-sec reveal" id="bth-s8" data-toc-target>
              <SecHead id="bth-s8" title="step8.title" />
              <div className="doc-grid">
                <div className="box">
                  <h3>
                    <span className="ms">group_add</span>
                    <span>
                      <T k="step8.joinTitle" />
                    </span>
                  </h3>
                  <Steps keys={["step8.join1", "step8.join2"]} />
                </div>
                <div className="box">
                  <h3>
                    <span className="ms">add_circle</span>
                    <span>
                      <T k="step8.createTitle" />
                    </span>
                  </h3>
                  <Steps keys={["step8.create1", "step8.create2", "step8.create3"]} />
                </div>
              </div>
            </section>

            {/* 9 – After joining */}
            <section className="doc-sec reveal" id="bth-s9" data-toc-target>
              <SecHead id="bth-s9" title="afterGroup.title" />
              <div className="doc-grid">
                {APP_PAGES.map(([icon, title, desc]) => (
                  <div className="page-card" key={title}>
                    <span className="icon-tile">
                      <span className="ms">{icon}</span>
                    </span>
                    <h4>
                      <T k={title} />
                    </h4>
                    <p>
                      <T k={desc} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 10 – Assign a dementia user */}
            <section className="doc-sec reveal" id="demens-retningslinjer" data-toc-target>
              <SecHead id="demens-retningslinjer" title="assignDementia.title" />

              <h3>
                <T k="assignDementia.prerequisites" />
              </h3>
              <Bullets keys={["assignDementia.prereq1", "assignDementia.prereq2", "assignDementia.prereq3"]} />

              <h3>
                <T k="assignDementia.portalAccess" />
              </h3>
              <ol className="ol-steps">
                <li>
                  <div>
                    <T k="assignDementia.step1" link="https://portal.bokonseptas.no/" />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.step2" />
                    <Bullets keys={["assignDementia.step2a", "assignDementia.step2b", "assignDementia.step2c"]} />
                  </div>
                </li>
              </ol>

              <h3>
                <T k="assignDementia.applicationProcess" />
              </h3>
              <ol className="ol-steps">
                <li>
                  <div>
                    <T k="assignDementia.step3" bold={["assignDementia.dementiaTab"]} />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.step4" bold={["assignDementia.newAppBtn"]} />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.step5" />
                    <Bullets
                      keys={["assignDementia.step5a", "assignDementia.step5b", "assignDementia.step5c", "assignDementia.step5d"]}
                    />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.step6" bold={["assignDementia.submitBtn"]} />
                  </div>
                </li>
              </ol>

              <h3>
                <T k="assignDementia.verification" />
              </h3>
              <ul className="bul">
                <li>
                  <div>
                    <T k="assignDementia.verify1" bold={[HOURS]} />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.verify2" bold={[HOURS]} />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.verify3" />
                  </div>
                </li>
                <li>
                  <div>
                    <T k="assignDementia.verify4" />
                  </div>
                </li>
              </ul>

              <div className="box important">
                <h3>
                  <T k="assignDementia.importantNote" />
                </h3>
                <ul className="bul">
                  {[1, 2, 3, 4].map((n) => (
                    <li key={n}>
                      <div>
                        <strong>
                          <T k={`assignDementia.note${n}` as GuideKey} />
                        </strong>{" "}
                        <T k={`assignDementia.note${n}Desc` as GuideKey} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <h3>
                <T k="assignDementia.guidelinesTitle" />
              </h3>
              <div className="doc-grid">
                {GUIDELINES.map(([icon, tone, title, items]) => (
                  <div className="box guide-card" key={title}>
                    <h4>
                      <span className={`icon-tile ${tone}`}>
                        <span className="ms">{icon}</span>
                      </span>
                      <span>
                        <T k={title} />
                      </span>
                    </h4>
                    <ul>
                      {items.map((k) => (
                        <li key={k}>
                          <span>
                            <T k={k} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 11 – Common problems */}
            <section className="doc-sec reveal" id="bth-s11" data-toc-target>
              <SecHead id="bth-s11" title="commonIssues.title" />
              <div className="perm-list">
                {ISSUES.map(([title, solution]) => (
                  <div className="perm" key={title}>
                    <span className="icon-tile amber">
                      <span className="ms">tips_and_updates</span>
                    </span>
                    <div>
                      <h4>
                        <T k={title} />
                      </h4>
                      <p>
                        <T k={solution} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 12 – Help */}
            <section className="doc-sec reveal" id="bth-s12" data-toc-target>
              <SecHead id="bth-s12" title="helpSupport.title" />
              <div className="contact-cards">
                <a className="contact-card" href={`mailto:${SITE.email}`}>
                  <span className="icon-tile">
                    <span className="ms">mail</span>
                  </span>
                  <span>
                    <small>
                      <T k="helpSupport.emailLabel" />
                    </small>
                    <b>{SITE.email}</b>
                  </span>
                </a>
                <a className="contact-card" href={SITE.phoneHref}>
                  <span className="icon-tile">
                    <span className="ms">call</span>
                  </span>
                  <span>
                    <small>
                      <T k="helpSupport.phoneLabel" />
                    </small>
                    <b>{SITE.phone}</b>
                  </span>
                </a>
                <a className="contact-card" href="/">
                  <span className="icon-tile">
                    <span className="ms">language</span>
                  </span>
                  <span>
                    <small>
                      <T k="helpSupport.websiteLabel" />
                    </small>
                    <b>www.bokonseptas.no</b>
                  </span>
                </a>
              </div>
            </section>

            <div className="doc-end reveal">
              <span className="icon-tile">
                <span className="ms fill">verified</span>
              </span>
              <h2>
                <T k="conclusion.title" />
              </h2>
              <p>
                <T k="conclusion.text" />
              </p>
              <span className="updated">
                <span className="ms">event</span>
                <span>
                  <T k="conclusion.updated" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </main>

      <BthFooter base="/botrygthjemme/" />
      <BthController meta={META} />
    </>
  );
}
