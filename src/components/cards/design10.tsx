import {
  Settings,
  ChartNoAxesCombined,
  Users,
  MessagesSquare,
} from "lucide-react";

import "./design10.css";

const items = [
  { icon: Settings, title: "LOREM IPSUM" },
  { icon: ChartNoAxesCombined, title: "LOREM IPSUM" },
  { icon: Users, title: "LOREM IPSUM" },
  { icon: MessagesSquare, title: "LOREM IPSUM" },
];

export default function Design10() {
  return (
    <section className="inf10-section">
      <div className="inf10-layout">

        <div className="inf10-main">
          <div className="inf10-main-inner">
            <h2>INFOGRAPHIC</h2>
            <p>
              Lorem ipsum dolor sit amet
              consectetur adipiscing elit
              sed diam nonummy nibh
              euismod tincidunt.
            </p>
          </div>
        </div>

        <div className="inf10-items">
          {items.map(({ icon: Icon, title }, index) => (
            <article
              key={index}
              className={`inf10-item item-${index + 1}`}
            >
              <div className="inf10-circle">
                <div className="inf10-icon">
                  <Icon size={49} strokeWidth={1.4} />
                </div>
              </div>

              <div className="inf10-text">
                <h3>{title}</h3>
                <p>
                  Lorem ipsum dolor sit amet
                  consectetur adipiscing elit
                  sed diam nonummy
                  nibh euismod.
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}