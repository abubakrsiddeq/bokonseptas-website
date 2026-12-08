/* eslint-disable react/no-unescaped-entities -- text is kept exactly as on the original page */
import type { CSSProperties } from "react";
import { Img } from "@/components/Img";
import { AppStoreSoon, PlayButton } from "./StoreButtons";

// Content of https://bokonseptas.no/botrygthjemme/ – converted 1:1 from the original page.
// Every text exists twice (data-l="no" / data-l="en"); CSS shows the active language.
export function HomeMain() {
  return (
    <main id="main">
      {/* ═════════════════════════ HERO ═════════════════════════ */}
      <section className="hero" id="hjem">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill reveal">
              <span className="dot"></span>
              {" "}
              <span data-l="no">Velferdsteknologi for eldre og pårørende</span>
              <span data-l="en">Welfare technology for seniors and families</span>
            </span>
            <h1 className="reveal" style={{ "--d": "1" } as CSSProperties}>
              <span data-l="no">
                Bo trygt hjemme.
                <span className="grad">Med familien <em className="serif">ett trykk unna.</em></span>
              </span>
              <span data-l="en">
                Live safely at home.
                <span className="grad">With family <em className="serif">one tap away.</em></span>
              </span>
            </h1>
            <p className="lead reveal" style={{ "--d": "2" } as CSSProperties}>
              <span data-l="no">
                Bo Trygt Hjemme gir eldre og personer med kognitiv svikt trygghet, mestring og selvstendighet i hverdagen – og gir pårørende ro med nødvarsler, sanntidsposisjon og samtaler samlet i én enkel app.
              </span>
              <span data-l="en">
                Bo Trygt Hjemme gives seniors and people with cognitive impairment safety, mastery and independence in everyday life – and gives families peace of mind with emergency alerts, live location and calls in one simple app.
              </span>
            </p>
            <div className="store-row reveal" style={{ "--d": "3" } as CSSProperties}>
              <PlayButton />
              {" "}
              <AppStoreSoon />
            </div>
            <p className="hero-links reveal" style={{ "--d": "4" } as CSSProperties}>
              <a href="#funksjoner">
                <span data-l="no">Se hva appen kan</span>
                <span data-l="en">See what the app can do</span>
                <span className="ms">arrow_downward</span>
              </a>
              {" "}
              <a className="ext" href="/botrygthjemme/hvordan-bruke-appen/">
                <span data-l="no">Brukerveiledning</span>
                <span data-l="en">User guide</span>
                <span className="ms">arrow_outward</span>
              </a>
            </p>
          </div>
          <div className="hero-visual" role="img" aria-label="Skjermbilde av brukerens enkle skjerm med tre store knapper: Jeg trenger hjelp, Pårørende og Jeg er hjemme" data-aria-no="Skjermbilde av brukerens enkle skjerm med tre store knapper: Jeg trenger hjelp, Pårørende og Jeg er hjemme" data-aria-en="Screenshot of the user's simple screen with three large buttons: I need help, Call relatives and I am at home">
            <div className="halo"></div>
            <div className="phone" aria-hidden="true">
              <div className="island"></div>
              <div className="screen">
                <div className="sbar">
                  <span>9:41</span>
                  <span className="sbar-i">
                    <span className="ms">signal_cellular_alt</span>
                    <span className="ms">wifi</span>
                    <span className="ms fill">battery_full</span>
                  </span>
                </div>
                <div className="dash-head">
                  <div className="dash-top">
                    <span className="dash-avatar"><span className="ms fill">shield</span></span>
                    <div>
                      <small data-l="no">Min gruppe</small>
                      <small data-l="en">My group</small>
                      <strong data-l="no">Familien Hansen</strong>
                      <strong data-l="en">The Hansen family</strong>
                    </div>
                    <span className="ms">menu</span>
                  </div>
                  <div className="dash-chips">
                    <span><i></i><span data-l="no">Posisjon deles</span><span data-l="en">Location shared</span></span>
                    {" "}
                    <span><span data-l="no">4 medlemmer</span><span data-l="en">4 members</span></span>
                  </div>
                </div>
                <p className="dash-q">
                  <span data-l="no">Hva trenger du nå?</span>
                  <span data-l="en">What do you need?</span>
                </p>
                <div className="act act-red">
                  <span className="act-ic"><span className="ms fill">back_hand</span></span>
                  <span>
                    <b data-l="no">JEG TRENGER HJELP!</b>
                    <b data-l="en">I need help!</b>
                    <small data-l="no">Varsle nødkontakter</small>
                    <small data-l="en">Notify emergency contacts</small>
                  </span>
                </div>
                <div className="act act-teal">
                  <span className="act-ic"><span className="ms fill">call</span></span>
                  <span>
                    <b data-l="no">Pårørende</b>
                    <b data-l="en">Call Relatives</b>
                    <small data-l="no">Ring familien raskt</small>
                    <small data-l="en">Quick dial family</small>
                  </span>
                </div>
                <div className="act act-amber">
                  <span className="act-ic"><span className="ms fill">home</span></span>
                  <span>
                    <b data-l="no">JEG ER HJEMME</b>
                    <b data-l="en">I am at Home</b>
                    <small data-l="no">Trygg innsjekk</small>
                    <small data-l="en">Safe check-in</small>
                  </span>
                </div>
                <div className="dash-last">
                  <span className="ms fill">verified</span>
                  <span>
                    <small data-l="no">Siste innsjekk</small>
                    <small data-l="en">Last check-in</small>
                    <b data-l="no">I dag kl. 08:12</b>
                    <b data-l="en">Today at 08:12</b>
                  </span>
                </div>
              </div>
            </div>
            <div className="float f1" aria-hidden="true">
              <span className="icon-tile red"><span className="ms fill">emergency</span></span>
              {" "}
              <span>
                <b data-l="no">Ingrid trenger hjelp!</b>
                <b data-l="en">Ingrid needs help!</b>
                <small data-l="no">Akkurat nå · posisjon vedlagt</small>
                <small data-l="en">Just now · location attached</small>
              </span>
            </div>
            <div className="float f2" aria-hidden="true">
              <span className="icon-tile green"><span className="ms fill">battery_5_bar</span></span>
              {" "}
              <span>
                <b data-l="no">Batteri 86 %</b>
                <b data-l="en">Battery 86%</b>
                <small data-l="no">Pålogget nå</small>
                <small data-l="en">Online now</small>
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ HIGHLIGHTS ═════════════════════════ */}
      <section className="highlights" data-aria-no="Høydepunkter" data-aria-en="Highlights" aria-label="Høydepunkter">
        <div className="container">
          <ul className="hl-grid reveal">
            <li>
              <span className="icon-tile"><span className="ms">lock</span></span>
              <div>
                <strong data-l="no">Når frem på låst skjerm</strong>
                <strong data-l="en">Reaches a locked phone</strong>
                <span data-l="no">Nødvarsler ringer i fullskjerm</span>
                <span data-l="en">Emergency alerts ring full screen</span>
              </div>
            </li>
            <li>
              <span className="icon-tile"><span className="ms">update</span></span>
              <div>
                <strong data-l="no">Status hvert 15. sekund</strong>
                <strong data-l="en">Status every 15 seconds</strong>
                <span data-l="no">Se raskt om telefonen er på nett</span>
                <span data-l="en">See quickly if the phone is online</span>
              </div>
            </li>
            <li>
              <span className="icon-tile"><span className="ms">translate</span></span>
              <div>
                <strong data-l="no">Norsk og engelsk</strong>
                <strong data-l="en">Norwegian and English</strong>
                <span data-l="no">Bytt språk når du vil</span>
                <span data-l="en">Switch language any time</span>
              </div>
            </li>
            <li>
              <span className="icon-tile"><span className="ms">verified_user</span></span>
              <div>
                <strong data-l="no">Personvern først</strong>
                <strong data-l="en">Privacy first</strong>
                <span data-l="no">Ingen reklame-SDK-er</span>
                <span data-l="en">No advertising SDKs</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
      {/* ═════════════════════════ WHY ═════════════════════════ */}
      <section className="sec" id="hvorfor">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <span className="ms">favorite</span>
              <span data-l="no">Fremtidens omsorg</span>
              <span data-l="en">The future of care</span>
            </span>
            <h2 className="h2">
              <span data-l="no">
                Flere vil bo hjemme lenger – og fortjener å gjøre det{" "}
                <em className="serif">trygt.</em>
              </span>
              <span data-l="en">
                More people want to live at home longer – and deserve to do it{" "}
                <em className="serif">safely.</em>
              </span>
            </h2>
            <p className="lead">
              <span data-l="no">
                Norge står overfor en demografisk endring som krever nye, smarte løsninger for en verdig alderdom.
              </span>
              <span data-l="en">
                Norway is facing a demographic shift that calls for new, smart solutions for a dignified old age.
              </span>
            </p>
          </div>
          <div className="why-grid">
            <article className="card why-card why-big reveal">
              <span className="why-num">2035</span>
              <h3 data-l="no">Eldreboomen</h3>
              <h3 data-l="en">The senior boom</h3>
              <p data-l="no">
                Innen 2035 vil antall eldre over 80 år dobles. Vi må legge til rette for at flere kan bo trygt hjemme lenger.
              </p>
              <p data-l="en">
                By 2035 the number of people over 80 will double. We need to make it possible for more people to live safely at home for longer.
              </p>
            </article>
            <article className="card why-card reveal" style={{ "--d": "1" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">psychology</span></span>
              <h3 data-l="no">Kognitive behov</h3>
              <h3 data-l="en">Cognitive needs</h3>
              <p data-l="no">
                Demens og kognitiv svikt skaper usikkerhet – for den som rammes og for familien. Appen er en diskret støttespiller i hverdagen.
              </p>
              <p data-l="en">
                Dementia and cognitive decline create uncertainty – for the person affected and for the family. The app is a discreet support in everyday life.
              </p>
            </article>
            <article className="card why-card reveal" style={{ "--d": "2" } as CSSProperties}>
              <span className="icon-tile sand"><span className="ms">touch_app</span></span>
              <h3 data-l="no">Lavterskel teknologi</h3>
              <h3 data-l="en">Low-threshold technology</h3>
              <p data-l="no">
                Store knapper, tydelige farger og enkle valg. Designet for mestring – uansett digital kompetanse.
              </p>
              <p data-l="en">
                Large buttons, clear colours and simple choices. Designed for mastery – whatever your digital skills.
              </p>
            </article>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ FEATURES ═════════════════════════ */}
      <section className="sec sec-alt" id="funksjoner">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              <span className="ms">auto_awesome</span>
              <span data-l="no">Funksjoner</span>
              <span data-l="en">Features</span>
            </span>
            <h2 className="h2">
              <span data-l="no">Alt familien trenger for å føle seg <em className="serif">trygg</em></span>
              <span data-l="en">Everything a family needs to feel <em className="serif">safe</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">
                Nødvarsler, posisjon, samtaler og enhetsstatus i én app – bygget for å fungere når det virkelig gjelder.
              </span>
              <span data-l="en">
                Emergency alerts, location, calls and device status in one app – built to work when it really matters.
              </span>
            </p>
          </div>
          <div className="bento">
            {/* Emergency alert */}
            <article className="card feat f-alert reveal">
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" } as CSSProperties}>
                <span className="tag" style={{ background: "var(--red-50)", color: "var(--red)", alignSelf: "flex-start" } as CSSProperties}>
                  <span className="ms fill" style={{ fontSize: "16px" } as CSSProperties}>emergency</span>
                  <span data-l="no">Nødvarsel</span>
                  <span data-l="en">Emergency alert</span>
                </span>
                <h3 style={{ fontSize: "clamp(24px,2.6vw,30px)" } as CSSProperties}>
                  <span data-l="no">Hjelp med ett trykk</span>
                  <span data-l="en">Help with one tap</span>
                </h3>
                <p data-l="no">
                  Ett trykk på «Jeg trenger hjelp!» sender et ringende fullskjermvarsel til alle i gruppen – med posisjonen der og da. Varselet er bygget for å nå frem også når telefonen er låst, på lydløs eller appen er lukket.
                </p>
                <p data-l="en">
                  One tap on “I need help!” sends a ringing full-screen alert to everyone in the group – with the location at that moment. The alert is built to get through even when the phone is locked, on silent or the app is closed.
                </p>
                <div className="chips">
                  <span className="tag opt">
                    <span className="ms" style={{ fontSize: "16px" } as CSSProperties}>fullscreen</span>
                    <span data-l="no">Fullskjerm-alarm</span>
                    <span data-l="en">Full-screen alarm</span>
                  </span>
                  {" "}
                  <span className="tag opt">
                    <span className="ms" style={{ fontSize: "16px" } as CSSProperties}>location_on</span>
                    <span data-l="no">Posisjon i varselet</span>
                    <span data-l="en">Location in the alert</span>
                  </span>
                  {" "}
                  <span className="tag opt">
                    <span className="ms" style={{ fontSize: "16px" } as CSSProperties}>notifications_off</span>
                    <span data-l="no">Ringer på lydløs</span>
                    <span data-l="en">Rings on silent</span>
                  </span>
                </div>
              </div>
              <div className="alert-mock" aria-hidden="true">
                <div className="am-rings"><span className="ms fill">back_hand</span></div>
                <strong data-l="no">Ingrid trenger hjelp!</strong>
                <strong data-l="en">Ingrid needs help!</strong>
                <small data-l="no">Akkurat nå · 0,4 km unna</small>
                <small data-l="en">Just now · 0.4 km away</small>
                <div className="am-btns">
                  <span className="am-b am-b1">
                    <span className="ms fill">call</span>
                    <span data-l="no">Ring</span>
                    <span data-l="en">Call</span>
                  </span>
                  {" "}
                  <span className="am-b am-b2">
                    <span className="ms">map</span>
                    <span data-l="no">Se kart</span>
                    <span data-l="en">View map</span>
                  </span>
                </div>
              </div>
            </article>
            {/* Live location */}
            <article className="card feat f-map reveal" style={{ "--d": "1" } as CSSProperties}>
              <div className="feat-top">
                <span className="icon-tile"><span className="ms">my_location</span></span>
                <span className="tag"><span data-l="no">Sanntid</span><span data-l="en">Real time</span></span>
              </div>
              <h3><span data-l="no">Se hvor din kjære er</span><span data-l="en">See where your loved one is</span></h3>
              <p data-l="no">
                Posisjonen deles i bakgrunnen og vises på et levende kart. Velg om den skal oppdateres etter tid eller avstand – og sporingen starter igjen av seg selv etter omstart.
              </p>
              <p data-l="en">
                Location is shared in the background and shown on a live map. Choose whether it updates by time or by distance – and tracking restarts by itself after a reboot.
              </p>
              <div className="map-viz viz" aria-hidden="true">
                <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice"><rect width="400" height="420" fill="#E9F3F1" /><path d="M232 -10 C300 10 380 0 410 30 L410 150 C360 170 300 160 262 130 C230 100 220 40 232 -10Z" fill="#CFE8D6" /><path d="M-10 330 C60 300 120 320 180 350 C240 380 320 360 410 330 L410 430 L-10 430Z" fill="#CBE5EE" /><g fill="#DCEAE7"><rect x="22" y="22" width="80" height="58" rx="8" /><rect x="128" y="18" width="78" height="64" rx="8" /><rect x="20" y="118" width="84" height="70" rx="8" /><rect x="132" y="120" width="72" height="66" rx="8" /><rect x="22" y="226" width="80" height="60" rx="8" /><rect x="290" y="196" width="88" height="70" rx="8" /><rect x="226" y="196" width="40" height="70" rx="8" /></g><g stroke="#fff" strokeLinecap="round" fill="none"><path d="M-10 100 L410 92" strokeWidth="16" /><path d="M116 -10 L120 430" strokeWidth="16" /><path d="M-10 206 C120 200 260 190 410 176" strokeWidth="12" /><path d="M276 -10 C268 120 280 260 270 430" strokeWidth="12" /><path d="M-10 300 L230 300" strokeWidth="7" /><path d="M216 92 L216 300" strokeWidth="7" /></g><path d="M62 256 C110 250 120 230 120 206 C150 200 200 198 216 196 C240 194 250 176 262 170" stroke="#058B8C" strokeWidth="4" strokeDasharray="1 10" strokeLinecap="round" fill="none" /><circle cx="62" cy="256" r="13" fill="#fff" stroke="#F59E0B" strokeWidth="3" /><path d="M55 258 L62 251 L69 258 M57.5 256.5 V263 H66.5 V256.5" stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinejoin="round" /></svg>
                <div className="map-mode">
                  <span className="on"><span data-l="no">Tid</span><span data-l="en">Time</span></span>
                  <span><span data-l="no">Avstand</span><span data-l="en">Distance</span></span>
                </div>
                <div className="map-pin"><span>I</span></div>
                <div className="map-chip">
                  <span className="icon-tile" style={{ width: "36px", height: "36px", borderRadius: "10px" } as CSSProperties}>
                    <span className="ms fill" style={{ fontSize: "20px" } as CSSProperties}>person_pin_circle</span>
                  </span>
                  {" "}
                  <span>
                    <b>Ingrid</b>
                    <small data-l="no">Oppdatert for 12 sek siden</small>
                    <small data-l="en">Updated 12 sec ago</small>
                  </span>
                  {" "}
                  <span className="live"><i></i>Live</span>
                </div>
              </div>
            </article>
            {/* Calls */}
            <article className="card feat reveal" style={{ "--d": "1" } as CSSProperties}>
              <div className="feat-top"><span className="icon-tile"><span className="ms">videocam</span></span></div>
              <h3><span data-l="no">Tale- og videosamtaler</span><span data-l="en">Voice and video calls</span></h3>
              <p data-l="no">
                Ring hele gruppen eller én person. Med «Direkte ring» ringer telefonen i fullskjerm – selv når den er låst.
              </p>
              <p data-l="en">
                Call the whole group or one person. With “Direct Ring” the phone rings full screen – even when it is locked.
              </p>
              <div className="avatars viz" aria-hidden="true">
                <span className="stack">
                  <span style={{ background: "#058B8C" } as CSSProperties}>I</span>
                  <span style={{ background: "#F59E0B" } as CSSProperties}>O</span>
                  <span style={{ background: "#6366F1" } as CSSProperties}>K</span>
                </span>
                {" "}
                <span>
                  <b data-l="no">Gruppesamtale</b>
                  <b data-l="en">Group call</b>
                  <small data-l="no">3 deltakere · 04:21</small>
                  <small data-l="en">3 participants · 04:21</small>
                </span>
                {" "}
                <span className="call-ic"><span className="ms fill">call</span></span>
              </div>
            </article>
            {/* Check-in */}
            <article className="card feat reveal" style={{ "--d": "2" } as CSSProperties}>
              <div className="feat-top">
                <span className="icon-tile amber"><span className="ms fill">home</span></span>
              </div>
              <h3><span data-l="no">Trygg innsjekk</span><span data-l="en">Safe check-in</span></h3>
              <p data-l="no">«Jeg er hjemme» sender en rolig beskjed til familien. Trygghet – uten alarm.</p>
              <p data-l="en">“I am at Home” sends a calm message to the family. Reassurance – without an alarm.</p>
              <div className="avatars viz" aria-hidden="true" style={{ background: "var(--amber-50)" } as CSSProperties}>
                <span className="icon-tile amber" style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#fff" } as CSSProperties}>
                  <span className="ms fill" style={{ fontSize: "20px" } as CSSProperties}>check_circle</span>
                </span>
                {" "}
                <span>
                  <b data-l="no">Ingrid er hjemme</b>
                  <b data-l="en">Ingrid is home</b>
                  <small data-l="no">I dag kl. 08:12</small>
                  <small data-l="en">Today at 08:12</small>
                </span>
              </div>
            </article>
            {/* Battery */}
            <article className="card feat reveal">
              <div className="feat-top">
                <span className="icon-tile green"><span className="ms">battery_5_bar</span></span>
              </div>
              <h3><span data-l="no">Batteri og enhetsstatus</span><span data-l="en">Battery and device status</span></h3>
              <p data-l="no">
                Se batterinivå, lading og om telefonen er på nett. Administrator ser det på hjemskjermen hvis viktige tillatelser slås av.
              </p>
              <p data-l="en">
                See battery level, charging and whether the phone is online. The admin sees it on the home screen if important permissions are switched off.
              </p>
              <div className="battery viz" aria-hidden="true">
                <div className="battery-row">
                  <span><span data-l="no">Ingrids telefon</span><span data-l="en">Ingrid's phone</span></span>
                  <span className="online"><i></i><span data-l="no">Pålogget</span><span data-l="en">Online</span></span>
                </div>
                <div className="battery-bar"><i></i></div>
                <div className="battery-row" style={{ marginTop: "8px", fontWeight: "500", fontSize: "13px", color: "var(--muted)" } as CSSProperties}>
                  <span>86 %</span>
                  <span><span data-l="no">Lader ikke</span><span data-l="en">Not charging</span></span>
                </div>
              </div>
            </article>
            {/* Alert log */}
            <article className="card feat reveal" style={{ "--d": "1" } as CSSProperties}>
              <div className="feat-top"><span className="icon-tile"><span className="ms">history</span></span></div>
              <h3><span data-l="no">Varsellogg</span><span data-l="en">Alert log</span></h3>
              <p data-l="no">Alle varsler lagres med avsender, tidspunkt og posisjon – så dere alltid har oversikten.</p>
              <p data-l="en">
                Every alert is saved with sender, time and location – so you always have the full picture.
              </p>
              <ul className="log viz" aria-hidden="true">
                <li>
                  <i style={{ background: "var(--red)" } as CSSProperties}></i>
                  <b data-l="no">Trenger hjelp</b>
                  <b data-l="en">Needs help</b>
                  <time>14:32</time>
                </li>
                <li>
                  <i style={{ background: "var(--amber)" } as CSSProperties}></i>
                  <b data-l="no">Er hjemme</b>
                  <b data-l="en">At home</b>
                  <time>08:12</time>
                </li>
                <li>
                  <i style={{ background: "var(--amber)" } as CSSProperties}></i>
                  <b data-l="no">Er hjemme</b>
                  <b data-l="en">At home</b>
                  <time data-l="no">I går</time>
                  <time data-l="en">Yesterday</time>
                </li>
              </ul>
            </article>
            {/* Group */}
            <article className="card feat reveal" style={{ "--d": "2" } as CSSProperties}>
              <div className="feat-top">
                <span className="icon-tile sand"><span className="ms">group_add</span></span>
              </div>
              <h3><span data-l="no">Familiegruppe med kode</span><span data-l="en">Family group with a code</span></h3>
              <p data-l="no">Opprett en gruppe og del invitasjonskoden. Administrator styrer roller og medlemmer.</p>
              <p data-l="en">Create a group and share the invite code. The admin manages roles and members.</p>
              <div className="code-chip viz" aria-hidden="true">
                <span><small data-l="no">Invitasjonskode</small><small data-l="en">Invite code</small><b>4F7K2Q</b></span>
                {" "}
                <span className="ms">share</span>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ ROLES ═════════════════════════ */}
      <section className="sec" id="roller">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <span className="ms">groups</span>
              <span data-l="no">Roller</span>
              <span data-l="en">Roles</span>
            </span>
            <h2 className="h2">
              <span data-l="no">Én gruppe. <em className="serif">Tre roller.</em></span>
              <span data-l="en">One group. <em className="serif">Three roles.</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">
                Alle i gruppen har én tydelig rolle – slik at den som trenger hjelp får en enkel skjerm, og de som hjelper får full oversikt.
              </span>
              <span data-l="en">
                Everyone in the group has one clear role – so the person who needs help gets a simple screen, and the people helping get the full picture.
              </span>
            </p>
          </div>
          <div className="roles">
            <article className="card role hl reveal">
              <span className="icon-tile"><span className="ms">elderly</span></span>
              {" "}
              <span className="kicker" data-l="no">Personen hjemme</span>
              <span className="kicker" data-l="en">The person at home</span>
              <h3 data-l="no">Brukeren</h3>
              <h3 data-l="en">The user</h3>
              <p data-l="no">
                Den som bor hjemme og kan trenge hjelp – for eksempel en eldre forelder eller en person med demens.
              </p>
              <p data-l="en">
                The person living at home who may need help – for example an elderly parent or someone living with dementia.
              </p>
              <ul className="check-list">
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Enkel skjerm med tre store knapper</span>
                  <span data-l="en">A simple screen with three large buttons</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Sender nødvarsel og trygg innsjekk</span>
                  <span data-l="en">Sends emergency alerts and safe check-ins</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Deler posisjon, batteri og status</span>
                  <span data-l="en">Shares location, battery and status</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Svarer på anrop fra familien</span>
                  <span data-l="en">Answers calls from the family</span>
                </li>
              </ul>
            </article>
            <article className="card role reveal" style={{ "--d": "1" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">family_restroom</span></span>
              {" "}
              <span className="kicker" data-l="no">Familie og omsorgspersoner</span>
              <span className="kicker" data-l="en">Family and caregivers</span>
              <h3 data-l="no">Pårørende</h3>
              <h3 data-l="en">Relatives</h3>
              <p data-l="no">Familiemedlemmer og omsorgspersoner som følger med og stiller opp når det trengs.</p>
              <p data-l="en">Family members and caregivers who keep an eye out and step in when needed.</p>
              <ul className="check-list">
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Ser posisjonen i sanntid</span>
                  <span data-l="en">Sees the location in real time</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Mottar alle varsler</span>
                  <span data-l="en">Receives every alert</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Ser varsellogg og medlemsliste</span>
                  <span data-l="en">Sees the alert log and member list</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Starter tale- og videosamtaler</span>
                  <span data-l="en">Starts voice and video calls</span>
                </li>
              </ul>
            </article>
            <article className="card role reveal" style={{ "--d": "2" } as CSSProperties}>
              <span className="icon-tile sand"><span className="ms">admin_panel_settings</span></span>
              {" "}
              <span className="kicker" data-l="no">Gruppeeier</span>
              <span className="kicker" data-l="en">Group owner</span>
              <h3>Administrator</h3>
              <p data-l="no">Oppretter gruppen, er hovedkontakt og har alt det pårørende har – og litt til.</p>
              <p data-l="en">
                Creates the group, is the main contact and has everything relatives have – and a bit more.
              </p>
              <ul className="check-list">
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Inviterer med gruppekode</span>
                  <span data-l="en">Invites people with a group code</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Tildeler brukerrollen via portalen</span>
                  <span data-l="en">Assigns the user role via the portal</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Administrerer og fjerner medlemmer</span>
                  <span data-l="en">Manages and removes members</span>
                </li>
                <li>
                  <span className="ms">check_circle</span>
                  <span data-l="no">Kan overføre administratorrollen</span>
                  <span data-l="en">Can hand over the admin role</span>
                </li>
              </ul>
            </article>
          </div>
          <p className="note reveal">
            <span className="ms">info</span>
            {" "}
            <span data-l="no">
              Administrator og bruker er alltid to forskjellige personer – den som slår alarm, administrerer aldri gruppen. Hvert medlem oppgir også sin relasjon til brukeren, for eksempel ektefelle, barn eller omsorgsperson.
            </span>
            <span data-l="en">
              The admin and the user are always two different people – the person raising the alarm never administers the group. Each member also records their relationship to the user, such as spouse, child or caregiver.
            </span>
          </p>
        </div>
      </section>
      {/* ═════════════════════════ HOW IT WORKS ═════════════════════════ */}
      <section className="sec steps-sec" id="slik-fungerer-det">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <span className="ms">route</span>
              <span data-l="no">Slik fungerer det</span>
              <span data-l="en">How it works</span>
            </span>
            <h2 className="h2">
              <span data-l="no">I gang på <em className="serif">fire steg</em></span>
              <span data-l="en">Up and running in <em className="serif">four steps</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">Fra nedlasting til trygg hverdag – oppsettet tar bare noen minutter.</span>
              <span data-l="en">From download to a safer everyday life – setup only takes a few minutes.</span>
            </p>
          </div>
          <ol className="steps">
            <li className="step reveal">
              <span className="step-n">01</span>
              <span className="icon-tile"><span className="ms">download</span></span>
              <h3 data-l="no">Last ned appen</h3>
              <h3 data-l="en">Download the app</h3>
              <p data-l="no">Fra Google Play for Android. App Store for iPhone kommer snart.</p>
              <p data-l="en">From Google Play for Android. The App Store for iPhone is coming soon.</p>
            </li>
            <li className="step reveal" style={{ "--d": "1" } as CSSProperties}>
              <span className="step-n">02</span>
              <span className="icon-tile"><span className="ms">person_add</span></span>
              <h3 data-l="no">Opprett konto</h3>
              <h3 data-l="en">Create an account</h3>
              <p data-l="no">Velg språk, registrer deg og gi tillatelsene appen trenger.</p>
              <p data-l="en">Choose a language, sign up and grant the permissions the app needs.</p>
            </li>
            <li className="step reveal" style={{ "--d": "2" } as CSSProperties}>
              <span className="step-n">03</span>
              <span className="icon-tile"><span className="ms">group_add</span></span>
              <h3 data-l="no">Lag eller bli med i en gruppe</h3>
              <h3 data-l="en">Create or join a group</h3>
              <p data-l="no">Opprett en gruppe og del invitasjonskoden – eller bruk en kode du har fått for å bli med.</p>
              <p data-l="en">Create a group and share the invite code – or join with a code you have received.</p>
            </li>
            <li className="step reveal" style={{ "--d": "3" } as CSSProperties}>
              <span className="step-n">04</span>
              <span className="icon-tile"><span className="ms">verified</span></span>
              <h3 data-l="no">Tildel brukeren</h3>
              <h3 data-l="en">Assign the user</h3>
              <p data-l="no">
                Administrator søker i portalen. Svar kommer innen 24–48 timer – deretter vises posisjonen i appen.
              </p>
              <p data-l="en">
                The admin applies in the portal. You get an answer within 24–48 hours – then the location appears in the app.
              </p>
            </li>
          </ol>
          <div className="steps-cta reveal">
            <a className="btn btn-white" href="#veiledning">
              <span className="ms">menu_book</span>
              <span data-l="no">Se hele veiledningen</span>
              <span data-l="en">Read the full guide</span>
            </a>
            {" "}
            <a className="btn btn-outline-light" href="#portal">
              <span className="ms">admin_panel_settings</span>
              <span data-l="no">Om portalen</span>
              <span data-l="en">About the portal</span>
            </a>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ GUIDE ═════════════════════════ */}
      <section className="sec" id="veiledning">
        <div className="container">
          <div className="guide-head">
            <div className="sec-head reveal">
              <span className="eyebrow">
                <span className="ms">menu_book</span>
                <span data-l="no">Installasjonsveiledning</span>
                <span data-l="en">Installation guide</span>
              </span>
              <h2 className="h2">
                <span data-l="no">Komplett veiledning for <em className="serif">oppsett og bruk</em></span>
                <span data-l="en">A complete guide to <em className="serif">setup and use</em></span>
              </h2>
            </div>
            <div className="guide-actions reveal">
              <span className="updated">
                <span className="ms">event</span>
                <span data-l="no">Sist oppdatert 18. mars 2026</span>
                <span data-l="en">Last updated 18 March 2026</span>
              </span>
              {" "}
              <a className="btn btn-primary" href="/botrygthjemme/hvordan-bruke-appen/">
                <span className="ms">menu_book</span>
                <span data-l="no">Åpne brukerveiledningen</span>
                <span data-l="en">User guide (Norwegian)</span>
                <span className="ms" style={{ fontSize: "18px" } as CSSProperties}>open_in_new</span>
              </a>
            </div>
          </div>
          <div className="tabs" role="tablist" aria-label="Deler av veiledningen" data-aria-no="Deler av veiledningen" data-aria-en="Parts of the guide">
            <button className="tab" type="button" role="tab" id="tab-krav" aria-controls="panel-krav" aria-selected="true">
              <span className="ms">devices</span>
              <span data-l="no">Systemkrav</span>
              <span data-l="en">Requirements</span>
            </button>
            {" "}
            <button className="tab" type="button" role="tab" id="tab-konto" aria-controls="panel-konto" aria-selected="false" tabIndex={-1}>
              <span className="ms">person_add</span>
              <span data-l="no">Konto</span>
              <span data-l="en">Account</span>
            </button>
            {" "}
            <button className="tab" type="button" role="tab" id="tab-tillatelser" aria-controls="panel-tillatelser" aria-selected="false" tabIndex={-1}>
              <span className="ms">verified_user</span>
              <span data-l="no">Tillatelser</span>
              <span data-l="en">Permissions</span>
            </button>
            {" "}
            <button className="tab" type="button" role="tab" id="tab-grupper" aria-controls="panel-grupper" aria-selected="false" tabIndex={-1}>
              <span className="ms">groups</span>
              <span data-l="no">Grupper og app</span>
              <span data-l="en">Groups &amp; app</span>
            </button>
            {" "}
            <button className="tab" type="button" role="tab" id="tab-demens" aria-controls="panel-demens" aria-selected="false" tabIndex={-1}>
              <span className="ms">health_and_safety</span>
              <span data-l="no">Demensomsorg</span>
              <span data-l="en">Dementia care</span>
            </button>
          </div>
          {/* Panel: requirements */}
          <div className="panel" role="tabpanel" id="panel-krav" aria-labelledby="tab-krav" tabIndex={0}>
            <p className="lead" style={{ margin: "0 0 24px" } as CSSProperties}>
              <span data-l="no">Sørg for at enheten oppfyller kravene før du fortsetter.</span>
              <span data-l="en">Make sure your device meets the requirements before you continue.</span>
            </p>
            <div className="grid-2">
              <div className="card req-card">
                <div className="head">
                  <span className="icon-tile"><span className="ms">android</span></span>
                  <div>
                    <h3>Android</h3>
                    <small data-l="no">Tilgjengelig på Google Play</small>
                    <small data-l="en">Available on Google Play</small>
                  </div>
                </div>
                <ul className="check-list">
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Android 10.0 (API 29) eller nyere</span>
                    <span data-l="en">Android 10.0 (API 29) or later</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Minst 100 MB ledig lagring</span>
                    <span data-l="en">At least 100 MB of free storage</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Minimum 2 GB RAM anbefalt</span>
                    <span data-l="en">At least 2 GB RAM recommended</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Wi-Fi eller mobildata påkrevd</span>
                    <span data-l="en">Wi-Fi or mobile data required</span>
                  </li>
                </ul>
                <div className="foot">
                  <a className="btn btn-primary btn-sm" href="https://play.google.com/store/apps/details?id=com.bo_konsept_as.bo_trygt_hjemme" target="_blank" rel="noopener noreferrer">
                    <span className="ms">download</span>
                    <span data-l="no">Last ned på Google Play</span>
                    <span data-l="en">Get it on Google Play</span>
                  </a>
                </div>
              </div>
              <div className="card req-card">
                <div className="head">
                  <span className="icon-tile sand"><span className="ms">phone_iphone</span></span>
                  <div>
                    <h3>iPhone (iOS)</h3>
                    <small data-l="no">App Store – kommer snart</small>
                    <small data-l="en">App Store – coming soon</small>
                  </div>
                </div>
                <ul className="check-list">
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">iOS 13.0 eller nyere</span>
                    <span data-l="en">iOS 13.0 or later</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Minst 100 MB ledig lagring</span>
                    <span data-l="en">At least 100 MB of free storage</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Wi-Fi eller mobildata påkrevd</span>
                    <span data-l="en">Wi-Fi or mobile data required</span>
                  </li>
                </ul>
                <div className="foot">
                  <span className="tag rec">
                    <span className="ms" style={{ fontSize: "16px" } as CSSProperties}>schedule</span>
                    <span data-l="no">Kommer snart på App Store</span>
                    <span data-l="en">Coming soon to the App Store</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Panel: account */}
          <div className="panel" role="tabpanel" id="panel-konto" aria-labelledby="tab-konto" tabIndex={0} hidden>
            <div className="timeline">
              <div className="tl-item">
                <span className="tl-n">1</span>
                <div>
                  <h4 data-l="no">Start appen</h4>
                  <h4 data-l="en">Open the app</h4>
                  <ul className="check-list">
                    <li>
                      <span className="ms">check_circle</span>
                      <span data-l="no">Appen åpnes automatisk etter installasjon – eller trykk på appikonet.</span>
                      <span data-l="en">The app opens automatically after installation – or tap the app icon.</span>
                    </li>
                    <li>
                      <span className="ms">check_circle</span>
                      <span data-l="no">Velkomstskjermen viser appens logo og språkvelger.</span>
                      <span data-l="en">The welcome screen shows the app logo and the language picker.</span>
                    </li>
                    <li>
                      <span className="ms">check_circle</span>
                      <span data-l="no">Gi tillatelse til plassering, mikrofon og varsler når du blir spurt.</span>
                      <span data-l="en">Allow location, microphone and notifications when asked.</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="tl-item">
                <span className="tl-n">2</span>
                <div>
                  <h4 data-l="no">Velg språk</h4>
                  <h4 data-l="en">Choose a language</h4>
                  <p data-l="no">
                    Trykk på språkvelgeren øverst til høyre på innloggingsskjermen. Du kan også bytte senere under Innstillinger.
                  </p>
                  <p data-l="en">
                    Tap the language picker in the top right corner of the login screen. You can also switch later in Settings.
                  </p>
                  <div className="lang-flags"><span>🇳🇴 Norsk</span><span>🇬🇧 English</span></div>
                </div>
              </div>
              <div className="tl-item">
                <span className="tl-n">3</span>
                <div>
                  <h4 data-l="no">Opprett kontoen din</h4>
                  <h4 data-l="en">Create your account</h4>
                  <ol className="ol-steps" data-l="no">
                    <li>Trykk «Opprett konto» på innloggingsskjermen.</li>
                    <li>Skriv inn en gyldig e-postadresse.</li>
                    <li>Velg et passord – minst 8 tegn med store og små bokstaver, tall og symboler.</li>
                    <li>Skriv inn fornavn og etternavn.</li>
                    <li>Legg inn telefonnummeret ditt.</li>
                    <li>Godta vilkår og betingelser.</li>
                    <li>Trykk «Opprett konto».</li>
                  </ol>
                  <ol className="ol-steps" data-l="en">
                    <li>Tap “Create account” on the login screen.</li>
                    <li>Enter a valid email address.</li>
                    <li>
                      Choose a password – at least 8 characters with upper and lower case letters, numbers and symbols.
                    </li>
                    <li>Enter your first and last name.</li>
                    <li>Add your phone number.</li>
                    <li>Accept the terms and conditions.</li>
                    <li>Tap “Create account”.</li>
                  </ol>
                </div>
              </div>
            </div>
            <h3 className="fields-title">
              <span className="ms">badge</span>
              <span data-l="no">Kontodetaljer og informasjon</span>
              <span data-l="en">Account details and information</span>
            </h3>
            <div className="grid-3">
              <div className="field">
                <div className="row">
                  <b data-l="no">Fullt navn</b>
                  <b data-l="en">Full name</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>Ola Nordmann</code>
                <small data-l="no">Fornavn og etternavn</small>
                <small data-l="en">First and last name</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">Kjønn</b>
                  <b data-l="en">Gender</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code data-l="no">Mann / Kvinne / Annet</code>
                <code data-l="en">Male / Female / Other</code>
                <small data-l="no">Velg fra nedtrekksmenyen</small>
                <small data-l="en">Choose from the drop-down menu</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">Gyldig nasjonalt ID</b>
                  <b data-l="en">Valid national ID</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>12345678901</code>
                <small data-l="no">Fødselsnummer eller ID-nummer</small>
                <small data-l="en">National identity number or ID number</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">E-postadresse</b>
                  <b data-l="en">Email address</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>ola@eksempel.no</code>
                <small data-l="no">Brukes til innlogging og varsler</small>
                <small data-l="en">Used for login and notifications</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">Telefonnummer</b>
                  <b data-l="en">Phone number</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>+47 987 65 432</code>
                <small data-l="no">For kontakt og sikkerhet</small>
                <small data-l="en">For contact and security</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">Full bostedsadresse</b>
                  <b data-l="en">Full home address</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>Storgata 123, 0001 Oslo</code>
                <small data-l="no">Gate, husnummer, postnummer og by</small>
                <small data-l="en">Street, number, postcode and city</small>
              </div>
              <div className="field">
                <div className="row">
                  <b data-l="no">Passord</b>
                  <b data-l="en">Password</b>
                  <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                </div>
                <code>••••••••••••</code>
                <small data-l="no">Sterkt passord påkrevd</small>
                <small data-l="en">A strong password is required</small>
              </div>
            </div>
          </div>
          {/* Panel: permissions */}
          <div className="panel" role="tabpanel" id="panel-tillatelser" aria-labelledby="tab-tillatelser" tabIndex={0} hidden>
            <p className="lead" style={{ margin: "0 0 24px" } as CSSProperties}>
              <span data-l="no">
                Gi disse tillatelsene for at appen skal fungere riktig. Du kan endre dem når som helst i telefonens innstillinger.
              </span>
              <span data-l="en">
                Grant these permissions so the app works properly. You can change them at any time in your phone's settings.
              </span>
            </p>
            <div className="grid-2">
              <div className="perm">
                <span className="icon-tile"><span className="ms">location_on</span></span>
                <div>
                  <h4>
                    <span data-l="no">Plassering</span>
                    <span data-l="en">Location</span>
                    <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                  </h4>
                  <p data-l="no">Nødsporing av plassering.</p>
                  <p data-l="en">Emergency location tracking.</p>
                  <div className="sub">
                    <span className="ms">tips_and_updates</span>
                    <span data-l="no">For demensbrukere: velg «Tillat alltid» på enheten.</span>
                    <span data-l="en">For dementia users: choose “Allow all the time” (Always) on the device.</span>
                  </div>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile"><span className="ms">notifications_active</span></span>
                <div>
                  <h4>
                    <span data-l="no">Varsler</span>
                    <span data-l="en">Notifications</span>
                    <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                  </h4>
                  <p data-l="no">Varsler om nødsituasjoner og meldinger.</p>
                  <p data-l="en">Alerts about emergencies and messages.</p>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile"><span className="ms">mic</span></span>
                <div>
                  <h4>
                    <span data-l="no">Mikrofon</span>
                    <span data-l="en">Microphone</span>
                    <span className="tag req"><span data-l="no">Påkrevd</span><span data-l="en">Required</span></span>
                  </h4>
                  <p data-l="no">Taleanrop og nødkommunikasjon.</p>
                  <p data-l="en">Voice calls and emergency communication.</p>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile amber"><span className="ms">battery_saver</span></span>
                <div>
                  <h4>
                    <span data-l="no">Batterioptimalisering (Android)</span>
                    <span data-l="en">Battery optimisation (Android)</span>
                    <span className="tag rec"><span data-l="no">Anbefalt</span><span data-l="en">Recommended</span></span>
                  </h4>
                  <p data-l="no">Slå av batterioptimalisering for appen, så varsler og sporing virker i bakgrunnen.</p>
                  <p data-l="en">
                    Turn off battery optimisation for the app so alerts and tracking keep working in the background.
                  </p>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile sand"><span className="ms">photo_camera</span></span>
                <div>
                  <h4>
                    <span data-l="no">Kamera</span>
                    <span data-l="en">Camera</span>
                    <span className="tag opt"><span data-l="no">Valgfritt</span><span data-l="en">Optional</span></span>
                  </h4>
                  <p data-l="no">Videosamtaler og profilbilde.</p>
                  <p data-l="en">Video calls and profile picture.</p>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile sand"><span className="ms">image</span></span>
                <div>
                  <h4>
                    <span data-l="no">Bilder</span>
                    <span data-l="en">Photos</span>
                    <span className="tag opt"><span data-l="no">Valgfritt</span><span data-l="en">Optional</span></span>
                  </h4>
                  <p data-l="no">Opplasting av profilbilde.</p>
                  <p data-l="en">Uploading a profile picture.</p>
                </div>
              </div>
              <div className="perm">
                <span className="icon-tile sand"><span className="ms">contacts</span></span>
                <div>
                  <h4>
                    <span data-l="no">Kontakter</span>
                    <span data-l="en">Contacts</span>
                    <span className="tag opt"><span data-l="no">Valgfritt</span><span data-l="en">Optional</span></span>
                  </h4>
                  <p data-l="no">Inviter familie og venner.</p>
                  <p data-l="en">Invite family and friends.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Panel: groups & app */}
          <div className="panel" role="tabpanel" id="panel-grupper" aria-labelledby="tab-grupper" tabIndex={0} hidden>
            <div className="grid-2">
              <div className="card">
                <h3 className="panel-title">
                  <span className="ms">login</span>
                  <span data-l="no">Bli med i en eksisterende gruppe</span>
                  <span data-l="en">Join an existing group</span>
                </h3>
                <ol className="ol-steps" data-l="no">
                  <li>Trykk «Bli med i gruppe».</li>
                  <li>Skriv inn invitasjonskoden fra gruppelederen din.</li>
                  <li>Se over gruppen og bekreft at du vil bli med.</li>
                </ol>
                <ol className="ol-steps" data-l="en">
                  <li>Tap “Join Group”.</li>
                  <li>Enter the invite code from your group leader.</li>
                  <li>Check the group preview and confirm you want to join.</li>
                </ol>
              </div>
              <div className="card">
                <h3 className="panel-title">
                  <span className="ms">add_circle</span>
                  <span data-l="no">Opprett en ny gruppe</span>
                  <span data-l="en">Create a new group</span>
                </h3>
                <ol className="ol-steps" data-l="no">
                  <li>Trykk «Opprett gruppe».</li>
                  <li>Skriv inn et gruppenavn, for eksempel «Familien Hansen».</li>
                  <li>Del invitasjonskoden med familien.</li>
                </ol>
                <ol className="ol-steps" data-l="en">
                  <li>Tap “Create Group”.</li>
                  <li>Enter a group name, for example “The Hansen family”.</li>
                  <li>Share the invite code with your family.</li>
                </ol>
              </div>
            </div>
            <h3 className="sub-title">
              <span data-l="no">Etter at du har blitt med i en gruppe</span>
              <span data-l="en">Once you have joined a group</span>
            </h3>
            <div className="grid-4">
              <div className="page-card">
                <span className="icon-tile"><span className="ms">home</span></span>
                <h4 data-l="no">Hjem</h4>
                <h4 data-l="en">Home</h4>
                <p data-l="no">Sanntidskart over gruppemedlemmer, samtaleliste og gruppevarsler.</p>
                <p data-l="en">A live map of group members, the call list and group alerts.</p>
              </div>
              <div className="page-card">
                <span className="icon-tile"><span className="ms">group</span></span>
                <h4 data-l="no">Medlemmer</h4>
                <h4 data-l="en">Members</h4>
                <p data-l="no">
                  Administrer medlemmer, endre gruppenavnet, overfør administratorrollen, tildel demensbrukere eller fjern brukere.
                </p>
                <p data-l="en">
                  Manage members, rename the group, hand over the admin role, assign dementia users or remove users.
                </p>
              </div>
              <div className="page-card">
                <span className="icon-tile"><span className="ms">location_on</span></span>
                <h4 data-l="no">Plassering</h4>
                <h4 data-l="en">Location</h4>
                <p data-l="no">Fullskjermkart med direktesporing av demensbrukerens posisjon.</p>
                <p data-l="en">A full-screen map with live tracking of the dementia user's location.</p>
              </div>
              <div className="page-card">
                <span className="icon-tile"><span className="ms">settings</span></span>
                <h4 data-l="no">Innstillinger</h4>
                <h4 data-l="en">Settings</h4>
                <p data-l="no">Administrer profilen, bytt språk og juster hvordan posisjonen til demensbrukere deles.</p>
                <p data-l="en">Manage your profile, change language and adjust how dementia users' location is shared.</p>
              </div>
            </div>
          </div>
          {/* Panel: dementia care */}
          <div className="panel" role="tabpanel" id="panel-demens" aria-labelledby="tab-demens" tabIndex={0} hidden>
            <p className="lead" style={{ margin: "0 0 24px" } as CSSProperties}>
              <span data-l="no">Retningslinjer for familier som bruker appen sammen med en person med demens.</span>
              <span data-l="en">Guidelines for families using the app with a person living with dementia.</span>
            </p>
            <div className="grid-3">
              <div className="card guide-card">
                <h4>
                  <span className="icon-tile"><span className="ms">shield</span></span>
                  <span data-l="no">Sikkerhet og overvåking</span>
                  <span data-l="en">Safety and monitoring</span>
                </h4>
                <ul data-l="no">
                  <li>Ha alltid posisjonsdeling slått på for demensbrukere – det er avgjørende for sikkerheten.</li>
                  <li>Sørg for at enheten deler posisjon hele tiden («Alltid»), ikke bare når appen er åpen.</li>
                  <li>Sjekk posisjonsloggen jevnlig for å oppdage avvik eller bekymringsfulle mønstre.</li>
                  <li>Sørg for at minst to personer i gruppen kan se og følge med på demensbrukeren.</li>
                </ul>
                <ul data-l="en">
                  <li>Always keep location sharing on for dementia users – it is critical for their safety.</li>
                  <li>Make sure the device shares location all the time (“Always”), not only while the app is open.</li>
                  <li>Check the location history regularly to spot deviations or worrying patterns.</li>
                  <li>Make sure at least two people in the group can see and look after the dementia user.</li>
                </ul>
              </div>
              <div className="card guide-card">
                <h4>
                  <span className="icon-tile red"><span className="ms">medical_information</span></span>
                  <span data-l="no">Medisinsk dokumentasjon</span>
                  <span data-l="en">Medical documentation</span>
                </h4>
                <ul data-l="no">
                  <li>Oppgi en fullstendig diagnose – bare «demens» er ikke tilstrekkelig.</li>
                  <li>Angi når diagnosen ble stilt og eventuelle tilleggsdiagnoser.</li>
                  <li>Beskriv relevante medisiner eller helsetjenester brukeren mottar.</li>
                  <li>Oppdater opplysningene ved ny behandling eller endringer i tilstanden.</li>
                </ul>
                <ul data-l="en">
                  <li>Give a complete diagnosis – “dementia” alone is not enough.</li>
                  <li>State when the diagnosis was made and any other conditions.</li>
                  <li>Describe relevant medication or health services the user receives.</li>
                  <li>Update the information after new treatment or changes in condition.</li>
                </ul>
              </div>
              <div className="card guide-card">
                <h4>
                  <span className="icon-tile sand"><span className="ms">forum</span></span>
                  <span data-l="no">Familiekommunikasjon</span>
                  <span data-l="en">Family communication</span>
                </h4>
                <ul data-l="no">
                  <li>Informer alle relevante familiemedlemmer før søknaden sendes.</li>
                  <li>Sørg for at brukeren (om mulig) eller en lovlig representant samtykker til overvåking.</li>
                  <li>Lag en plan for hvordan gruppen kommuniserer hvis brukeren er savnet eller i fare.</li>
                  <li>Etabler faste rutiner for kontakt om status og sikkerhet.</li>
                </ul>
                <ul data-l="en">
                  <li>Inform all relevant family members before the application is sent.</li>
                  <li>Make sure the user (if possible) or a legal representative consents to monitoring.</li>
                  <li>Make a plan for how the group communicates if the user goes missing or is in danger.</li>
                  <li>Set up regular routines for keeping in touch about status and safety.</li>
                </ul>
              </div>
              <div className="card guide-card">
                <h4>
                  <span className="icon-tile green"><span className="ms">smartphone</span></span>
                  <span data-l="no">Enhetsadministrasjon</span>
                  <span data-l="en">Device management</span>
                </h4>
                <ul data-l="no">
                  <li>Hold telefonen ladet – bruk en pålitelig lader eller powerbank.</li>
                  <li>Slå på automatisk oppstart av enheten hvis den slås av, dersom telefonen støtter det.</li>
                  <li>Bruk sterk PIN eller skjermlås, slik at posisjonsdelingen ikke slås av ved et uhell.</li>
                  <li>Oppbevar en sikkerhetskopi av viktig informasjon på et trygt sted.</li>
                </ul>
                <ul data-l="en">
                  <li>Keep the phone charged – use a reliable charger or power bank.</li>
                  <li>Turn on automatic power-on if the phone supports it.</li>
                  <li>Use a strong PIN or screen lock so location sharing isn't switched off by accident.</li>
                  <li>Keep a backup of important information in a safe place.</li>
                </ul>
              </div>
              <div className="card guide-card">
                <h4>
                  <span className="icon-tile amber"><span className="ms">emergency</span></span>
                  <span data-l="no">Nødsituasjoner</span>
                  <span data-l="en">Emergencies</span>
                </h4>
                <ul data-l="no">
                  <li>Hvis brukeren blir savnet: kontakt politiet umiddelbart og gi dem siste kjente posisjon.</li>
                  <li>Ha et oppdatert bilde av brukeren tilgjengelig.</li>
                  <li>Hold en liste over viktige medisiner og helsestatus klar.</li>
                  <li>Informer lokale helsetjenester og politiet om at brukeren har GPS-sporing.</li>
                </ul>
                <ul data-l="en">
                  <li>If the user goes missing: contact the police immediately and give them the last known location.</li>
                  <li>Have an up-to-date photo of the user available.</li>
                  <li>Keep a list of important medication and health status ready.</li>
                  <li>Tell local health services and the police that the user has GPS tracking.</li>
                </ul>
              </div>
              <div className="note danger" style={{ margin: "0", alignSelf: "stretch" } as CSSProperties}>
                <span className="ms fill">sos</span>
                {" "}
                <span data-l="no">
                  <b>Ved akutt fare:</b>
                  {" "}ring{" "}
                  <b>113</b>
                  {" "}(medisinsk nødtelefon) eller{" "}
                  <b>112</b>
                  {" "}(politi). Appen varsler familien – den erstatter ikke nødetatene.
                </span>
                <span data-l="en">
                  <b>In an emergency:</b>
                  {" "}call{" "}
                  <b>113</b>
                  {" "}(medical emergency) or{" "}
                  <b>112</b>
                  {" "}(police) in Norway. The app alerts your family – it does not replace emergency services.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ PORTAL ═════════════════════════ */}
      <section className="sec sec-alt" id="portal">
        <div className="container">
          <div className="portal-grid">
            <div className="reveal">
              <span className="eyebrow"><span className="ms">admin_panel_settings</span>BoTrygtHjemme Portal</span>
              <h2 className="h2">
                <span data-l="no">Tildel en demensbruker – <em className="serif">trygt og verifisert</em></span>
                <span data-l="en">Assign a dementia user – <em className="serif">securely and verified</em></span>
              </h2>
              <p className="lead">
                <span data-l="no">
                  I den sikre portalen søker gruppeadministratoren om å tildele brukerrollen til en person med demens. Alle opplysninger bekreftes av medisinsk personell før posisjonen deles med gruppen.
                </span>
                <span data-l="en">
                  In the secure portal the group admin applies to assign the user role to a person living with dementia. All information is verified by medical staff before the location is shared with the group.
                </span>
              </p>
              <div className="prereq">
                <h3 data-l="no">Før du starter</h3>
                <h3 data-l="en">Before you start</h3>
                <ul className="check-list">
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Brukeren er registrert i appen.</span>
                    <span data-l="en">The user is registered in the app.</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Brukeren er medlem av gruppen din.</span>
                    <span data-l="en">The user is a member of your group.</span>
                  </li>
                  <li>
                    <span className="ms">check_circle</span>
                    <span data-l="no">Du er administrator for gruppen.</span>
                    <span data-l="en">You are the admin of the group.</span>
                  </li>
                </ul>
              </div>
              <div className="portal-cta">
                <a className="btn btn-primary" href="https://portal.bokonseptas.no/" target="_blank" rel="noopener noreferrer">
                  <span className="ms">login</span>
                  <span data-l="no">Logg inn på portalen</span>
                  <span data-l="en">Sign in to the portal</span>
                  <span className="ms" style={{ fontSize: "18px" } as CSSProperties}>open_in_new</span>
                </a>
                {" "}
                <small data-l="no">
                  Ingen egen registrering – bruk samme e-post og passord som i appen. Kun gruppeadministratorer har tilgang.
                </small>
                <small data-l="en">
                  No separate sign-up – use the same email and password as in the app. Only group admins have access.
                </small>
              </div>
            </div>
            <div className="browser reveal" style={{ "--d": "1" } as CSSProperties} aria-hidden="true">
              <div className="browser-bar">
                <span className="dots"><i></i><i></i><i></i></span>
                {" "}
                <span className="url"><span className="ms fill">lock</span><span>portal.bokonseptas.no</span></span>
              </div>
              <div className="browser-body">
                <div className="login">
                  <Img src="/img/bth/app-logo.png" alt="" width={64} />
                  <h3 data-l="no">Velkommen tilbake</h3>
                  <h3 data-l="en">Welcome back</h3>
                  <p data-l="no">Bruk samme e-post og passord som i appen.</p>
                  <p data-l="en">Use the same email and password as your mobile app account.</p>
                  <div className="inp">
                    <label data-l="no">E-postadresse</label>
                    <label data-l="en">Email address</label>
                    <span className="box"><span className="ms">mail</span>ola@eksempel.no</span>
                  </div>
                  <div className="inp">
                    <label data-l="no">Passord</label>
                    <label data-l="en">Password</label>
                    <span className="box"><span className="ms">key</span>••••••••••</span>
                  </div>
                  <div className="go"><span data-l="no">Logg inn</span><span data-l="en">Sign in</span></div>
                  <p className="tiny" data-l="no">Ingen registrering i portalen. Registrer deg i appen først.</p>
                  <p className="tiny" data-l="en">No portal registration needed. Sign up in the app first.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="process">
            <h3 className="sub-title reveal">
              <span data-l="no">Søknadsprosessen</span>
              <span data-l="en">The application process</span>
            </h3>
            <ol className="proc">
              <li className="reveal">
                <span className="icon-tile"><span className="ms">login</span></span>
                <h4 data-l="no">Logg inn</h4>
                <h4 data-l="en">Sign in</h4>
                <p data-l="no">
                  Gå til portal.bokonseptas.no og logg inn med e-postadresse eller nasjonalt ID-nummer og passord.
                </p>
                <p data-l="en">
                  Go to portal.bokonseptas.no and sign in with your email address or national ID number and password.
                </p>
              </li>
              <li className="reveal" style={{ "--d": "1" } as CSSProperties}>
                <span className="icon-tile"><span className="ms">tab</span></span>
                <h4 data-l="no">Åpne søknadsfanen</h4>
                <h4 data-l="en">Open the applications tab</h4>
                <p data-l="no">Velg fanen <em>Dementia Application</em>.</p>
                <p data-l="en">Select the <em>Dementia Application</em> tab.</p>
              </li>
              <li className="reveal" style={{ "--d": "2" } as CSSProperties}>
                <span className="icon-tile"><span className="ms">edit_document</span></span>
                <h4 data-l="no">Fyll ut søknaden</h4>
                <h4 data-l="en">Fill in the application</h4>
                <p data-l="no">
                  Klikk{" "}
                  <em>New Application</em>
                  {" "}og fyll ut pasientinformasjon (navn, alder, nasjonalt ID), tilknyttet gruppemedlem og medisinsk bakgrunn.
                </p>
                <p data-l="en">
                  Click{" "}
                  <em>New Application</em>
                  {" "}and fill in patient details (name, age, national ID), the linked group member and medical background.
                </p>
              </li>
              <li className="reveal">
                <span className="icon-tile"><span className="ms">send</span></span>
                <h4 data-l="no">Send inn</h4>
                <h4 data-l="en">Submit</h4>
                <p data-l="no">Klikk <em>Submit Application</em> for å sende søknaden til verifisering.</p>
                <p data-l="en">Click <em>Submit Application</em> to send it for verification.</p>
              </li>
              <li className="reveal" style={{ "--d": "1" } as CSSProperties}>
                <span className="icon-tile amber"><span className="ms">hourglass_top</span></span>
                <h4 data-l="no">Verifisering 24–48 t</h4>
                <h4 data-l="en">Verification 24–48 h</h4>
                <p data-l="no">
                  Teamet vårt behandler søknaden innen 24–48 timer. Følg statusen i portalen når som helst.
                </p>
                <p data-l="en">
                  Our team processes the application within 24–48 hours. Track its status in the portal at any time.
                </p>
              </li>
              <li className="reveal ok" style={{ "--d": "2" } as CSSProperties}>
                <span className="icon-tile"><span className="ms">where_to_vote</span></span>
                <h4 data-l="no">Godkjent</h4>
                <h4 data-l="en">Approved</h4>
                <p data-l="no">Når søknaden er godkjent, vises brukerens posisjon på Plassering-siden i appen.</p>
                <p data-l="en">Once approved, the user's location appears on the Location page in the app.</p>
              </li>
            </ol>
            <p className="note warn reveal">
              <span className="ms">schedule</span>
              {" "}
              <span data-l="no">
                <b>Planlegg i forkant:</b>
                {" "}verifiseringen tar 24–48 timer. Brukeren må være registrert og lagt til i gruppen før søknaden kan behandles.
              </span>
              <span data-l="en">
                <b>Plan ahead:</b>
                {" "}verification takes 24–48 hours. The user must be registered and added to the group before the application can be processed.
              </span>
            </p>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ PRIVACY ═════════════════════════ */}
      <section className="sec" id="personvern">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <span className="ms">shield_lock</span>
              <span data-l="no">Personvern</span>
              <span data-l="en">Privacy</span>
            </span>
            <h2 className="h2">
              <span data-l="no">Åpenhet om hvordan vi behandler <em className="serif">dine data</em></span>
              <span data-l="en">Openness about how we handle <em className="serif">your data</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">
                Vi behandler bare opplysninger som trengs for å holde brukeren trygg og tjenesten i drift. Her er et sammendrag – hele personvernerklæringen finner du rett under.
              </span>
              <span data-l="en">
                We only process the data needed to keep the user safe and the service running. Here is a summary – the full privacy policy is right below.
              </span>
            </p>
            <div className="meta-row">
              <span>
                <span className="ms">event_available</span>
                <span data-l="no">Gjelder fra 22. april 2026</span>
                <span data-l="en">Effective 22 April 2026</span>
              </span>
              {" "}
              <span>
                <span className="ms">apartment</span>
                <span data-l="no">Behandlingsansvarlig: Bo Konsept AS</span>
                <span data-l="en">Data controller: Bo Konsept AS</span>
              </span>
              {" "}
              <span>
                <span className="ms">block</span>
                <span data-l="no">Ingen reklame-SDK-er</span>
                <span data-l="en">No advertising SDKs</span>
              </span>
            </div>
            <div className="sec-cta">
              <a className="btn btn-primary" href="/botrygthjemme-personvernerklaering/">
                <span className="ms">shield_lock</span>
                <span data-l="no">Les personvernerklæringen</span>
                <span data-l="en">Read the privacy policy</span>
                <span className="ms" style={{ fontSize: "18px" } as CSSProperties}>open_in_new</span>
              </a>
              {" "}
              <a className="btn btn-ghost" href="#personvernerklaering">
                <span data-l="no">Se den her på siden</span>
                <span data-l="en">View it on this page</span>
                <span className="ms">arrow_downward</span>
              </a>
            </div>
          </div>
          <div className="grid-3">
            <article className="card priv-card reveal">
              <span className="icon-tile"><span className="ms">database</span></span>
              <h3 data-l="no">Hva vi samler inn</h3>
              <h3 data-l="en">What we collect</h3>
              <ul data-l="no">
                <li>Konto- og identitetsopplysninger</li>
                <li>Presis posisjon – også i bakgrunnen</li>
                <li>Samtalemetadata og push-token</li>
                <li>Gruppedata, varsler og tillatelsesstatus</li>
              </ul>
              <ul data-l="en">
                <li>Account and identity details</li>
                <li>Precise location – also in the background</li>
                <li>Call metadata and push tokens</li>
                <li>Group data, alerts and permission status</li>
              </ul>
            </article>
            <article className="card priv-card reveal" style={{ "--d": "1" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">target</span></span>
              <h3 data-l="no">Hvorfor</h3>
              <h3 data-l="en">Why</h3>
              <p data-l="no">
                For å levere appens sikkerhetsfunksjoner: kontoer og grupper, posisjonsdeling, samtaler, push-varsler og status – og for å drifte, feilsøke og hindre misbruk av tjenesten.
              </p>
              <p data-l="en">
                To deliver the app's safety features: accounts and groups, location sharing, calls, push notifications and status – and to run, troubleshoot and prevent misuse of the service.
              </p>
            </article>
            <article className="card priv-card reveal" style={{ "--d": "2" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">hub</span></span>
              <h3 data-l="no">Tredjeparter</h3>
              <h3 data-l="en">Third parties</h3>
              <div className="vendors">
                <div className="vendor">
                  <b>Supabase</b>
                  <span data-l="no">Innlogging, database, lagring</span>
                  <span data-l="en">Auth, database, storage</span>
                </div>
                <div className="vendor">
                  <b>Firebase (FCM)</b>
                  <span data-l="no">Push-varsler</span>
                  <span data-l="en">Push notifications</span>
                </div>
                <div className="vendor">
                  <b>Agora</b>
                  <span data-l="no">Lyd og video i samtaler</span>
                  <span data-l="en">Call audio and video</span>
                </div>
              </div>
            </article>
            <article className="card priv-card reveal">
              <span className="icon-tile"><span className="ms">gavel</span></span>
              <h3 data-l="no">Dine rettigheter</h3>
              <h3 data-l="en">Your rights</h3>
              <p data-l="no">
                Du kan ha rett til innsyn, retting, sletting, begrensning, dataportabilitet og å protestere mot behandling. Samtykke kan trekkes tilbake.
              </p>
              <p data-l="en">
                You may have the right to access, correct, delete, restrict, port or object to processing. Consent can be withdrawn.
              </p>
            </article>
            <article className="card priv-card reveal" style={{ "--d": "1" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">schedule</span></span>
              <h3 data-l="no">Lagringstid</h3>
              <h3 data-l="en">Retention</h3>
              <p data-l="no">
                Kontodata lagres så lenge kontoen er aktiv. Historikk lagres så lenge den er relevant for drift og sikkerhet. Ugyldige push-token ryddes bort.
              </p>
              <p data-l="en">
                Account data is kept while the account is active. History is kept while relevant for operations and safety. Invalid push tokens are cleaned up.
              </p>
            </article>
            <article className="card priv-card reveal" style={{ "--d": "2" } as CSSProperties}>
              <span className="icon-tile"><span className="ms">lock</span></span>
              <h3 data-l="no">Sikkerhet</h3>
              <h3 data-l="en">Security</h3>
              <p data-l="no">
                Tilgangskontroll, autentisering og rollebasert tilgang beskytter opplysningene. Tillatelser kan når som helst trekkes tilbake i telefonens innstillinger.
              </p>
              <p data-l="en">
                Access control, authentication and role-based permissions protect the data. Permissions can be withdrawn at any time in your phone's settings.
              </p>
            </article>
          </div>
          {/* Full policy */}
          <div className="policy" id="personvernerklaering">
            <div className="policy-head">
              <h3>
                <span data-l="no">Fullstendig personvernerklæring</span>
                <span data-l="en">Full privacy policy</span>
              </h3>
              <button className="btn btn-ghost btn-sm toggle-all" type="button" data-toggle-all="" aria-expanded="false" aria-controls="policy-list">
                <span className="ms">unfold_more</span>
                {" "}
                <span className="when-closed"><span data-l="no">Vis alle</span><span data-l="en">Expand all</span></span>
                {" "}
                <span className="when-open">
                  <span data-l="no">Skjul alle</span>
                  <span data-l="en">Collapse all</span>
                </span>
              </button>
            </div>
            <p className="policy-intro" data-l="no">
              Denne personvernerklæringen gjelder for mobilapplikasjonen Bo Trygt Hjemme («appen», «vi», «oss» eller «vår»). Den er laget for brukere av appen og for krav knyttet til publisering i appbutikker, inkludert Google Play. Gjelder fra og sist oppdatert 22. april 2026.
            </p>
            <p className="policy-intro" data-l="en">
              This Privacy Policy applies to the Bo Trygt Hjemme mobile application (“the App”, “we”, “our” or “us”). It is intended for app users and for app store compliance, including Google Play requirements. Effective and last updated 22 April 2026.
            </p>
            <div id="policy-list">
              <details className="acc">
                <summary>
                  <span className="num">1</span>
                  <span data-l="no">Hvilke opplysninger vi samler inn</span>
                  <span data-l="en">Information we collect</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <h5>1.1 Konto- og identitetsopplysninger</h5>
                  <p>Når du oppretter og bruker en konto, kan vi behandle:</p>
                  <ul>
                    <li>Fullt navn</li>
                    <li>E-postadresse</li>
                    <li>Fødselsnummer eller annet ID-nummer som brukeren selv legger inn</li>
                    <li>Telefonnummer</li>
                    <li>Adresse</li>
                    <li>Kjønn, dersom dette oppgis</li>
                    <li>Brukerrolle i gruppen, for eksempel administrator, medlem eller spesialrolle</li>
                  </ul>
                  <h5>1.2 Lokasjonsdata</h5>
                  <p>
                    Appen behandler presise lokasjonsdata, inkludert breddegrad, lengdegrad og tilknyttet metadata, for sikkerhetsfunksjoner og gruppeoversikt. Avhengig av rolle og innstillinger kan lokasjon behandles både i forgrunnen og i bakgrunnen, også når appen ikke er aktivt åpen. Dette omfatter også:
                  </p>
                  <ul>
                    <li>Tidspunkt for siste lokasjonsoppdatering</li>
                    <li>Status for deling av lokasjon</li>
                    <li>Tilstedeværelses- eller heartbeat-tidspunkt for pålogget/avlogget-status</li>
                  </ul>
                  <h5>1.3 Samtale- og kommunikasjonsdata</h5>
                  <p>For å støtte sanntidssamtaler og varslingsfunksjoner behandler vi:</p>
                  <ul>
                    <li>
                      Samtalemetadata, som samtale-ID, gruppe-ID, kanalnavn, innringer-ID, deltakere, status og tidsstempler
                    </li>
                    <li>Data om innkommende samtaler, som navn på innringer, gruppenavn, mottaker og samtalestatus</li>
                    <li>Tilgang til mikrofon for taleanrop</li>
                    <li>Tilgang til kamera der dette er relevant for samtale- eller mediefunksjoner</li>
                  </ul>
                  <p className="callout">
                    Selve lyd- og videotransporten i samtaler leveres av integrerte tredjepartstjenester, se punkt 5.
                  </p>
                  <h5>1.4 Varsler og enhetstoken</h5>
                  <p>For å sende sikkerhetsvarsler og samtalevarsler behandler vi:</p>
                  <ul>
                    <li>Push-token, for eksempel FCM-token</li>
                    <li>Interaksjoner med varsler, for eksempel å godta eller avslå et innkommende anrop</li>
                    <li>Brukerens varslingsinnstillinger</li>
                  </ul>
                  <h5>1.5 Gruppedata og sikkerhetsvarsler</h5>
                  <p>Når du bruker gruppe- og sikkerhetsfunksjoner, kan vi behandle:</p>
                  <ul>
                    <li>Gruppedetaljer, som gruppenavn, gruppekode, medlemskap og administratorroller</li>
                    <li>Sikkerhetsvarsler, inkludert type varsel, avsender, tidsstempel og eventuell lokasjon</li>
                    <li>Varslingshistorikk knyttet til slike hendelser</li>
                    <li>Valgfrie gruppebilder eller bilder lastet opp av autoriserte brukere</li>
                  </ul>
                  <h5>1.6 Tillatelser og enhetsstatus</h5>
                  <p>For driftssikkerhet og pålitelig funksjon kan vi lagre:</p>
                  <ul>
                    <li>Status for lokasjonstillatelse</li>
                    <li>Status for varslingstillatelse</li>
                    <li>Status for mikrofontillatelse</li>
                    <li>Status for kameratillatelse</li>
                    <li>Om lokasjonstjenester er slått på eller av</li>
                    <li>Innloggingsstatus og tidspunkt for siste kontroll av tillatelser</li>
                  </ul>
                </div>
                <div className="acc-body" data-l="en">
                  <h5>1.1 Account and identity information</h5>
                  <p>When you create and use an account, we may process:</p>
                  <ul>
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>National or personal ID number entered by the user</li>
                    <li>Phone number</li>
                    <li>Address</li>
                    <li>Gender, if provided</li>
                    <li>User role in a group, such as admin, member or special role</li>
                  </ul>
                  <h5>1.2 Location data</h5>
                  <p>
                    The App processes precise location data, including latitude, longitude and related metadata, for safety features and group visibility. Depending on role and settings, location may be processed in both the foreground and the background, including when the App is not actively open. This also includes:
                  </p>
                  <ul>
                    <li>Last location update timestamp</li>
                    <li>Location-sharing status</li>
                    <li>Presence or heartbeat timestamp for online or offline status</li>
                  </ul>
                  <h5>1.3 Call and communication data</h5>
                  <p>To support real-time calls and alerts, we process:</p>
                  <ul>
                    <li>
                      Call metadata such as call ID, group ID, channel name, caller ID, participant IDs, status and timestamps
                    </li>
                    <li>Incoming call event data such as caller name, group name, recipient ID and call status</li>
                    <li>Microphone access for voice calling</li>
                    <li>Camera access where relevant to call or media features</li>
                  </ul>
                  <p className="callout">
                    Voice and video transport for calls is handled by integrated third-party communication services. See section 5.
                  </p>
                  <h5>1.4 Notifications and device tokens</h5>
                  <p>To deliver call and safety notifications, we process:</p>
                  <ul>
                    <li>Push tokens, such as FCM tokens</li>
                    <li>Notification interaction events, such as accepting or declining an incoming call</li>
                    <li>User notification preferences</li>
                  </ul>
                  <h5>1.5 Group and safety alert data</h5>
                  <p>When you use group and safety features, we may process:</p>
                  <ul>
                    <li>Group details such as group name, group code, memberships and admin assignments</li>
                    <li>Safety alert records, including alert type, sender, timestamps and optional location</li>
                    <li>Notification history linked to those events</li>
                    <li>Optional group images or photos uploaded by authorised users</li>
                  </ul>
                  <h5>1.6 Permission and device status data</h5>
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
              </details>
              <details className="acc">
                <summary>
                  <span className="num">2</span>
                  <span data-l="no">Hvordan vi bruker opplysningene</span>
                  <span data-l="en">How we use your information</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>Vi bruker personopplysningene for å:</p>
                  <ul>
                    <li>Opprette og administrere brukerkontoer</li>
                    <li>Autentisere brukere og sikre tilgang til appen</li>
                    <li>Opprette og administrere grupper og medlemskap</li>
                    <li>Tilby posisjonsdeling for trygghet og sikkerhet</li>
                    <li>Aktivere sanntidsfunksjoner for samtaler og deltakelse</li>
                    <li>Sende push-varsler for samtaler og sikkerhetshendelser</li>
                    <li>Vise oppdatert tilstedeværelsesstatus i en sikkerhetskontekst</li>
                    <li>Vedlikeholde tjenesten, feilsøke og forebygge misbruk</li>
                  </ul>
                </div>
                <div className="acc-body" data-l="en">
                  <p>We use personal data to:</p>
                  <ul>
                    <li>Create and manage user accounts</li>
                    <li>Authenticate users and secure access to the App</li>
                    <li>Create and manage groups and memberships</li>
                    <li>Provide safety-focused location sharing</li>
                    <li>Enable real-time calling and participation features</li>
                    <li>Deliver push notifications for calls and safety events</li>
                    <li>Provide up-to-date presence status in a safety context</li>
                    <li>Maintain the service, troubleshoot issues and prevent misuse</li>
                  </ul>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">3</span>
                  <span data-l="no">Rettslig grunnlag</span>
                  <span data-l="en">Legal bases</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Der personvernregelverk som GDPR gjelder, behandler vi personopplysninger basert på ett eller flere av følgende grunnlag:
                  </p>
                  <ul>
                    <li>Avtaleoppfyllelse – for å levere appens kjernefunksjoner</li>
                    <li>Berettigede interesser – som sikkerhet, stabilitet og forebygging av misbruk</li>
                    <li>Samtykke – der dette kreves, særlig for enkelte tillatelser</li>
                    <li>Rettslige forpliktelser – der dette er aktuelt</li>
                  </ul>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    Where privacy laws such as the GDPR apply, we process personal data under one or more of the following legal bases:
                  </p>
                  <ul>
                    <li>Performance of a contract – to provide the core functionality of the App</li>
                    <li>Legitimate interests – such as safety, service integrity and prevention of misuse</li>
                    <li>Consent – where required, especially for certain permissions</li>
                    <li>Legal obligations – where applicable</li>
                  </ul>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">4</span>
                  <span data-l="no">Tillatelser appen ber om</span>
                  <span data-l="en">App permissions we request</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Avhengig av enhet, plattform og funksjonene du velger å bruke, kan appen be om følgende tillatelser:
                  </p>
                  <ul>
                    <li>Presis eller omtrentlig posisjon, inkludert posisjon i bakgrunnen</li>
                    <li>Mikrofon</li>
                    <li>Kamera</li>
                    <li>Varsler</li>
                    <li>Forgrunns- og bakgrunnstjenester som er nødvendige for posisjon og samtaler</li>
                  </ul>
                  <p>
                    Du kan når som helst trekke tilbake tillatelser i innstillingene på enheten din. Enkelte funksjoner kan da bli utilgjengelige eller fungere begrenset.
                  </p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    Depending on your device, platform and the features you choose to use, the App may request the following permissions:
                  </p>
                  <ul>
                    <li>Precise or approximate location, including background location</li>
                    <li>Microphone</li>
                    <li>Camera</li>
                    <li>Notifications</li>
                    <li>Foreground and background service permissions needed for location and calling</li>
                  </ul>
                  <p>
                    You can withdraw permissions at any time in your device settings. Some features may stop working or work in a limited way if permissions are denied.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">5</span>
                  <span data-l="no">Tredjepartstjenester og deling av data</span>
                  <span data-l="en">Third-party services and data sharing</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Vi bruker betrodde tjenesteleverandører for å drifte appen. Opplysninger deles bare i den grad det er nødvendig for å levere funksjonaliteten.
                  </p>
                  <ul>
                    <li><b>Supabase:</b> autentisering, database, sanntidsabonnementer, serverfunksjoner og lagring</li>
                    <li>
                      <b>Google Firebase Cloud Messaging (FCM):</b>
                      {" "}levering av push-varsler for samtaler og sikkerhetshendelser
                    </li>
                    <li><b>Agora:</b> sanntidstransport av lyd og video i samtaler</li>
                  </ul>
                  <p>Basert på dagens implementasjon bruker appen ikke tredjeparts annonse-SDK-er.</p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    We use trusted service providers to operate the App. Data is shared only where needed to provide functionality.
                  </p>
                  <ul>
                    <li>
                      <b>Supabase:</b>
                      {" "}authentication, database, real-time subscriptions, server functions and storage
                    </li>
                    <li>
                      <b>Google Firebase Cloud Messaging (FCM):</b>
                      {" "}delivery of push notifications for calls and safety alerts
                    </li>
                    <li><b>Agora:</b> real-time audio and video transport for calls</li>
                  </ul>
                  <p>Based on the current implementation, the App does not use third-party advertising SDKs.</p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">6</span>
                  <span data-l="no">Lagringstid</span>
                  <span data-l="en">Data retention</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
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
                    <li>Push-token lagres og ryddes bort dersom de blir ugyldige</li>
                  </ul>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    We retain personal data for as long as needed to provide the service, maintain safety features, resolve disputes and comply with legal obligations. Retention may vary depending on the type of data:
                  </p>
                  <ul>
                    <li>Account and profile data is retained while the account remains active</li>
                    <li>Group, call and alert history is retained while relevant for operations and safety</li>
                    <li>
                      Location and status fields are updated or cleared according to the App's logic and the group lifecycle
                    </li>
                    <li>Push tokens are retained and cleaned up when they become invalid</li>
                  </ul>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">7</span>
                  <span data-l="no">Sikkerhet</span>
                  <span data-l="en">Security</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Vi bruker rimelige tekniske og organisatoriske tiltak for å beskytte personopplysninger, inkludert tilgangskontroll, autentisering og rollebasert tilgang der det er relevant. Ingen overføring eller lagring er likevel hundre prosent sikker.
                  </p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    We use reasonable technical and organisational measures to protect personal data, including access controls, authentication and role-based permissions where relevant. However, no method of transmission or storage is completely secure.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">8</span>
                  <span data-l="no">Internasjonale overføringer</span>
                  <span data-l="en">International data transfers</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Opplysningene dine kan bli behandlet i andre land enn landet du befinner deg i, avhengig av hvor infrastrukturen og tjenesteleverandørene våre opererer. Ved behov bruker vi egnede sikkerhetstiltak etter gjeldende regelverk.
                  </p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    Your information may be processed in countries other than your own, depending on where our infrastructure and service providers operate. Where required, we rely on appropriate safeguards under applicable law.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">9</span>
                  <span data-l="no">Dine rettigheter</span>
                  <span data-l="en">Your privacy rights</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Avhengig av hvilket land eller hvilken region du tilhører, kan du ha rett til innsyn, retting, sletting, begrensning, dataportabilitet eller å protestere mot behandling. Der behandlingen bygger på samtykke, kan samtykket trekkes tilbake.
                  </p>
                  <p>Kontakt oss via opplysningene i punkt 12 dersom du vil utøve rettighetene dine.</p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    Depending on your country or region, you may have the right to access, correct, delete, restrict, port or object to the processing of your personal data. Where processing is based on consent, you may withdraw that consent.
                  </p>
                  <p>Please contact us using the details in section 12 if you want to exercise your rights.</p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">10</span>
                  <span data-l="no">Barns personvern</span>
                  <span data-l="en">Children's privacy</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Appen er ikke ment for barn under minstealder etter lokal lovgivning. Vi samler ikke bevisst inn personopplysninger fra barn i strid med gjeldende regler.
                  </p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    The App is not intended for children under the minimum age required by local law. We do not knowingly collect personal data from children in violation of applicable law.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">11</span>
                  <span data-l="no">Endringer i erklæringen</span>
                  <span data-l="en">Changes to this policy</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p>
                    Vi kan oppdatere denne personvernerklæringen fra tid til annen. Ved vesentlige endringer oppdaterer vi datoen for siste oppdatering og gir eventuelt ytterligere varsel der dette kreves.
                  </p>
                </div>
                <div className="acc-body" data-l="en">
                  <p>
                    We may update this Privacy Policy from time to time. If material changes are made, we will update the last updated date and may provide additional notice where required.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span className="num">12</span>
                  <span data-l="no">Kontakt oss</span>
                  <span data-l="en">Contact us</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body" data-l="no">
                  <p><b>Behandlingsansvarlig / app-eier:</b> Bo Konsept AS</p>
                  <p><b>E-post:</b> <a href="mailto:post@bokonseptas.no">post@bokonseptas.no</a></p>
                  <p><b>Adresse:</b> Kristian Bogneruds vei 43, 0956 Oslo, Norge</p>
                </div>
                <div className="acc-body" data-l="en">
                  <p><b>Data controller / app owner:</b> Bo Konsept AS</p>
                  <p><b>Email:</b> <a href="mailto:post@bokonseptas.no">post@bokonseptas.no</a></p>
                  <p><b>Address:</b> Kristian Bogneruds vei 43, 0956 Oslo, Norway</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ FAQ ═════════════════════════ */}
      <section className="sec sec-alt" id="faq">
        <div className="container faq-grid">
          <div className="faq-side reveal">
            <span className="eyebrow"><span className="ms">help</span>FAQ</span>
            <h2 className="h2">
              <span data-l="no">Spørsmål og <em className="serif">svar</em></span>
              <span data-l="en">Questions and <em className="serif">answers</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">Finner du ikke svaret? Vi hjelper deg gjerne.</span>
              <span data-l="en">Can't find the answer? We're happy to help.</span>
            </p>
            <div className="support-card">
              <h3 data-l="no">Hjelp og støtte</h3>
              <h3 data-l="en">Help and support</h3>
              <a href="mailto:post@bokonseptas.no"><span className="ms">mail</span>post@bokonseptas.no</a>
              {" "}
              <a href="tel:+4745807438"><span className="ms">call</span>458 07 438</a>
              {" "}
              <a href="/">
                <span className="ms">language</span>
                www.bokonseptas.no
              </a>
            </div>
          </div>
          <div className="faq">
            <div className="faq-group reveal">
              <h3 data-l="no">Generelt</h3>
              <h3 data-l="en">General</h3>
              <details className="acc">
                <summary>
                  <span data-l="no">Når varselet frem hvis telefonen er låst eller på lydløs?</span>
                  <span data-l="en">Does the alert get through if the phone is locked or on silent?</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Ja. «Jeg trenger hjelp!» er bygget for å ringe i fullskjerm hos alle i gruppen, også når telefonen er låst, på lydløs eller appen er lukket. Slå av batterioptimalisering for appen på Android for best mulig pålitelighet.
                  </p>
                  <p data-l="en">
                    Yes. “I need help!” is built to ring full screen for everyone in the group, even when the phone is locked, on silent or the app is closed. On Android, turn off battery optimisation for the app for the best reliability.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Hvem kan se posisjonen til brukeren?</span>
                  <span data-l="en">Who can see the user's location?</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Bare medlemmene i din gruppe. Posisjonen til en demensbruker vises på Plassering-siden etter at administratorens søknad i portalen er godkjent.
                  </p>
                  <p data-l="en">
                    Only the members of your group. A dementia user's location appears on the Location page once the admin's application in the portal has been approved.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Hvilke telefoner støttes?</span>
                  <span data-l="en">Which phones are supported?</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Android 10 eller nyere via Google Play. iPhone med iOS 13 eller nyere – App Store-versjonen kommer snart. Se{" "}
                    <a href="#veiledning">systemkravene</a>
                    {" "}for detaljer.
                  </p>
                  <p data-l="en">
                    Android 10 or later via Google Play. iPhone with iOS 13 or later – the App Store version is coming soon. See the{" "}
                    <a href="#veiledning">system requirements</a>
                    {" "}for details.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Må jeg registrere meg i portalen?</span>
                  <span data-l="en">Do I need to sign up for the portal?</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Nei. Du logger inn med samme e-post og passord som i appen. Bare gruppeadministratorer har tilgang til portalen.
                  </p>
                  <p data-l="en">
                    No. You sign in with the same email and password as in the app. Only group admins have access to the portal.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Hvor lang tid tar det å få godkjent en demensbruker?</span>
                  <span data-l="en">How long does it take to approve a dementia user?</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">Vanligvis 24–48 timer. Du kan følge statusen på søknaden i portalen når som helst.</p>
                  <p data-l="en">
                    Usually 24–48 hours. You can track the status of the application in the portal at any time.
                  </p>
                </div>
              </details>
            </div>
            <div className="faq-group reveal">
              <h3 data-l="no">Feilsøking</h3>
              <h3 data-l="en">Troubleshooting</h3>
              <details className="acc">
                <summary>
                  <span data-l="no">Appen vil ikke laste ned</span>
                  <span data-l="en">The app won't download</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Sjekk at internettforbindelsen er stabil og at det er nok ledig lagringsplass på enheten (minst 100 MB).
                  </p>
                  <p data-l="en">
                    Check that your internet connection is stable and that there is enough free storage on the device (at least 100 MB).
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Appen krasjer ved oppstart</span>
                  <span data-l="en">The app crashes on launch</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">Start enheten på nytt, tøm appens hurtigbuffer eller installer appen på nytt.</p>
                  <p data-l="en">Restart the device, clear the app cache or reinstall the app.</p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Tillatelser fungerer ikke</span>
                  <span data-l="en">Permissions aren't working</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Gå til enhetens innstillinger og slå på tillatelser for plassering, varsler og kamera/mikrofon for Bo Trygt Hjemme.
                  </p>
                  <p data-l="en">
                    Open your device settings and turn on location, notification and camera/microphone permissions for Bo Trygt Hjemme.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Jeg får ikke logget inn</span>
                  <span data-l="en">I can't log in</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Dobbeltsjekk e-postadressen og passordet. Bruk «Glemt passord» på innloggingsskjermen om nødvendig.
                  </p>
                  <p data-l="en">
                    Double-check your email address and password. Use “Forgot password” on the login screen if needed.
                  </p>
                </div>
              </details>
              <details className="acc">
                <summary>
                  <span data-l="no">Språket endrer seg ikke</span>
                  <span data-l="en">The language doesn't change</span>
                  <span className="ms chev">expand_more</span>
                </summary>
                <div className="acc-body">
                  <p data-l="no">
                    Velg ønsket språk fra språkvelgeren øverst til høyre på innloggingsskjermen, eller under Innstillinger i appen.
                  </p>
                  <p data-l="en">
                    Choose your language from the picker in the top right corner of the login screen, or under Settings in the app.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ RESOURCES ═════════════════════════ */}
      <section className="sec res-sec" id="ressurser">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              <span className="ms">folder_open</span>
              <span data-l="no">Ressurser</span>
              <span data-l="en">Resources</span>
            </span>
            <h2 className="h2">
              <span data-l="no">Veiledning, personvern og <em className="serif">portal</em></span>
              <span data-l="en">Guide, privacy and <em className="serif">portal</em></span>
            </h2>
            <p className="lead">
              <span data-l="no">De offisielle sidene for Bo Trygt Hjemme – samlet på ett sted.</span>
              <span data-l="en">The official Bo Trygt Hjemme pages – all in one place.</span>
            </p>
          </div>
          <div className="res-grid">
            <a className="card res-card reveal" href="/botrygthjemme/hvordan-bruke-appen/">
              <span className="icon-tile"><span className="ms">menu_book</span></span>
              <h3 data-l="no">Brukerveiledning</h3>
              <h3 data-l="en">User guide</h3>
              <p data-l="no">
                Komplett veiledning for installasjon, oppsett og bruk av appen – fra systemkrav til demensomsorg og feilsøking.
              </p>
              <p data-l="en">
                The complete guide to installing, setting up and using the app – from requirements to dementia care and troubleshooting. In Norwegian.
              </p>
              <span className="res-link">
                <span data-l="no">Åpne veiledningen</span>
                <span data-l="en">Open the guide</span>
                <span className="ms">arrow_outward</span>
              </span>
            </a>
            {" "}
            <a className="card res-card reveal" style={{ "--d": "1" } as CSSProperties} href="/botrygthjemme-personvernerklaering/">
              <span className="icon-tile"><span className="ms">shield_lock</span></span>
              <h3 data-l="no">Personvernerklæring</h3>
              <h3 data-l="en">Privacy policy</h3>
              <p data-l="no">
                Hvordan Bo Trygt Hjemme samler inn, bruker, lagrer og beskytter personopplysninger – på norsk og engelsk.
              </p>
              <p data-l="en">
                How Bo Trygt Hjemme collects, uses, stores and protects personal data – in Norwegian and English.
              </p>
              <span className="res-link">
                <span data-l="no">Les personvernerklæringen</span>
                <span data-l="en">Read the privacy policy</span>
                <span className="ms">arrow_outward</span>
              </span>
            </a>
            {" "}
            <a className="card res-card reveal" style={{ "--d": "2" } as CSSProperties} href="https://portal.bokonseptas.no/" target="_blank" rel="noopener noreferrer">
              <span className="icon-tile sand"><span className="ms">admin_panel_settings</span></span>
              <h3>BoTrygtHjemme Portal</h3>
              <p data-l="no">For gruppeadministratorer: søk om å tildele en demensbruker og følg statusen på søknaden.</p>
              <p data-l="en">
                For group admins: apply to assign a dementia user and track the status of the application.
              </p>
              <span className="res-link">
                <span data-l="no">Gå til portalen</span>
                <span data-l="en">Go to the portal</span>
                <span className="ms">arrow_outward</span>
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ PARTNERS ═════════════════════════ */}
      <section className="sec" id="partnere">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              <span className="ms">handshake</span>
              <span data-l="no">Bak appen</span>
              <span data-l="en">Behind the app</span>
            </span>
            <h2 className="h2">
              <span data-l="no">Et samarbeid for <em className="serif">tryggere hverdager</em></span>
              <span data-l="en">A partnership for <em className="serif">safer everyday lives</em></span>
            </h2>
          </div>
          <div className="partners">
            <article className="card partner reveal">
              <div className="logo-box">
                <Img src="/img/bth/bokonsept-logo.png" alt="Bo Konsept AS" width={219} height={76} />
              </div>
              <span className="tag role-tag">
                <span data-l="no">Eier og behandlingsansvarlig</span>
                <span data-l="en">Owner and data controller</span>
              </span>
              <p data-l="no">
                Spesialister på fremtidsrettede boligkonsepter som kombinerer estetikk og funksjonalitet for en trygg hverdag.
              </p>
              <p data-l="en">
                Specialists in forward-looking housing concepts that combine aesthetics and functionality for a safe everyday life.
              </p>
              <a className="more" href="/">
                <span data-l="no">Besøk bokonseptas.no</span>
                <span data-l="en">Visit bokonseptas.no</span>
                <span className="ms">arrow_outward</span>
              </a>
            </article>
            <article className="card partner reveal" style={{ "--d": "1" } as CSSProperties}>
              <div className="logo-box">
                <span className="brandmark">
                  <Img src="/img/bth/bkr-symbol.png" alt="" width={121} height={42} />
                  <span className="brandmark-txt">
                    <b>BKR Tech Solutions</b>
                    <small data-l="no">Teknologipartner</small>
                    <small data-l="en">Technology partner</small>
                  </span>
                </span>
              </div>
              <span className="tag role-tag">
                <span data-l="no">Utvikling og plattform</span>
                <span data-l="en">Development and platform</span>
              </span>
              <p data-l="no">
                Teknologipartneren som leverer den robuste og skalerbare plattformen bak Bo Trygt Hjemme – fra appen til varsler og samtaler i sanntid.
              </p>
              <p data-l="en">
                The technology partner delivering the robust, scalable platform behind Bo Trygt Hjemme – from the app to real-time alerts and calls.
              </p>
              <a className="more" href="https://bkrtechsolutions.com.pk" target="_blank" rel="noopener noreferrer">
                <span data-l="no">Besøk bkrtechsolutions.com.pk</span>
                <span data-l="en">Visit bkrtechsolutions.com.pk</span>
                <span className="ms">arrow_outward</span>
              </a>
            </article>
          </div>
        </div>
      </section>
      {/* ═════════════════════════ CTA + CONTACT ═════════════════════════ */}
      <section id="kontakt">
        <div className="container">
          <div className="cta reveal" id="last-ned">
            <div style={{ position: "relative", zIndex: "1" } as CSSProperties}>
              <span className="eyebrow" style={{ color: "var(--teal-200)" } as CSSProperties}>
                <span className="ms">download</span>
                <span data-l="no">Last ned</span>
                <span data-l="en">Download</span>
              </span>
              <h2 className="h2">
                <span data-l="no">Gi familien trygghet – <em className="serif">allerede i dag</em></span>
                <span data-l="en">Give your family peace of mind – <em className="serif">starting today</em></span>
              </h2>
              <p className="lead">
                <span data-l="no">Last ned Bo Trygt Hjemme og kom i gang på få minutter.</span>
                <span data-l="en">Download Bo Trygt Hjemme and get started in minutes.</span>
              </p>
              <div className="store-row">
                <PlayButton />
                {" "}
                <AppStoreSoon />
              </div>
            </div>
            <div className="contact-list">
              <a href="mailto:post@bokonseptas.no">
                <span className="ms">mail</span>
                <span><small data-l="no">E-post</small><small data-l="en">Email</small><b>post@bokonseptas.no</b></span>
              </a>
              {" "}
              <a href="tel:+4745807438">
                <span className="ms">call</span>
                <span>
                  <small data-l="no">Telefon (Norge)</small>
                  <small data-l="en">Phone (Norway)</small>
                  <b>458 07 438</b>
                </span>
              </a>
              <div>
                <span className="ms">location_on</span>
                <span>
                  <small data-l="no">Adresse</small>
                  <small data-l="en">Address</small>
                  <b>Kristian Bogneruds vei 43, 0956 Oslo</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
