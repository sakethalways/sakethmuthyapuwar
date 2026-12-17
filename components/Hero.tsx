"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { hero, site } from "@/content/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);

  // then ↔ now: crossfade the hero photo every few seconds
  useEffect(() => {
    if (prefersReducedMotion() || hero.slides.length < 2) return;
    const id = setInterval(() => setSlide((n) => (n + 1) % hero.slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-photo", { opacity: 0, scale: 1.06, duration: 1.6, ease: "power2.out" }, 0)
        .from(".hero-line > span", { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0.15)
        .from(".hero-fade", { y: 20, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.6);

      // gentle depth on scroll: photo drifts slower than the text
      gsap.to(".hero-photo", {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      data-theme="paper"
      className="relative flex flex-col overflow-hidden bg-paper lg:block lg:min-h-[100svh]"
    >
      {/* Photo: right half on desktop, edges dissolve into the paper */}
      <div className="relative order-2 -mt-10 h-[64svh] w-full lg:absolute lg:-top-[6svh] lg:bottom-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[58%]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,180,0,0.28),transparent_65%)] blur-2xl"
        />
        <div className="hero-photo absolute inset-0">
          {hero.slides.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="(min-width: 1024px) 58vw, 100vw"
              aria-hidden={i !== slide}
              className={`hero-mask object-cover ${s.className} transition-opacity duration-[1800ms] ease-in-out ${i === slide ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 order-1 mx-auto flex w-full max-w-[1400px] items-center px-5 pb-4 pt-28 md:px-10 lg:min-h-[100svh] lg:pb-16 lg:pt-24">
        <div className="max-w-[620px]">
          <p className="hero-fade hand text-[1.7rem] text-[#b07b00]">{hero.hello}</p>
          <h1 className="font-display mt-2 text-[clamp(2.8rem,6.2vw,6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-charcoal">
            {hero.headline.map((l, i) => (
              <span key={i} className="hero-line block overflow-hidden pb-[0.05em]">
                <span className="block">{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-6 max-w-[42ch] text-lg leading-relaxed text-charcoal/75">{hero.sub}</p>
          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-charcoal px-6 py-3.5 font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full bg-marigold px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Let&apos;s talk
            </a>
            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                download
                className="rounded-full px-6 py-3.5 font-medium text-charcoal ring-1 ring-charcoal/25 transition hover:ring-charcoal"
              >
                Download resume
              </a>
            )}
          </div>
          <ul className="hero-fade mt-10 flex flex-wrap gap-2" aria-label="What I do">
            {hero.tags.map((t) => (
              <li key={t} className="rounded-full bg-white/70 px-3.5 py-1.5 text-sm text-charcoal/75 ring-1 ring-charcoal/10 backdrop-blur">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
