import Image from "next/image";
import { whyChooseData, mascots } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section className="lime">
      <div className="w">
        <div className="eyebrow">Why B &amp; Beyond</div>
        <h2>Premium isn’t a finish. It’s the standard.</h2>

        <Image
          src={mascots.why.src}
          alt={mascots.why.alt}
          width={mascots.why.width}
          height={mascots.why.height}
          className="mas abs"
          style={{ height: "auto" }}
        />

        <div className="list2" id="why">
          {whyChooseData.map((item) => (
            <div
              key={item.index}
              className="card"
              style={{
                borderColor: "rgba(14, 43, 25, 0.25)",
                background: "rgba(14, 43, 25, 0.06)",
              }}
            >
              <span className="num">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
