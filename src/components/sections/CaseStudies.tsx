import Link from "next/link";
import { caseStudiesData } from "@/lib/data";

export default function CaseStudies() {
  return (
    <section id="work">
      <div className="w">
        <div className="eyebrow">Selected Work</div>
        <h2>Case studies with real outcomes.</h2>

        <div className="mason" id="cs">
          {caseStudiesData.map((item, idx) => (
            <Link
              key={idx}
              href={item.href ?? "/#contact"}
              className="card"
              style={{
                background: item.bg,
                color: item.textColor,
                minHeight: `${item.minHeight}px`,
              }}
            >
              <small
                style={{
                  background: item.badgeBg,
                  color: item.badgeColor,
                }}
              >
                {item.category} ↗
              </small>
              <h3>{item.title}</h3>
              <small>{item.result}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
