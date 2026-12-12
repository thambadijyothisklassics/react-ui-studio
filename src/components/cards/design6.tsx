import {
  Monitor,
  Rocket,
  ChartColumn,
  Search,
  Settings,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import "./design6.css";

const options = [
  { icon: Monitor, color: "#d56a70" },
  { icon: Rocket, color: "#df9666" },
  { icon: ChartColumn, color: "#5555bb" },
  { icon: Search, color: "#7746c4" },
  { icon: Settings, color: "#29b6ca" },
];

export default function Design6() {
  return (
    <section className="cd6-section">
      <div className="cd6-track">

        {options.map((item, index) => {
          const Icon = item.icon;
          const Arrow = index % 2 === 0
            ? ArrowUp
            : ArrowDown;

          return (
            <div
              key={index}
              className="cd6-item"
              style={{ color: item.color }}
            >
              <div className="cd6-outline" />

              <article className="cd6-card">
                <Icon
                  className="cd6-icon"
                  size={30}
                />

                <h3>
                  OPTION {String(index + 1).padStart(2, "0")}
                </h3>

                <p>
                  Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit.
                  Nullam venenatis gravida eros.
                  Quisque dictum quam.
                </p>
              </article>

              {index !== options.length - 1 && (
                <div className="cd6-arrow">
                  <Arrow size={26} />
                </div>
              )}
            </div>
          );
        })}

      </div>
    </section>
  );
}