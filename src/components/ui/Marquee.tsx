import { countries } from "@/lib/data";

export default function Marquee() {
  // Repeating the array to ensure smooth continuous marquee at all viewport widths
  const sequence = [...countries, ...countries, ...countries, ...countries];

  return (
    <div className="marquee" aria-hidden="true">
      <div id="mq">
        {/* Render sequence twice for seamless -50% translateX loop */}
        {sequence.map((country, idx) => (
          <span key={`a-${idx}`}>
            <span>{country}</span>
            <i>✦</i>
          </span>
        ))}
        {sequence.map((country, idx) => (
          <span key={`b-${idx}`}>
            <span>{country}</span>
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
