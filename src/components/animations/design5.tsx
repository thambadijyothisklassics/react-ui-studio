import { useState } from "react";
import "./design5.css";

const services = [
  {
    title: "Web Design",
    image: "web-design.png",
  },
  {
    title: "Framer Development",
    image: "framer.png",
  },
  {
    title: "Branding",
    image: "branding.png",
  },
];

export default function AnimationDesign5() {
  const [active, setActive] = useState(2);

  const base =
    `${import.meta.env.BASE_URL}images/services/`;

  return (
    <section className="sv5-section">
      <div className="sv5-container">

        <header className="sv5-heading">
          <h1>How I can help you</h1>
          <span>SERVICES</span>
        </header>

        <div className="sv5-grid">
          <div className="sv5-menu">
            {services.map((service, index) => (
              <button
                type="button"
                key={service.title}
                className={`sv5-item ${
                  active === index ? "sv5-active" : ""
                }`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <small>00{index + 1}</small>
                <span>{service.title}</span>
              </button>
            ))}
          </div>

          <div className="sv5-image">
            <img
              key={active}
              src={`${base}${services[active].image}`}
              alt={services[active].title}
            />
          </div>
        </div>

      </div>
    </section>
  );
}