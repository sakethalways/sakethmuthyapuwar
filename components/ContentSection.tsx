import Image from "next/image";
import { content, site, beyond } from "@/content/content";

const embedUrl = (u: string) => u.replace(/\/?(\?.*)?$/, "/") + "embed";

export default function ContentSection() {
  const cards = [
    {
      name: "Instagram",
      handle: "@siddu_here",
      href: site.socials.instagram,
      text: "What I'm doing, shared as it happens.",
      image: "/images/portraits/casual-looking-up.webp",
      alt: "Saketh looking up, arms crossed",
    },
    {
      name: "YouTube",
      handle: "@sidduhere",
      href: site.socials.youtube,
      text: "Vlogs, starting with my 75 Hard journey.",
      image: `/images/youtube/${beyond.hard75.videos[0].id}.jpg`,
      alt: "Thumbnail of the 75 Hard vlog",
    },
    {
      name: "LinkedIn",
      handle: "Saketh Muthyapuwar",
      href: site.socials.linkedin,
      text: "Work updates and the projects I ship.",
      image: "/images/portraits/formal-seated.webp",
      alt: "Saketh in a pink shirt, seated",
    },
  ].filter((c) => c.href);

  return (
    <section id="content" data-theme="ink" className="relative bg-ink py-16 text-offwhite md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold">{content.heading}</h2>
          <p className="max-w-[44ch] text-lg text-offwhite/70 lg:justify-self-end">{content.copy}</p>
        </div>

        <ul className={`mt-10 grid gap-4 ${cards.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {cards.map((c) => (
            <li key={c.name}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[5/4]">
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 92vw" className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-sm text-offwhite/70">{c.handle}</p>
                    <h3 className="font-display mt-1 text-3xl font-bold">{c.name}</h3>
                    <p className="mt-2 max-w-[32ch] text-offwhite/75">{c.text}</p>
                    <p className="mt-4 inline-block rounded-full bg-offwhite px-4 py-2 text-sm font-semibold text-ink transition group-hover:bg-marigold">
                      Follow on {c.name}
                    </p>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        {content.instagramPosts.length > 0 && (
          <ul className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-2">
            {content.instagramPosts.map((u) => (
              <li key={u} className="w-[328px] shrink-0 overflow-hidden rounded-2xl bg-white">
                <iframe src={embedUrl(u)} title="Instagram post" loading="lazy" className="h-[560px] w-full" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
