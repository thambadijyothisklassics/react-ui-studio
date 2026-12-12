import {
  ChartNoAxesCombined,
  Settings,
  Lightbulb,
  Monitor,
  FileText,
  Network,
} from "lucide-react";

import "./design11.css";

const cards = [
  { icon: ChartNoAxesCombined, title: "HEADING" },
  { icon: Settings, title: "HEADING" },
  { icon: Lightbulb, title: "HEADING" },
  { icon: Monitor, title: "HEADING" },
  { icon: FileText, title: "HEADING" },
  { icon: Network, title: "HEADING" },
];

export default function Design11() {
  return (
    <section className="inf11-section">

      <div className="inf11-heading">
        <h2>INFOGRAPHIC</h2>
        <span>TEMPLATE</span>
      </div>

      <div className="inf11-grid">

        {cards.map(({ icon: Icon, title }, index) => (
          <article className="inf11-card" key={index}>

            <div className="inf11-accent" />

            <div className="inf11-content">
              <Icon
                size={48}
                strokeWidth={1.2}
                className="inf11-icon"
              />

              <h3>{title}</h3>

              <p>
                Lorem ipsum dolor sit amet,
                consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore
                et dolore magna aliqua. Quis ipsum
                suspendisse.
              </p>
            </div>

          </article>
        ))}

      </div>
    </section>
  );
}