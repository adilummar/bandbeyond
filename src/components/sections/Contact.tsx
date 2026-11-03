"use client";

import Image from "next/image";
import { company, mascots } from "@/lib/data";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = d.get("n")?.toString() || "";
    const email = d.get("e")?.toString() || "";
    const comp = d.get("c")?.toString() || "";
    const proj = d.get("p")?.toString() || "";

    const subject = encodeURIComponent("Project enquiry — " + name);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${comp}\n\n${proj}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div className="w two">
        <div>
          <div className="eyebrow">Contact</div>
          <h2>
            Let’s build something <span className="hl">beyond.</span>
          </h2>
          <p style={{ marginTop: "28px" }}>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            {company.phones.join(" · ")}
            <br />
            {company.location}
          </p>
          <Image
            src={mascots.contact.src}
            alt={mascots.contact.alt}
            width={mascots.contact.width}
            height={mascots.contact.height}
            className="mas side disc"
            style={{ height: "auto" }}
          />
        </div>

        <form id="f" onSubmit={handleSubmit}>
          <input name="n" placeholder="Name" required />
          <input name="e" type="email" placeholder="Email" required />
          <input name="c" placeholder="Company" />
          <textarea
            name="p"
            rows={4}
            placeholder="Tell us about your project"
          />
          <button
            className="btn p"
            type="submit"
            style={{ justifyContent: "center" }}
          >
            Send enquiry →
          </button>
          <small className="mut">Replies within 24 hours.</small>
        </form>
      </div>
    </section>
  );
}
