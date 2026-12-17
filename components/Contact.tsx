"use client";
import { useState } from "react";
import { contact, site } from "@/content/content";
import Logo from "./Logo";

type Status = { kind: "idle" | "sent" };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(f: FormData): Errors {
  const e: Errors = {};
  const name = String(f.get("name") || "").trim();
  const email = String(f.get("email") || "").trim();
  const message = String(f.get("message") || "").trim();
  if (name.length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email, like you@example.com.";
  if (message.length < 10) e.message = "Tell me a little more: at least 10 characters.";
  return e;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  // Validates, then opens a WhatsApp chat with the message already typed in.
  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const get = (k: string) => String(data.get(k) || "").trim();
    const text = `Hi Saketh, I'm ${get("name")} (${get("email")}).\nTopic: ${get("topic")}\n\n${get("message")}`;
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // new tab blocked: open WhatsApp in this tab instead
    form.reset();
    setStatus({ kind: "sent" });
  };

  const field =
    "mt-2 w-full rounded-xl bg-white/5 px-4 py-3.5 text-offwhite ring-1 ring-white/12 placeholder:text-offwhite/35 transition focus:bg-white/8 focus:outline-none focus:ring-2 focus:ring-marigold";

  const socials = [
    { label: "Email", href: `mailto:${site.email}`, value: site.email },
    { label: "Instagram", href: site.socials.instagram, value: "@siddu_here" },
    { label: "YouTube", href: site.socials.youtube, value: "@sidduhere" },
    { label: "LinkedIn", href: site.socials.linkedin, value: "LinkedIn" },
    { label: "GitHub", href: site.socials.github, value: "GitHub" },
  ].filter((s) => s.href);

  return (
    <section id="contact" data-theme="ink" className="relative bg-ink pb-8 pt-4 text-offwhite md:pt-8">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="border-t border-white/10 pt-14 md:pt-20">
          <h2 className="font-display max-w-[12ch] text-[clamp(2.6rem,6.4vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
            {contact.heading}
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="min-w-0">
            <p className="max-w-[30ch] text-xl text-offwhite/75">{contact.copy}</p>
            <ul className="mt-10 space-y-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 py-4 transition-colors hover:border-marigold"
                  >
                    <span className="text-offwhite/55">{s.label}</span>
                    <span className="font-display min-w-0 break-all text-base font-semibold group-hover:text-marigold sm:text-lg md:text-xl">{s.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="hand mt-8 text-2xl text-marigold">based in Hyderabad, open to work anywhere</p>
          </div>

          <form noValidate onSubmit={onSubmit} className="min-w-0 rounded-3xl bg-ink-soft p-6 ring-1 ring-white/8 md:p-10" aria-describedby="form-status">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium">Your name</span>
                <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
                {errors.name && <span id="err-name" className="mt-1.5 block text-sm text-[#ff8f7a]">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
                {errors.email && <span id="err-email" className="mt-1.5 block text-sm text-[#ff8f7a]">{errors.email}</span>}
              </label>
            </div>
            <label className="mt-6 block">
              <span className="text-sm font-medium">What are you working on?</span>
              <select name="topic" className={`${field} appearance-none`} defaultValue="A product idea">
                <option>A product idea</option>
                <option>A business website</option>
                <option>An event or talk</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="mt-6 block">
              <span className="text-sm font-medium">Message</span>
              <textarea name="message" rows={5} className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined} />
              {errors.message && <span id="err-message" className="mt-1.5 block text-sm text-[#ff8f7a]">{errors.message}</span>}
            </label>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <button
                type="submit"
                className="rounded-full bg-marigold px-7 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                Send message
              </button>
              <p id="form-status" role="status" aria-live="polite" className="text-sm">
                {status.kind === "sent" && (
                  <span className="text-marigold">WhatsApp opened with your message. Tap send there to reach me.</span>
                )}
              </p>
            </div>
          </form>
        </div>

        <footer className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-sm text-offwhite/50 md:flex-row md:items-center">
          <div className="flex items-center gap-3 text-offwhite">
            <Logo className="h-8 w-8" />
            <span>{site.name}</span>
          </div>
          <p>Sketched in Hyderabad, built with Next.js, GSAP and Three.js.</p>
          <a href="#top" className="hover:text-marigold">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
