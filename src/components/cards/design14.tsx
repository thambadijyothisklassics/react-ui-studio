import { useState } from "react";
import "./design14.css";

const base = `${import.meta.env.BASE_URL}images/products/`;

const products = [
  {
    title: "PVC film for food wrap",
    image: "food-wrap.png",
    description:
      "Ensure safety by using plastics that are safe for human consumption.",
    details:
      "Designed to preserve freshness and protect food during storage.",
  },
  {
    title: "PVC film for Industrial used",
    image: "",
    description:
      "High-quality industrial film for reliable performance.",
    details:
      "Suitable for a range of industrial packaging applications.",
  },
  {
    title: "Capacitor film (electric)",
    image: "capacitor.png",
    description:
      "Advanced film solutions designed for electrical applications.",
    details:
      "Designed for consistent performance in electrical components.",
  },
];

export default function CardDesign14() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="cd14-section">
      <div className="cd14-container">
        <header className="cd14-header">
          <div>
            <small>Our Product</small>

            <h1>
              GOOD PRODUCT
              <br />
              FOR <span>THE BLUE PLANET</span>
            </h1>
          </div>

          <button
            type="button"
            className="cd14-more"
            onClick={() =>
              setActive(active === null ? 0 : null)
            }
          >
            READ MORE <span>↗</span>
          </button>
        </header>

        <div className="cd14-grid">
          {products.map((product, index) => (
            <article
              key={product.title}
              className={`cd14-card cd14-card-${index}`}
            >
              <div className="cd14-copy">
                <h2>{product.title}</h2>

                <p>{product.description}</p>

                {active === index && (
                  <p className="cd14-details">
                    {product.details}
                  </p>
                )}

                <button
                  type="button"
                  className="cd14-link"
                  onClick={() =>
                    setActive(active === index ? null : index)
                  }
                >
                  {active === index ? "Read Less" : "Read More"}
                  <span>↗</span>
                </button>
              </div>

              {product.image && (
                <img
                  src={`${base}${product.image}`}
                  alt={product.title}
                  className="cd14-image"
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}