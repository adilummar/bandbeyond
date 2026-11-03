import Image from "next/image";
import { studioData, mascots } from "@/lib/data";

export default function About() {
  return (
    <section id="studio" className="light">
      <div className="w">
        <div className="eyebrow">{studioData.eyebrow}</div>
        <h2 className="xl">
          {studioData.heading} <span className="u">{studioData.headingHighlight}</span>
        </h2>
        <p className="lead2">{studioData.lead}</p>

        <div className="bento">
          <article className="b mission">
            <svg className="stair" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M0 24v-8h8V8h8V0h8v24z" />
            </svg>
            <small>{studioData.mission.index}</small>
            <h3>{studioData.mission.title}</h3>
            <p>{studioData.mission.desc}</p>
          </article>

          <article className="b vision">
            <svg className="stair" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M0 24v-8h8V8h8V0h8v24z" />
            </svg>
            <small>{studioData.vision.index}</small>
            <h3>{studioData.vision.title}</h3>
            <p>{studioData.vision.desc}</p>
          </article>

          <div className="b vals">
            <small>{studioData.valuesLabel}</small>
            <div className="tags" id="obs">
              {studioData.values.map((val) => (
                <span key={val}>{val}</span>
              ))}
            </div>
          </div>

          <div className="mascol">
            <Image
              src={mascots.studio.src}
              alt={mascots.studio.alt}
              width={mascots.studio.width}
              height={mascots.studio.height}
              className="mas"
              style={{ height: "auto" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
