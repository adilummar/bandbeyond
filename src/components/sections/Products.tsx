import Link from "next/link";
import { productsData } from "@/lib/data";

export default function Products() {
  return (
    <section id="products" className="sage">
      <div className="w">
        <div className="eyebrow">Software Products</div>
        <h2>Products we’ve built to run real businesses.</h2>

        <div className="stag" id="prd">
          {productsData.map((product, i) => (
            <div key={product.index} className="card">
              <div className={`vis v${i % 2}`}>
                <span className="chip">{product.category}</span>
                <svg viewBox="0 0 40 60" aria-hidden="true">
                  <use href="#b" />
                </svg>
              </div>
              <h3>
                {product.href ? (
                  <Link href={product.href}>{product.name}</Link>
                ) : (
                  product.name
                )}
              </h3>
              <p className="mut" style={{ marginTop: "12px" }}>
                {product.desc}
              </p>
              <div className="tags">
                {product.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
