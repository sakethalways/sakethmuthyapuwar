"use client";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/content";
import { ScrollTrigger } from "@/lib/gsap";
import Logo from "./Logo";

export default function Nav() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Flip nav colours when it sits over an ink (dark) section.
    const triggers: ScrollTrigger[] = [];
    const sync = () => setDark(triggers.some((t) => t.isActive));
    document.querySelectorAll<HTMLElement>("[data-theme='ink']").forEach((el) =>
      triggers.push(
        ScrollTrigger.create({ trigger: el, start: "top 40px", end: "bottom 40px", onToggle: sync }),
      ),
    );
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 400 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      triggers.forEach((t) => t.kill());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const fg = dark || open ? "text-offwhite" : "text-charcoal";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10 ${fg} transition-colors duration-300`}
        >
          <a href="#top" aria-label={`${site.name}, back to top`} className="flex items-center gap-2">
            <Logo className="h-9 w-9" />
            <span className="font-display text-lg font-semibold tracking-tight">Saketh</span>
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul
              className={`flex items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-md transition-colors ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-paper/70 ring-1 ring-charcoal/10"}`}
            >
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={`block rounded-full px-3.5 py-1.5 text-sm transition-colors ${dark ? "hover:bg-white/10" : "hover:bg-charcoal/5"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contact"
            className="hidden rounded-full bg-marigold px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 lg:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-10 pt-24 text-offwhite transition-[clip-path] duration-500 ease-[var(--ease-draw)] lg:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="font-display block py-1 text-[2.6rem] font-semibold leading-tight"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="hand mt-8 text-2xl text-marigold">{site.email}</p>
      </div>
    </>
  );
}
