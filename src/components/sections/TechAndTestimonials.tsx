import { technologiesData, testimonialData } from "@/lib/data";

export default function TechAndTestimonials() {
  return (
    <section className="light">
      <div className="w two">
        {/* Technologies */}
        <div>
          <div className="eyebrow">Technologies</div>
          <h2>Built on a modern stack.</h2>
          <div className="tags" id="tech">
            {technologiesData.map((tech) => (
              <span key={tech} style={{ fontSize: "15px", padding: "8px 16px" }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="eyebrow">Testimonials</div>
          <p className="quote">{testimonialData.quote}</p>
          <p style={{ marginTop: "20px", fontWeight: 600 }}>
            {testimonialData.author}{" "}
            <span className="mut" style={{ fontWeight: 400 }}>
              · {testimonialData.role}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
