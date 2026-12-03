"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const address = site.addressLines.join(", ");
const tel = `tel:${site.phone.replace(/\s/g, "")}`;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 text-white transition-colors duration-300 ${
        solid ? "bg-plum-deep shadow-lg shadow-black/10" : "bg-transparent"
      }`}
    >
      {/* Felső sáv: cím balra, telefon jobbra */}
      <div
        className={`relative z-10 overflow-hidden border-b border-white/20 transition-all duration-300 ${
          scrolled && !open ? "max-h-0 border-transparent opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 py-2.5 text-sm">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-2 hover:underline"
          >
            <Icon name="pin" className="h-4 w-4 shrink-0" />
            <span className="truncate">{address}</span>
          </a>
          <a href={tel} className="flex shrink-0 items-center gap-2 font-medium hover:underline">
            <Icon name="phone" className="h-4 w-4" />
            {site.phone}
          </a>
        </div>
      </div>

      {/* Fő sor: logó balra, menü, foglalás */}
      <div className="relative z-10 mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo className="h-10 sm:h-12" />
        </a>

        <nav aria-label="Fő navigáció" className="hidden gap-7 text-[15px] font-medium uppercase tracking-wide lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link pb-1">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#foglalas"
            onClick={() => setOpen(false)}
            className="hidden border border-white px-7 py-2.5 font-serif text-lg transition hover:bg-white hover:text-plum-deep sm:block"
          >
            Foglalás
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            onClick={() => setOpen((v) => !v)}
            className="relative h-11 w-11 border border-white/60 lg:hidden"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-white transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-[7px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-white transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-white transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-[7px]"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobil menü */}
      <div
        id="mobil-menu"
        inert={!open}
        className={`fixed inset-0 z-0 flex flex-col bg-plum-deep px-6 pb-8 pt-36 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobil navigáció" className="flex-1 overflow-y-auto">
          <ul>
            {nav.map((item, i) => (
              <li
                key={item.href}
                className={`border-b border-white/15 transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-serif text-[28px]"
                >
                  {item.label}
                  <span className="font-sans text-sm text-white/50">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 space-y-5">
          <p className="font-script text-[44px] leading-none text-white/90">Várjuk szeretettel!</p>
          <a
            href="#foglalas"
            onClick={() => setOpen(false)}
            className="block border border-white bg-white py-3.5 text-center font-serif text-xl text-plum-deep"
          >
            Foglalás
          </a>
          <a href={tel} className="block border border-white/60 py-3.5 text-center font-serif text-xl">
            {site.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
