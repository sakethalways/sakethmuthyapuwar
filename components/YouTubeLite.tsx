"use client";
import { useState } from "react";
import Image from "next/image";

/** Shows a local thumbnail; the YouTube player loads only after a click. */
export default function YouTubeLite({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden rounded-xl bg-ink ${className}`}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
          <Image src={`/images/youtube/${id}.jpg`} alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 sm:h-16 sm:w-16 place-items-center rounded-full bg-marigold text-ink shadow-lg transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
          <span className="absolute bottom-2 left-3 right-3 text-left text-xs font-medium leading-tight text-offwhite sm:bottom-3 sm:left-4 sm:right-4 sm:text-sm">{title}</span>
        </button>
      )}
    </div>
  );
}
