"use client";
import dynamic from "next/dynamic";
import { guido } from "@/content/content";

const GlobeScene = dynamic(() => import("./GlobeScene"), { ssr: false });

/** Compact feature card for my own product idea, shown inside the Work section. */
export default function Guido() {
  return (
    <div id="guido" className="grid overflow-hidden rounded-3xl bg-ink-soft ring-1 ring-white/8 lg:grid-cols-[1.15fr_1fr]">
      <div className="p-7 md:p-10">
        <p className="hand text-xl text-marigold">my own product idea</p>
        <h3 className="font-display mt-1 text-4xl font-bold md:text-5xl">Guido</h3>
        <p className="font-display mt-2 text-xl font-semibold text-offwhite/90">{guido.tagline}</p>
        <p className="mt-3 max-w-[50ch] text-offwhite/65">{guido.pitch}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {guido.features.map((f) => (
            <li key={f.name} className="rounded-full bg-white/6 px-3 py-1.5 text-sm text-offwhite/80 ring-1 ring-white/10">
              {f.name}
            </li>
          ))}
        </ul>

        <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
          {guido.milestones.map((m) => (
            <div key={m.value} className="flex items-baseline gap-3 sm:block">
              <dt className="font-display shrink-0 text-xl font-bold text-marigold md:text-2xl">{m.value}</dt>
              <dd className="text-sm leading-snug text-offwhite/60 sm:mt-1">{m.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-offwhite/50">Built with {guido.stack.join(", ")}</p>
      </div>
      <div className="relative h-[280px] md:h-[340px] lg:h-auto">
        <GlobeScene className="absolute inset-0" />
        <p className="hand pointer-events-none absolute bottom-3 right-5 text-lg text-offwhite/50">drag the globe</p>
      </div>
    </div>
  );
}
