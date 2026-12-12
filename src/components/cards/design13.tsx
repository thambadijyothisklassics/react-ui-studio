import { useState } from "react";
import "./design13.css";

const products = [
  {
    title: "PVC film for food wrap",
    description:
      "Ensure safety by using plastics that are safe for human consumption. Prevent water evaporation for vegetables.",
    image: "food-wrap.png",
  },
  {
    title: "PVC film for Industrial used",
    description:
      "High-quality industrial films designed for durability and performance.",
    image: "industrial-film.png",
  },
  {
    title: "Capacitor film (electric)",
    description:
      "Reliable film materials designed for modern electrical applications.",
    image: "capacitor-film.png",
  },
];

export default function Design13() {
  const [active, setActive] = useState(0);

  const base =
    `${import.meta.env.BASE_URL}images/products/`;

  return (
    <section className="pc13-section">
      <div className="pc13-container">
        <div className="pc13-header">
          <div>
            <span>Our Product</span>

            <h2>
              GOOD PRODUCT
              <br />
              FOR <strong>THE BLUE PLANET</strong>
            </h2>
          </div>

          <button
            onClick={() =>
              setActive((active + 1) % products.length)
            }
          >
            READ MORE <span>↗</span>
          </button>
        </div>

        <div className="pc13-grid">
          {products.map((product, index) => (
            <article
              key={product.title}
              className={`pc13-card ${
                active === index ? "pc13-active" : ""
              }`}
              onMouseEnter={() => setActive(index)}
            >
              <div className="pc13-copy">
                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <button onClick={() => setActive(index)}>
                  Read More <span>↗</span>
                </button>
              </div>

              <img
                src={`${base}${product.image}`}
                alt={product.title}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}