import {
  TrendingUp,
  Handshake,
  Lightbulb,
  Flag,
} from "lucide-react";

import "./design9.css";

const items = [
  { icon: TrendingUp, color: "#ce37a2" },
  { icon: Handshake, color: "#9144c2" },
  { icon: Lightbulb, color: "#13bdce" },
  { icon: Flag, color: "#10a4d2" },
];

export default function Design9() {
  return (
    <section className="cd9-section">

      <div className="cd9-heading">
        <span>business</span>
        <h2>infographics</h2>
        <div className="cd9-line" />
      </div>

      <div className="cd9-grid">

        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              key={index}
              className={`cd9-card ${
                index % 2 === 1
                  ? "cd9-card-reverse"
                  : ""
              }`}
              style={{ color: item.color }}
            >

              <div className="cd9-number">
                {index + 1}
              </div>

              <div className="cd9-content">

                <h3>INFO-DATA</h3>

                <p>
                  <strong>Lorem</strong> ipsum dolor sit amet,
                  consectetur adipiscing elit,
                  sed diam nonummy nibh euismod
                  tincidunt.
                </p>

              </div>

              <div className="cd9-icon">
                <Icon size={55} strokeWidth={1.4} />
              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}