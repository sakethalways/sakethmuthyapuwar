"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Flip } from "gsap/Flip";
import { projects, builds, workshop, drawingBoard, lab, type Project } from "@/content/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import Guido from "./Guido";

if (typeof window !== "undefined") gsap.registerPlugin(Flip);

const filters = ["All", "Live", "In development"] as const;
type Filter = (typeof filters)[number];

function useTilt() {
  return {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, duration: 0.5, ease: "power2.out" });
    },
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) =>
      gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "power3.out" }),
  };
}

function Shot({ src, alt, name }: { src?: string; alt: string; name: string }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="relative aspect-[16/10] bg-ink">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover object-top" />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(135deg,#171b24_0_14px,#1b202a_14px_28px)]">
            <span className="hand text-3xl text-offwhite/60">{name}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const tilt = useTilt();
  const Wrapper = p.url ? "a" : "div";
  return (
    <li data-flip-id={p.name} className="project-card">
      <Wrapper
        {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}
        {...tilt}
        className="tilt group block rounded-2xl bg-ink-soft p-3 ring-1 ring-white/8 transition-colors hover:ring-marigold/50"
      >
        <Shot src={p.image} alt={`Homepage of ${p.name}`} name={p.name} />
        <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-5">
          <div>
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-snug text-offwhite/65">{p.line}</p>
            {p.role && <p className="mt-1.5 text-sm text-marigold/90">{p.role}</p>}
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === "Live" ? "bg-marigold text-ink" : "bg-white/8 text-offwhite/80 ring-1 ring-white/15"}`}
          >
            {p.status}
          </span>
        </div>
        {p.url && (
          <p className="px-2 pb-2 text-sm font-medium text-offwhite/80 underline decoration-marigold decoration-2 underline-offset-4 group-hover:text-marigold">
            Visit {new URL(p.url).hostname.replace("www.", "")}
          </p>
        )}
      </Wrapper>
    </li>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const root = useRef<HTMLElement>(null);
  const tilt = useTilt();

  const shown = projects.filter((p) => filter === "All" || p.status === filter);

  const choose = (f: Filter) => {
    if (f === filter) return;
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.children);
    setFilter(f);
  };

  useEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }),
    });
    flipState.current = null;
  }, [filter]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".lab-tile", {
        y: 30,
        opacity: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: ".lab", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={root} data-theme="ink" className="relative bg-ink py-16 text-offwhite md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="hand text-xl text-marigold">for clients, found through people I know</p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4.6vw,4rem)] font-bold">Selected work</h2>
          </div>
          <div role="group" aria-label="Filter projects" className="flex gap-1 self-start rounded-full bg-white/5 p-1 ring-1 ring-white/10 md:self-auto">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => choose(f)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === f ? "bg-offwhite text-ink" : "text-offwhite/75 hover:text-offwhite"}`}
              >
                {f}
                <span className="ml-1.5 text-xs opacity-60">
                  {f === "All" ? projects.length : projects.filter((p) => p.status === f).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <ul ref={grid} className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </ul>

        <div className="mt-16">
          <Guido />
        </div>

        {/* Personal builds */}
        <div className="mt-16 md:mt-20">
          <p className="hand text-xl text-marigold">things I built while learning</p>
          <h3 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-bold">Personal builds</h3>
          <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
            {builds.map((b) => (
              <li key={b.name} className="w-[84vw] shrink-0 snap-start sm:w-[60vw] md:w-auto">
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...tilt}
                  className="tilt group flex h-full flex-col rounded-2xl bg-ink-soft p-3 ring-1 ring-white/8 transition-colors hover:ring-marigold/50"
                >
                  <Shot src={b.image || undefined} alt={`Screenshot of ${b.name}`} name={b.name} />
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <h4 className="font-display text-xl font-semibold">{b.name}</h4>
                    <p className="mt-1.5 text-[0.95rem] leading-snug text-offwhite/65">{b.line}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {b.stack.map((s) => (
                        <li key={s} className="rounded-full bg-white/6 px-2.5 py-1 text-xs text-offwhite/75">{s}</li>
                      ))}
                    </ul>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Lab + unreleased + drawing board */}
        <div className="lab mt-16 grid gap-4 lg:grid-cols-3">
          <div className="lab-tile rounded-2xl bg-ink-soft p-7 ring-1 ring-white/8">
            <h3 className="font-display text-xl font-bold">AI and systems lab</h3>
            <p className="mt-1 text-sm text-offwhite/55">What I build and experiment with beyond client work.</p>
            <ul className="mt-6 space-y-4">
              {lab.map((l, i) => (
                <li key={l.name} className="flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-marigold/12 ring-1 ring-marigold/25">
                    <LabIcon i={i} />
                  </span>
                  <span>
                    <span className="block font-semibold leading-tight">{l.name}</span>
                    <span className="block text-sm text-offwhite/55">{l.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lab-tile rounded-2xl bg-ink-soft p-7 ring-1 ring-white/8">
            <h3 className="font-display text-xl font-bold">Built, not deployed yet</h3>
            <p className="mt-1 text-sm text-offwhite/55">Small tools, mostly for video editors.</p>
            <ul className="mt-6 space-y-4">
              {workshop.map((w) => (
                <li key={w} className="flex gap-3 text-offwhite/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="lab-tile rounded-2xl bg-paper p-7 text-charcoal">
            <p className="hand text-2xl leading-tight text-[#b07b00]">on the drawing board</p>
            <h3 className="font-display mt-1 text-xl font-bold">A home for college clubs</h3>
            <p className="mt-3 text-charcoal/80">{drawingBoard}</p>
            <p className="hand mt-5 text-2xl">want to build it with me?</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LabIcon({ i }: { i: number }) {
  const paths = [
    // MCP: plug
    "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
    // agents: node graph
    "M5 6a2 2 0 1 0 0 .01M19 6a2 2 0 1 0 0 .01M12 18a2 2 0 1 0 0 .01M6.5 7.5l4.5 9M17.5 7.5l-4.5 9M7 6h10",
    // coding agents: brackets
    "M8 6l-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16",
    // n8n: flow
    "M3 12h4M17 12h4M7 9h4v6H7zM13 9h4v6h-4zM11 12h2",
    // offline server: rack + slash
    "M4 5h16v5H4zM4 14h16v5H4zM7 7.5h.01M7 16.5h.01M3 3l18 18",
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-marigold" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[i % paths.length]} />
    </svg>
  );
}
