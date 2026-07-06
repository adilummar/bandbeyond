"use client";

import { useState } from "react";
import { company } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New project enquiry — ${form.name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full border-b border-white/15 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-faint focus:border-cyan";

  return (
    <section id="contact" className="section-py relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb h-[40vw] w-[40vw] left-1/2 top-1/3 -translate-x-1/2" style={{ background: "#7b5cff", opacity: 0.3 }} />
      </div>

      <div className="container-x">
        <SectionLabel index="06">Contact</SectionLabel>

        <h2
          data-reveal
          className="mt-10 max-w-5xl text-balance font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
        >
          Let&rsquo;s build something{" "}
          <span className="serif-em gradient-text">beyond</span>.
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1fr]">
          {/* Details */}
          <div data-reveal className="flex flex-col justify-between gap-10">
            <div className="space-y-8">
              <div>
                <span className="eyebrow">Email</span>
                <a
                  href={`mailto:${company.email}`}
                  data-cursor
                  className="mt-2 block font-display text-xl transition-colors hover:text-cyan md:text-2xl"
                >
                  {company.email}
                </a>
              </div>
              <div>
                <span className="eyebrow">Phone</span>
                <div className="mt-2 space-y-1">
                  {company.phones.map((p, idx) => (
                    <a
                      key={p}
                      href={`tel:${company.phonesRaw[idx]}`}
                      data-cursor
                      className="block font-display text-xl transition-colors hover:text-cyan md:text-2xl"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <span className="eyebrow">Studio</span>
                <p className="mt-2 font-display text-xl md:text-2xl">
                  {company.location}
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form data-reveal onSubmit={submit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow">Name</label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="company" className="eyebrow">Company</label>
              <input
                id="company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className={field}
                placeholder="Company (optional)"
              />
            </div>
            <div>
              <label htmlFor="message" className="eyebrow">Project</label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="Tell us what you're building…"
              />
            </div>
            <MagneticButton type="submit" className="btn btn-primary !px-7">
              Send enquiry <span aria-hidden>→</span>
            </MagneticButton>
            <p className="text-sm text-faint">Replies within 24 hours.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
