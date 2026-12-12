import {
  House,
  AlarmClock,
  MessagesSquare,
  Mail,
  PlusCircle,
} from "lucide-react";

import "./design8.css";

const steps = [
  { number: "01", title: "STEP ONE", icon: House },
  { number: "02", title: "STEP TWO", icon: AlarmClock },
  { number: "04", title: "STEP FOUR", icon: Mail },
  { number: "03", title: "STEP THREE", icon: MessagesSquare },
];

export default function Design8() {
  return (
    <section className="cd8-section">

      <div className="cd8-grid">

        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className={`cd8-item ${
                index >= 2 ? "cd8-reverse" : ""
              } ${
                index % 2 === 1 ? "cd8-flip" : ""
              }`}
            >

              <div className="cd8-top">

                <div className="cd8-number">
                  <strong>{step.number}</strong>
                  <span>LOREM IPSUM</span>
                </div>

                <div className="cd8-icon">
                  <Icon size={65} strokeWidth={2} />
                </div>

              </div>

              <div className="cd8-description">

                <h3>
                  <PlusCircle size={22} />
                  {step.title}
                </h3>

                <p>
                  Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit.
                  Donec odio. Quisque volutpat
                  mattis eros. Nullam malesuada
                  erat ut turpis. Suspendisse urna
                  nibh, viverra non, semper suscipit,
                  posuere a, pede.
                </p>

              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}