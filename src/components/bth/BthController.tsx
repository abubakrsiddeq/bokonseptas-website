"use client";

import { useEffect } from "react";

type Lang = "no" | "en";
export type BthMeta = Record<Lang, { t: string; d: string }>;

const POLICY_HASHES = ["#personvernerklaering", "#privacy", "#privacy-policy"];

/**
 * All interactive behaviour of the Bo Trygt Hjemme pages, ported from the original vanilla script:
 * language switch (NO/EN), header shadow, scroll progress, back-to-top, mobile menu, guide tabs,
 * platform switch, policy expand-all, scroll spy and reveal-on-scroll. The markup is server rendered;
 * this component only wires it up, so the pages work and read fine before (and without) JavaScript.
 */
export function BthController({ meta }: { meta: BthMeta }) {
  useEffect(() => {
    const d = document.documentElement;
    const ac = new AbortController();
    const on = { signal: ac.signal } as const;
    const observers: { disconnect(): void }[] = [];
    const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
      Array.from(root.querySelectorAll<T>(sel) as unknown as T[]);

    // ── Language ───────────────────────────────────────────────
    const metaDesc = document.querySelector('meta[name="description"]');
    let wantTitle = meta.no.t;
    const setLang = (l: Lang, save: boolean) => {
      d.lang = l;
      wantTitle = meta[l].t;
      document.title = wantTitle;
      metaDesc?.setAttribute("content", meta[l].d);
      $$("[data-set-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setLang === l)));
      $$("[data-aria-no]").forEach((el) =>
        el.setAttribute("aria-label", (l === "no" ? el.dataset.ariaNo : el.dataset.ariaEn) ?? ""),
      );
      if (save) {
        try {
          localStorage.setItem("bth-lang", l);
        } catch {}
      }
    };
    setLang(d.lang === "en" ? "en" : "no", false);
    // Next.js writes the (Norwegian) metadata title again after hydration: keep the chosen language's title
    const titleWatch = new MutationObserver(() => {
      if (document.title !== wantTitle) document.title = wantTitle;
    });
    titleWatch.observe(document.head, { childList: true, subtree: true, characterData: true });
    observers.push(titleWatch);
    document.addEventListener(
      "click",
      (e) => {
        const b = (e.target as Element).closest<HTMLElement>("[data-set-lang]");
        if (b) setLang(b.dataset.setLang === "en" ? "en" : "no", true);
      },
      on,
    );

    // ── Header shadow, progress bar, back-to-top ───────────────
    const header = document.querySelector(".site-header");
    const toTop = document.querySelector<HTMLElement>(".to-top");
    const progress = document.querySelector<HTMLElement>(".progress");
    let ticking = false;
    const paint = () => {
      ticking = false;
      const y = window.scrollY;
      const max = d.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      header?.classList.toggle("scrolled", y > 8);
      toTop?.classList.toggle("show", y > 900);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true, signal: ac.signal });
    window.addEventListener("resize", onScroll, { passive: true, signal: ac.signal });
    paint();
    toTop?.addEventListener("click", () => window.scrollTo({ top: 0 }), on);

    // ── Mobile menu ────────────────────────────────────────────
    const menuBtn = document.querySelector<HTMLButtonElement>(".menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (menuBtn && menu) {
      const icon = menuBtn.querySelector(".ms");
      const setMenu = (open: boolean) => {
        menu.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
        if (icon) icon.textContent = open ? "close" : "menu";
        document.body.classList.toggle("menu-open", open);
      };
      menuBtn.addEventListener("click", () => setMenu(menu.hidden), on);
      $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false), on));
      document.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Escape" && !menu.hidden) {
            setMenu(false);
            menuBtn.focus();
          }
        },
        on,
      );
      document.addEventListener(
        "pointerdown",
        (e) => {
          const t = e.target as Node;
          if (!menu.hidden && !menu.contains(t) && !menuBtn.contains(t)) setMenu(false);
        },
        on,
      );
      const wide = window.matchMedia("(min-width: 1180px)");
      wide.addEventListener("change", (e) => e.matches && setMenu(false), on);
    }

    // ── Tabs (guide section on the main page) ──────────────────
    const tabs = $$<HTMLButtonElement>('[role="tab"]');
    const selectTab = (t: HTMLButtonElement, focus: boolean) => {
      tabs.forEach((x) => {
        const sel = x === t;
        x.setAttribute("aria-selected", String(sel));
        x.tabIndex = sel ? 0 : -1;
        const panel = document.getElementById(x.getAttribute("aria-controls") ?? "");
        if (panel) panel.hidden = !sel;
      });
      if (focus) t.focus();
      t.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => selectTab(t, false), on);
      t.addEventListener(
        "keydown",
        (e) => {
          let j: number | null = null;
          if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
          if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
          if (e.key === "Home") j = 0;
          if (e.key === "End") j = tabs.length - 1;
          if (j !== null) {
            e.preventDefault();
            selectTab(tabs[j], true);
          }
        },
        on,
      );
    });

    // ── Platform switch (iPhone / Android steps on the guide page) ──
    $$("[data-platform-group]").forEach((group) => {
      const btns = $$<HTMLButtonElement>("[data-platform]", group);
      btns.forEach((b) =>
        b.addEventListener(
          "click",
          () => {
            group.dataset.active = b.dataset.platform;
            btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          },
          on,
        ),
      );
    });

    // ── Privacy policy: expand / collapse all ──────────────────
    const policyItems = $$<HTMLDetailsElement>("#policy-list details");
    const toggleAll = document.querySelector<HTMLElement>("[data-toggle-all]");
    if (policyItems.length && toggleAll) {
      const allOpen = () => policyItems.every((x) => x.open);
      const setAll = (open: boolean) => {
        policyItems.forEach((x) => (x.open = open));
        toggleAll.setAttribute("aria-expanded", String(open));
      };
      toggleAll.addEventListener("click", () => setAll(!allOpen()), on);
      policyItems.forEach((x) =>
        x.addEventListener("toggle", () => toggleAll.setAttribute("aria-expanded", String(allOpen())), on),
      );
      // Direct links to the policy (e.g. from Google Play) open it fully
      if (POLICY_HASHES.includes(location.hash)) {
        setAll(true);
        const p = document.getElementById("personvernerklaering");
        requestAnimationFrame(() => p?.scrollIntoView());
      }
      $$('a[href="#personvernerklaering"]').forEach((a) => a.addEventListener("click", () => setAll(true), on));
    }

    // ── Scroll spy + reveal ────────────────────────────────────
    const spy = (links: HTMLAnchorElement[], targets: HTMLElement[], rootMargin: string) => {
      if (!links.length || !targets.length) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
          });
        },
        { rootMargin },
      );
      targets.forEach((s) => io.observe(s));
      observers.push(io);
    };
    // Main page: header links follow the sections. Sub pages: table of contents follows the sections.
    spy($$<HTMLAnchorElement>('.nav-links a[href^="#"]'), $$("main > section[id]"), "-45% 0px -50% 0px");
    spy($$<HTMLAnchorElement>('[data-toc] a[href^="#"]'), $$("[data-toc-target]"), "-20% 0px -70% 0px");

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const rv = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              rv.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
      );
      reveals.forEach((el) => rv.observe(el));
      observers.push(rv);
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    return () => {
      ac.abort();
      observers.forEach((o) => o.disconnect());
    };
  }, [meta]);

  return null;
}
