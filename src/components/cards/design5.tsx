import { useState } from "react";
import {
  Sprout,
  Clock,
  ShieldAlert,
  Gift,
} from "lucide-react";

import "./design5.css";

const notifications = [
  {
    icon: Sprout,
    title: "Profile updated!",
    description: "Your changes have been saved successfully.",
    theme: "green",
    buttons: ["View Profile", "Go to Dashboard"],
  },
  {
    icon: Clock,
    title: "Sync in progress...",
    description: "We're fetching your latest data. This may take a few moments.",
    theme: "blue",
    buttons: ["View Progress"],
  },
  {
    icon: ShieldAlert,
    title: "Security alert",
    subtitle: "New sign-in detected",
    description: "We noticed a login from a new device. Was this you?",
    theme: "purple",
    buttons: ["Review Activity"],
  },
  {
    icon: Gift,
    title: "You earned a reward!",
    description: "Congrats! You've earned 250 points for completing a task.",
    theme: "orange",
    buttons: ["View Rewards", "Claim Now"],
  },
];

export default function Design5() {
  const [message, setMessage] = useState("");

  return (
    <section className="cd5-section">
      <div className="cd5-grid">
        {notifications.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className={`cd5-card cd5-${item.theme}`}
            >
              <div className="cd5-icon">
                <Icon size={30} strokeWidth={1.8} />
              </div>

              <h3>{item.title}</h3>

              {item.subtitle && (
                <h4>{item.subtitle}</h4>
              )}

              <p>{item.description}</p>

              <div className="cd5-actions">
                {item.buttons.map((button, index) => (
                  <button
                    key={button}
                    type="button"
                    className={
                      index === item.buttons.length - 1
                        ? "cd5-primary"
                        : "cd5-secondary"
                    }
                    onClick={() =>
                      setMessage(`${button} — UI demo`)
                    }
                  >
                    {button}
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {message && (
        <div className="cd5-message" role="status">
          {message}
          <button onClick={() => setMessage("")}>
            ×
          </button>
        </div>
      )}
    </section>
  );
}