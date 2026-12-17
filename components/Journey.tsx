"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { experience, freelance, skills, education, certifications } from "@/content/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function Journey() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // the timeline line draws across, then each stop pops in
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".timeline", start: "top 80%" } });
      tl.from(".timeline-line", { scaleX: 0, scaleY: 0, duration: 1.2, ease: "power2.inOut" })
        .from(".job", { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 0.2)
        .from(".job-dot", { scale: 0, duration: 0.4, stagger: 0.1, ease: "back.out(3)" }, 0.3);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} data-theme="paper" className="grain relative py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="hand text-xl text-graphite">four teams in under a year</p>
            <h2 className="font-display mt-1 text-[clamp(2.2rem,4.6vw,4rem)] font-bold">Journey</h2>
          </div>
          <p className="max-w-[40ch] text-charcoal/70">Internships and roles where I shipped products, led teams and told the story behind them.</p>
        </div>

        <div className="timeline relative mt-10">
          {/* line: vertical on mobile, horizontal on desktop */}
          <span className="timeline-line absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-charcoal/70 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[11px] lg:h-[2px] lg:w-auto lg:origin-left" aria-hidden="true" />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {experience.map((e) => (
              <li key={e.company} className="job relative pl-10 lg:pl-0 lg:pt-10">
                <span className="job-dot absolute left-0 top-1 block h-6 w-6 rounded-full border-[3px] border-charcoal bg-marigold lg:top-0" aria-hidden="true" />
                <p className="text-sm font-semibold text-graphite">{e.when}</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-charcoal/10">
                    {e.logo ? (
                      <Image src={e.logo} alt="" fill sizes="44px" className="object-contain p-1" />
                    ) : (
                      <span className="font-display text-lg font-bold">{e.company[0]}</span>
                    )}
                  </span>
                  <h3 className="font-display text-xl font-bold leading-tight">{e.company}</h3>
                </div>
                <p className="mt-2.5 text-[0.95rem] text-charcoal/75">{e.role}</p>
              </li>
            ))}
            <li className="job relative pl-10 lg:pl-0 lg:pt-10">
              <span className="job-dot absolute left-0 top-1 block h-6 w-6 rounded-full border-[3px] border-dashed border-charcoal bg-paper lg:top-0" aria-hidden="true" />
              <p className="text-sm font-semibold text-graphite">Always</p>
              <p className="hand mt-2 text-[1.6rem] leading-[1.1]">{freelance}</p>
            </li>
          </ol>
        </div>

        {/* Skills + education */}
        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-bold">What I work with</h2>
            <dl className="mt-6 divide-y divide-charcoal/12 border-y border-charcoal/12">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-2 py-4 sm:grid-cols-[170px_1fr]">
                  <dt className="font-display font-semibold">{s.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <span key={i} className="rounded-full bg-paper-deep px-3 py-1 text-[0.9rem] text-charcoal/85">
                        {i}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-bold">Education</h2>
            <ol className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.what} className="grid grid-cols-[1fr_auto] gap-x-4">
                  <p className="font-display text-lg font-semibold">{e.what}</p>
                  <p className="font-display text-lg font-semibold text-[#b07b00]">{e.score}</p>
                  <p className="text-charcoal/70">{e.where}</p>
                  <p className="text-charcoal/60">{e.when}</p>
                </li>
              ))}
            </ol>
            <h3 className="font-display mt-10 text-lg font-bold">Certifications</h3>
            <ul className="mt-3 space-y-2 text-charcoal/80">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
