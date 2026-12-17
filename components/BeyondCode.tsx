"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { beyond } from "@/content/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import YouTubeLite from "./YouTubeLite";

/** Crossfades through a few photos while in view. */
function Slides({ images, sizes, interval = 3200 }: { images: { src: string; alt: string }[]; sizes: string; interval?: number }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || images.length < 2) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setI((n) => (n + 1) % images.length), interval);
    });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [images.length, interval]);
  return (
    <div ref={ref} className="absolute inset-0">
      {images.map((im, n) => (
        <Image
          key={im.src}
          src={im.src}
          alt={im.alt}
          fill
          sizes={sizes}
          className={`object-cover transition-[opacity,transform] duration-[1200ms] ${n === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
        />
      ))}
    </div>
  );
}

function TileLabel({ title, text, dark = true }: { title: string; text: string; dark?: boolean }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 p-4 md:p-6 ${dark ? "bg-gradient-to-t from-ink/85 via-ink/40 to-transparent pt-16 text-offwhite" : ""}`}>
      <h3 className="font-display text-lg font-bold leading-tight sm:text-2xl md:text-[1.75rem]">{title}</h3>
      <p className="mt-1 hidden max-w-[36ch] text-[0.95rem] opacity-85 sm:block">{text}</p>
    </div>
  );
}

export default function BeyondCode() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const { fitFusion, hard75, calisthenics, stage, teaching, travel, art } = beyond;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".bento-tile").forEach((t) => {
        gsap.from(t, {
          clipPath: "inset(12% 6% 12% 6% round 24px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: t, start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // art strip: arrow buttons + click-and-drag for mouse users (trackpads scroll natively)
  const scrollArt = (dir: 1 | -1) => {
    const el = strip.current!;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { down: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    e.currentTarget.scrollLeft = d.left - dx;
  };
  const onUp = () => (drag.current.down = false);

  const tile = "bento-tile relative overflow-hidden rounded-3xl";

  return (
    <section id="beyond" ref={root} data-theme="paper" className="grain relative py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="hand text-xl text-graphite">the rest of me</p>
        <h2 className="font-display mt-1 max-w-[16ch] text-[clamp(2.2rem,4.6vw,4rem)] font-bold">Beyond code</h2>

        <div className="mt-8 grid auto-rows-[250px] grid-cols-2 gap-3 md:auto-rows-[220px] md:gap-4 lg:grid-flow-row-dense lg:grid-cols-4">
          {/* Fit Fusion */}
          <a
            href={fitFusion.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${tile} group col-span-2 row-span-2`}
            aria-label={`${fitFusion.title} on Instagram`}
          >
            <Slides images={fitFusion.images} sizes="(min-width: 1024px) 50vw, 100vw" />
            <TileLabel title={fitFusion.title} text={fitFusion.text} />
            <span className="absolute right-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 text-sm font-medium text-charcoal transition group-hover:bg-marigold">
              @fit_fusion_iare
            </span>
          </a>

          {/* 75 Hard */}
          <div className={`${tile} col-span-2 row-span-2 flex flex-col bg-ink p-4 text-offwhite md:p-6`}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-bold md:text-[1.75rem]">{hard75.title}</h3>
              <p className="hand text-xl text-marigold">75 days. no excuses.</p>
            </div>
            <p className="mt-1 text-[0.95rem] text-offwhite/75">{hard75.text}</p>
            <div className="mt-auto grid gap-2 pt-3 sm:grid-cols-2 sm:gap-3 sm:pt-4">
              {hard75.videos.map((v) => (
                <YouTubeLite key={v.id} id={v.id} title={v.title} />
              ))}
            </div>
          </div>

          {/* Calisthenics */}
          <div className={`${tile} row-span-2`}>
            <Slides images={calisthenics.images} sizes="(min-width: 1024px) 25vw, 50vw" interval={2600} />
            <TileLabel title={calisthenics.title} text={calisthenics.text} />
          </div>

          {/* Teaching */}
          <div className={`${tile} flex flex-col justify-between bg-marigold p-4 text-ink md:p-6`}>
            <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 14l16-8 16 8-16 8zM10 17v9c0 3 5 6 10 6s10-3 10-6v-9M36 14v10" />
            </svg>
            <div>
              <h3 className="font-display text-lg font-bold sm:text-2xl">{teaching.title}</h3>
              <p className="mt-1 text-[0.8rem] leading-snug text-ink/80 sm:text-[0.92rem]">{teaching.text}</p>
            </div>
          </div>

          {/* Stage */}
          <div className={`${tile}`}>
            <Slides images={stage.images} sizes="(min-width: 1024px) 25vw, 50vw" interval={3000} />
            <TileLabel title={stage.title} text="Host, comedy club, Mr. Fresher." />
          </div>

          {/* Travel video */}
          <div className={`${tile} col-span-2`}>
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={travel.video}
              poster={travel.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              aria-label="A short travel clip"
            />
            <TileLabel title={travel.title} text="Hills, cities and long drives." />
          </div>

          <div className={`${tile} hidden lg:row-span-2 lg:block`}>
            <Image src={travel.images[1].src} alt={travel.images[1].alt} fill sizes="25vw" className="object-cover" />
          </div>
        </div>

        {/* Stage detail line */}
        <p className="mt-6 max-w-[60ch] text-charcoal/75">{stage.text}</p>
      </div>

      {/* Art gallery */}
      <div className="art mt-16 md:mt-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="hand text-xl text-graphite">pencil, charcoal, and a lot of walls</p>
              <h3 className="font-display mt-1 text-[clamp(1.9rem,3.6vw,3rem)] font-bold">Where it started: art</h3>
            </div>
            <div className="flex gap-2">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => scrollArt(d)}
                  aria-label={d < 0 ? "Previous artworks" : "Next artworks"}
                  className="grid h-11 w-11 place-items-center rounded-full bg-charcoal text-paper transition hover:bg-marigold hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div
          ref={strip}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onClickCapture={(e) => drag.current.moved && e.preventDefault()}
          className="no-scrollbar mt-8 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-4 active:cursor-grabbing md:gap-5 md:px-10 [@media(min-width:1400px)]:px-[calc((100vw-1400px)/2+2.5rem)]"
        >
          {art.map((a, i) => (
            <figure
              key={a.src}
              className={`relative h-[300px] w-[230px] shrink-0 snap-start overflow-hidden rounded-md bg-paper-deep shadow-[0_20px_40px_-26px_rgba(28,28,28,.6)] md:h-[400px] md:w-[300px] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
            >
              <Image src={a.src} alt={a.alt} fill draggable={false} sizes="(min-width: 768px) 300px, 230px" className="pointer-events-none object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
