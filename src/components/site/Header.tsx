"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MAIN_NAV, SITE, type NavItem } from "@/lib/site";
import { SmartLink } from "@/components/SmartLink";
import { ArrowRight, ArrowUpRight, ChevronDown, Close, Mail, Menu, Phone } from "@/components/icons";

// Light editorial header, matching the home page design (code.html).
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

  const solid = scrolled || mobileOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-jakarta">
      {/* The frosted background is its own layer: backdrop-filter on <header> itself
          would make the header the containing block of the fixed mobile menu,
          squeezing the menu to 0px height. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b border-nordic-border bg-nordic-alabaster/90 shadow-[0_12px_30px_-24px_rgb(22_58_54/0.45)] backdrop-blur-xl transition-opacity duration-500 ease-out-soft ${
          solid ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${
          solid ? "h-[72px]" : "h-[84px]"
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
                    aria-current={item.href === pathname ? "page" : undefined}
                    className="group relative block rounded-full px-4 py-2 text-sm font-medium text-nordic-muted transition-colors hover:text-nordic-forest aria-[current=page]:font-semibold aria-[current=page]:text-nordic-forest"
                  >
                    {item.label}
                    {/* amber dot under the current page, a short line on hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-nordic-amber transition-all duration-300 ${
                        item.href === pathname ? "w-[3px]" : "w-0 group-hover:w-5"
                      }`}
                    />
                  </SmartLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SmartLink
            href="/kontakt-oss/"
            className="group hidden items-center gap-2 rounded-full bg-nordic-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-nordic-forest-hover sm:inline-flex"
          >
            Kontakt oss
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </SmartLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-nordic-border bg-white text-nordic-forest transition-colors hover:bg-nordic-linen lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobilmeny"
            aria-label={mobileOpen ? "Lukk meny" : "Åpne meny"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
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
        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-nordic-muted transition-colors hover:text-nordic-forest aria-expanded:text-nordic-forest"
      >
        {item.label}
        <ChevronDown size={15} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute top-full left-1/2 w-[min(580px,90vw)] -translate-x-1/2 pt-3 transition-all duration-300 ease-out-soft ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-2 rounded-editorial border border-nordic-border bg-white p-2.5 shadow-[0_30px_60px_-30px_rgb(22_58_54/0.4)]">
          {item.children?.map((product, i) => (
            <ProductPanel
              key={product.label}
              product={product}
              index={i}
              tone={i === 0 ? "forest" : "amber"}
              onNavigate={() => setOpen(false)}
            />
          ))}
        </div>
      </div>
    </li>
  );
}

const TONES = {
  forest: {
    panel: "bg-nordic-linen",
    tile: "bg-nordic-forest text-white",
    icon: <ShieldMini />,
  },
  amber: {
    panel: "bg-nordic-amber-soft",
    tile: "bg-nordic-amber text-white",
    icon: <CalendarMini />,
  },
} as const;

/** One product in the "Våre produkter" dropdown: its main link and its sub-pages */
function ProductPanel({
  product,
  index,
  tone,
  onNavigate,
}: {
  product: NavItem;
  index: number;
  tone: keyof typeof TONES;
  onNavigate: () => void;
}) {
  const t = TONES[tone];
  return (
    <div className={`flex flex-col rounded-2xl p-4 ${t.panel}`}>
      <div className="flex items-center justify-between">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${t.tile}`}>{t.icon}</span>
        <span className="font-fmono text-xs text-nordic-muted">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <SmartLink
        href={product.href}
        external={product.external}
        className="group mt-3 flex items-center gap-1.5 font-editorial text-xl font-semibold text-nordic-forest transition-colors hover:text-nordic-amber"
        onClick={onNavigate}
      >
        {product.label}
        {product.external ? (
          <ArrowUpRight size={15} />
        ) : (
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        )}
      </SmartLink>
      {product.children && (
        <ul className="mt-3 space-y-0.5 border-t border-nordic-border pt-3">
          {product.children.map((c) => (
            <li key={c.label}>
              <SmartLink
                href={c.href}
                external={c.external}
                onClick={onNavigate}
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-nordic-muted transition-colors hover:bg-white hover:text-nordic-forest"
              >
                {c.label}
                {c.external && <ArrowUpRight size={14} />}
              </SmartLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileMenu({ open, pathname, onNavigate }: { open: boolean; pathname: string; onNavigate: () => void }) {
  const [productsOpen, setProductsOpen] = useState(false);
  return (
    <div
      id="mobilmeny"
      className={`fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-nordic-alabaster/[0.97] backdrop-blur-xl transition-all duration-500 ease-out-soft lg:hidden ${
        open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <nav aria-label="Mobilmeny" className="container-x pt-4 pb-10">
        <ul className="divide-y divide-nordic-border">
          {MAIN_NAV.map((item) =>
            item.children ? (
              <li key={item.label}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left font-editorial text-2xl font-semibold text-nordic-forest"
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
                    <ul className="mb-4 space-y-1 rounded-editorial border border-nordic-border bg-white p-2">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <SmartLink
                            href={c.href}
                            external={c.external}
                            onClick={onNavigate}
                            className="flex items-center justify-between rounded-xl px-3 py-3 font-semibold text-nordic-forest"
                          >
                            {c.label}
                            {c.external && <ArrowUpRight size={16} />}
                          </SmartLink>
                          {c.children && (
                            <ul className="ml-3 border-l-2 border-nordic-amber/30 pl-3">
                              {c.children.map((g) => (
                                <li key={g.label}>
                                  <SmartLink
                                    href={g.href}
                                    external={g.external}
                                    onClick={onNavigate}
                                    className="flex items-center justify-between rounded-lg px-2 py-2.5 text-[15px] text-nordic-muted"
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
                <SmartLink
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-editorial text-2xl font-semibold text-nordic-forest"
                >
                  {item.label}
                  {item.href === pathname && <span aria-hidden="true" className="size-2 rounded-full bg-nordic-amber" />}
                </SmartLink>
              </li>
            ),
          )}
        </ul>
        <SmartLink
          href="/kontakt-oss/"
          onClick={onNavigate}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-nordic-forest px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-nordic-forest-hover"
        >
          Kontakt oss
          <ArrowRight size={18} />
        </SmartLink>
        <div className="mt-8 space-y-3 rounded-editorial border border-nordic-border bg-white p-5 text-[15px]">
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-nordic-forest">
            <Mail size={18} className="text-nordic-eucalyptus" />
            {SITE.email}
          </a>
          <a href={SITE.phoneHref} className="flex items-center gap-3 text-nordic-forest">
            <Phone size={18} className="text-nordic-eucalyptus" />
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
