"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { story, pullQuote } from "@/content/content";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/** Builds a loose, hand-drawn-looking path that weaves down through every chapter marker. */
function buildPath(container: HTMLElement, markers: HTMLElement[]) {
  const box = container.getBoundingClientRect();
  const pts = markers.map((m) => {
    const r = m.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  });
  if (!pts.length) return "";
  const amp = box.width < 768 ? 12 : 70;
  let d = `M ${pts[0].x} 0 C ${pts[0].x + amp * 0.4} ${pts[0].y * 0.4}, ${pts[0].x - amp * 0.4} ${pts[0].y * 0.7}, ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const mid = (a.y + b.y) / 2;
    const swing = i % 2 ? amp : -amp;
    d += ` C ${a.x + swing} ${a.y + (mid - a.y) * 0.6}, ${b.x - swing} ${mid + (b.y - mid) * 0.4}, ${b.x} ${b.y}`;
  }
  const last = pts[pts.length - 1];
  d += ` C ${last.x + amp * 0.7} ${last.y + 120}, ${last.x - amp * 0.6} ${box.height - 80}, ${last.x} ${box.height}`;
  return d;
}

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = root.current!.querySelector<HTMLElement>(".story-track")!;
    const markers = Array.from(container.querySelectorAll<HTMLElement>(".chapter-dot"));
    const reduced = prefersReducedMotion();

    const draw = () => {
      const d = buildPath(container, markers);
      path.current!.setAttribute("d", d);
      svg.current!.setAttribute("viewBox", `0 0 ${container.clientWidth} ${container.clientHeight}`);
      const len = path.current!.getTotalLength();
      path.current!.style.strokeDasharray = `${len}`;
      path.current!.style.strokeDashoffset = reduced ? "0" : `${len}`;
      return len;
    };

    let ctx = gsap.context(() => {});
    const setup = () => {
      ctx.revert();
      const len = draw();
      ctx = gsap.context(() => {
        if (reduced) return;
        gsap.to(path.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: container, start: "top 60%", end: "bottom 70%", scrub: 0.6 },
        });
        void len;

        gsap.utils.toArray<HTMLElement>(".chapter").forEach((ch) => {
          // graphite → colour as each chapter reaches the middle of the screen
          gsap.fromTo(
            ch.querySelectorAll(".chapter-img img"),
            { filter: "grayscale(1) contrast(1.35) brightness(1.12)" },
            {
              filter: "grayscale(0) contrast(1) brightness(1)",
              ease: "none",
              scrollTrigger: { trigger: ch, start: "top 75%", end: "center 50%", scrub: true },
            },
          );
          gsap.from(ch.querySelectorAll(".chapter-img"), {
            yPercent: (i) => (i ? 12 : 4),
            ease: "none",
            scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true },
          });
          gsap.from(ch.querySelector(".chapter-dot"), {
            scale: 0,
            duration: 0.5,
            ease: "back.out(3)",
            scrollTrigger: { trigger: ch, start: "top 60%" },
          });
        });

        // pull quote: words ink in one by one
        gsap.fromTo(
          ".quote-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".quote", start: "top 80%", end: "bottom 55%", scrub: true },
          },
        );
      }, root);
    };

    setup();
    let w = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === w) return;
      w = window.innerWidth;
      setup();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    // images/fonts can shift layout: redraw once everything has loaded
    const onLoad = () => {
      setup();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section id="story" ref={root} data-theme="paper" className="grain relative py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div>
          <p className="hand mb-3 text-2xl text-graphite">my story, in five chapters</p>
          <h2 className="font-display max-w-[13ch] text-[clamp(2.2rem,4.6vw,4rem)] font-bold">
            Marks were never my strength. Building was.
          </h2>
        </div>

        <div className="story-track relative mt-12 md:mt-16">
          <svg ref={svg} className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path ref={path} className="draw-path" style={{ strokeWidth: 2.2 }} />
          </svg>

          <ol className="relative space-y-16 md:space-y-20">
            {story.map((c, i) => {
              const flip = i % 2 === 1;
              return (
                <li
                  key={c.title}
                  className="chapter relative grid items-center gap-8 pl-12 md:grid-cols-[1fr_72px_1fr] md:gap-0 md:pl-0"
                >
                  <div className={`md:px-10 ${flip ? "md:order-3" : ""}`}>
                    <p className="font-display text-sm font-semibold text-graphite">Chapter {i + 1}</p>
                    <h3 className="font-display mt-2 text-[clamp(1.8rem,3vw,2.6rem)] font-bold">{c.title}</h3>
                    <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-charcoal/85">{c.body}</p>
                    <p className="hand mt-4 -rotate-2 text-2xl text-[#b07b00]">{c.note}</p>
                  </div>

                  <div className="absolute left-0 top-2 flex justify-center md:static md:order-2">
                    <span className="chapter-dot relative z-10 grid h-9 w-9 place-items-center rounded-full bg-marigold font-display text-sm font-bold text-ink ring-4 ring-paper">
                      {i + 1}
                    </span>
                  </div>

                  <div className={`${flip ? "md:order-1" : "md:order-3"}`}>
                    {(() => {
                      const [main, side, extra] = c.images;
                      const sideWide = side.w > side.h;
                      const shadow = "shadow-[0_24px_50px_-28px_rgba(28,28,28,.6)]";
                      return (
                        <div className={`relative mx-auto max-w-[560px] ${sideWide ? "pb-[14%]" : "pb-[24%]"}`}>
                          {extra && (
                            <div
                              className={`chapter-img absolute top-0 w-[25%] overflow-hidden rounded-md ring-[5px] ring-paper ${shadow} ${flip ? "left-0 -rotate-2" : "right-0 rotate-2"}`}
                            >
                              <Image src={extra.src} alt={extra.alt} width={extra.w} height={extra.h} sizes="(min-width: 768px) 140px, 25vw" className="h-auto w-full" />
                            </div>
                          )}
                          <div
                            className={`chapter-img relative w-[64%] overflow-hidden rounded-md ${shadow} ${flip ? "ml-auto rotate-[1.2deg]" : "-rotate-[1.2deg]"}`}
                          >
                            <Image src={main.src} alt={main.alt} width={main.w} height={main.h} sizes="(min-width: 768px) 400px, 70vw" className="h-auto w-full" />
                          </div>
                          <div
                            className={`chapter-img absolute bottom-0 overflow-hidden rounded-md ring-[5px] ring-paper ${shadow} ${sideWide ? "w-[58%]" : "w-[54%]"} ${flip ? "left-0 -rotate-3" : "right-0 rotate-3"}`}
                          >
                            <Image src={side.src} alt={side.alt} width={side.w} height={side.h} sizes="(min-width: 768px) 320px, 55vw" className="h-auto w-full" />
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <blockquote className="quote mt-20 text-center md:mt-28">
          <p className="font-display mx-auto max-w-[16ch] text-[clamp(2.2rem,5.4vw,5rem)] font-bold leading-[1] tracking-[-0.03em]">
            {pullQuote.split(" ").map((w, i) => (
              <span key={i} className="quote-word inline-block pr-[0.22em]">
                {w}
              </span>
            ))}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
