import Image from "next/image";
import Link from "next/link";
import { workItems, type WorkItem } from "@/lib/work";

export function WorkCards({ items }: { items: WorkItem[] }) {
  return (
    <div className="works">
      {items.map((item) => (
        <Link key={item.slug} href={`/work/${item.slug}`}>
          <span className="shot">
            <Image
              src={item.main.src}
              alt={item.main.alt}
              width={item.main.width}
              height={item.main.height}
              sizes="(max-width: 860px) 100vw, 380px"
            />
          </span>
          <small>
            {item.category} · {item.place}
          </small>
          <h3>{item.client} ↗</h3>
          <p>{item.summary}</p>
        </Link>
      ))}
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="work">
      <div className="w">
        <div className="eyebrow">Selected Work</div>
        <h2>Real websites for real businesses.</h2>
        <WorkCards items={workItems} />
      </div>
    </section>
  );
}
