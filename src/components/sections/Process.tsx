import { processData } from "@/lib/data";

export default function Process() {
  return (
    <section id="process">
      <div className="w">
        <div className="eyebrow">Process</div>
        <h2>A clear path from idea to impact.</h2>

        <div className="stairs" id="stp">
          {processData.map((step, i) => (
            <div
              key={step.index}
              className="card"
              style={{ ["--h" as string]: i }}
            >
              <span className="num">{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
