"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MAIN_NAV, SITE, type NavItem } from "@/lib/site";
import { SmartLink } from "@/components/SmartLink";
import { ArrowRight, ArrowUpRight, ChevronDown, Close, Mail, Menu, Phone } from "@/components/icons";

export function Header({ logo }: { logo: React.ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The frosted background is its own layer: backdrop-filter on <header> itself
          would make the header the containing block of the fixed mobile menu,
          squeezing the menu to 0px height. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-white/85 shadow-[0_1px_0_rgb(33_70_83/0.06),0_10px_30px_-18px_rgb(33_70_83/0.35)] backdrop-blur-xl transition-opacity duration-500 ease-out-soft ${
          scrolled || mobileOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${
          scrolled || mobileOpen ? "h-[72px]" : "h-[84px]"
        }`}
      >
        <SmartLink href="/" aria-label={`${SITE.shortName} – til forsiden`} className="shrink-0">
          {logo}
        </SmartLink>

        <nav aria-label="Hovedmeny" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((item) =>
              item.children ? (
                <ProductsMenu key={item.label} item={item} />
              ) : (
                <li key={item.label}>
                  <SmartLink
                    href={item.href}
                    className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:bg-brand-50 hover:text-ink ${
                      item.href === pathname ? "text-ink" : "text-ink/75"
                    }`}
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SmartLink href="/kontakt-oss/" className="btn btn-primary hidden py-3 sm:inline-flex">
            Kontakt oss
            <ArrowRight size={18} />
          </SmartLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobilmeny"
            aria-label={mobileOpen ? "Lukk meny" : "Åpne meny"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}

function ProductsMenu({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 160);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium text-ink/75 transition-colors hover:bg-brand-50 hover:text-ink aria-expanded:bg-brand-50 aria-expanded:text-ink"
      >
        {item.label}
        <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute top-full left-1/2 w-[min(560px,90vw)] -translate-x-1/2 pt-3 transition-all duration-300 ease-out-soft ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-2 rounded-3xl bg-white p-2.5 shadow-lift ring-1 ring-ink/[0.07]">
          {item.children?.map((product, i) => (
            <ProductPanel
              key={product.label}
              product={product}
              tone={i === 0 ? "brand" : "sand"}
              onNavigate={() => setOpen(false)}
            />
          ))}
        </div>
      </div>
    </li>
  );
}

const TONES = {
  brand: {
    panel: "from-brand-50 ring-brand/15",
    tile: "bg-brand text-white shadow-glow",
    divider: "border-brand/15",
    icon: <ShieldMini />,
  },
  sand: {
    panel: "from-sand/60 ring-sand-300/70",
    tile: "bg-ink text-sand",
    divider: "border-sand-300/80",
    icon: <CalendarMini />,
  },
} as const;

/** One product in the "Våre produkter" dropdown: its main link and its sub-pages */
function ProductPanel({
  product,
  tone,
  onNavigate,
}: {
  product: NavItem;
  tone: keyof typeof TONES;
  onNavigate: () => void;
}) {
  const t = TONES[tone];
  return (
    <div className={`flex flex-col rounded-2xl bg-gradient-to-br to-white p-4 ring-1 ${t.panel}`}>
      <SmartLink
        href={product.href}
        external={product.external}
        className="group flex items-center gap-3 rounded-xl"
        onClick={onNavigate}
      >
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${t.tile}`}>{t.icon}</span>
        <span className="flex items-center gap-1 font-semibold text-ink group-hover:text-brand-700">
          {product.label}
          {product.external ? (
            <ArrowUpRight size={15} className="text-brand-700" />
          ) : (
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          )}
        </span>
      </SmartLink>
      {product.children && (
        <ul className={`mt-3 space-y-0.5 border-t pt-3 ${t.divider}`}>
          {product.children.map((c) => (
            <li key={c.label}>
              <SmartLink
                href={c.href}
                external={c.external}
                onClick={onNavigate}
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[14.5px] text-ink/75 transition-colors hover:bg-white hover:text-ink"
              >
                {c.label}
                {c.external && <ArrowUpRight size={14} className="text-brand-700" />}
              </SmartLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [productsOpen, setProductsOpen] = useState(false);
  return (
    <div
      id="mobilmeny"
      className={`fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white/95 backdrop-blur-xl transition-all duration-500 ease-out-soft lg:hidden ${
        open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <nav aria-label="Mobilmeny" className="container-x pt-4 pb-10">
        <ul className="divide-y divide-ink/[0.07]">
          {MAIN_NAV.map((item) =>
            item.children ? (
              <li key={item.label}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-ink"
                  aria-expanded={productsOpen}
                  onClick={() => setProductsOpen((o) => !o)}
                >
                  {item.label}
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div className="collapse-grid" data-open={productsOpen}>
                  <div>
                    <ul className="mb-4 space-y-1 rounded-2xl bg-brand-50 p-2">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <SmartLink
                            href={c.href}
                            external={c.external}
                            onClick={onNavigate}
                            className="flex items-center justify-between rounded-xl px-3 py-3 font-semibold text-ink"
                          >
                            {c.label}
                            {c.external && <ArrowUpRight size={16} />}
                          </SmartLink>
                          {c.children && (
                            <ul className="ml-3 border-l-2 border-brand/25 pl-3">
                              {c.children.map((g) => (
                                <li key={g.label}>
                                  <SmartLink
                                    href={g.href}
                                    external={g.external}
                                    onClick={onNavigate}
                                    className="flex items-center justify-between rounded-lg px-2 py-2.5 text-[15px] text-ink/75"
                                  >
                                    {g.label}
                                    {g.external && <ArrowUpRight size={14} />}
                                  </SmartLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.label}>
                <SmartLink href={item.href} onClick={onNavigate} className="block py-4 text-lg font-semibold text-ink">
                  {item.label}
                </SmartLink>
              </li>
            ),
          )}
        </ul>
        <SmartLink href="/kontakt-oss/" onClick={onNavigate} className="btn btn-primary mt-6 w-full">
          Kontakt oss
          <ArrowRight size={18} />
        </SmartLink>
        <div className="mt-8 space-y-3 text-[15px]">
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-ink/80">
            <Mail size={18} className="text-brand" />
            {SITE.email}
          </a>
          <a href={SITE.phoneHref} className="flex items-center gap-3 text-ink/80">
            <Phone size={18} className="text-brand" />
            {SITE.phone}
          </a>
        </div>
      </nav>
    </div>
  );
}

function ShieldMini() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function CalendarMini() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}
