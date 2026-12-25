import Image from "next/image";
import { faqsData, mascots, type FAQItem } from "@/lib/data";

export default function FAQ({ items = faqsData }: { items?: FAQItem[] }) {
  return (
    <section className="sage">
      <div className="w two">
        <div>
          <div className="eyebrow">FAQ</div>
          <h2>Questions, answered.</h2>
          <p style={{ marginTop: "16px" }} className="mut">
            Still curious? We reply to every enquiry within 24 hours.
          </p>
          <Image
            src={mascots.faq.src}
            alt={mascots.faq.alt}
            width={mascots.faq.width}
            height={mascots.faq.height}
            className="mas side"
            style={{ height: "auto" }}
          />
        </div>

        <div id="faq">
          {items.map((faq, i) => (
            <details key={i}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
