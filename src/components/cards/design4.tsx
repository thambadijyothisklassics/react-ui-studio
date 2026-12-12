import { Zap, Sparkles, Search, Plus } from "lucide-react";
import "./design4.css";

const features = [
  {
    title: "Smart Assistance",
    text: "Get instant guidance and smart support at every step.",
    color: "#207f80",
  },
  {
    title: "Go Live Faster",
    text: "Skip the usual delays and technical hurdles.",
    color: "#d40958",
  },
  {
    title: "Grow Without Limits",
    text: "Our cloud infrastructure auto-scales as your user base grows.",
    color: "#ffae19",
  },
  {
    title: "No-Code Power",
    text: "Empower your team to create without engineering bottlenecks.",
    color: "#0078ad",
  },
];

export default function Design4() {
  return (
    <section className="cd4-section">
      <div className="cd4-heading">
        <span className="cd4-pill">
          <Zap size={15} /> Your Way to SaaS Success
        </span>
        <h2>
          Build, Launch, and<br />
          Scale in Record Time
        </h2>
        <p>
          Turn your SaaS idea into a live, scalable product without
          <br /> delays, complexity, or technical roadblocks.
        </p>
      </div>

      <div className="cd4-grid">
        {features.map((feature, index) => (
          <article
            className="cd4-card"
            key={feature.title}
            style={{ backgroundColor: feature.color }}
          >
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>

            <div className="cd4-window">
              <div className="cd4-window-top">
                <i /><i /><i />
              </div>

              <div className="cd4-window-body">
                {index === 0 ? (
                  <>
                    <small>You</small>
                    <h5>What should I do next?</h5>
                    <div className="cd4-chat">
                      <Sparkles size={24} />
                      <p>
                        AI<br />
                        Get smart assistance and improve
                        your connected systems.
                      </p>
                    </div>
                    <div className="cd4-search">
                      <Sparkles size={18} />
                      Ask me anything
                    </div>
                  </>
                ) : index === 1 ? (
                  <>
                    <small>Average daily sales</small>
                    <div className="cd4-bars">
                      {[35, 60, 42, 80, 65, 100].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <div className="cd4-money">
                      <small>Total income</small>
                      <strong>$44,923.18</strong>
                    </div>
                  </>
                ) : index === 2 ? (
                  <>
                    <h5>Dashboard</h5>
                    <div className="cd4-money">
                      <small>Bank account</small>
                      <strong>$44,923.18</strong>
                    </div>
                    <svg viewBox="0 0 200 100">
                      <polyline
                        points="0,95 40,70 80,80 120,35 160,45 200,5"
                        fill="none"
                        stroke="#e5a128"
                        strokeWidth="3"
                      />
                    </svg>
                    <div className="cd4-search">
                      <Plus size={15} /> Add a note
                    </div>
                  </>
                ) : (
                  <>
                    <div className="cd4-search">
                      <Search size={14} /> Search bar
                    </div>
                    <div className="cd4-flow">
                      <span>John Robert</span>
                      <span>Food chef</span>
                      <span>Category</span>
                      <span>New project</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="cd4-stats">
        <h2>Numbers that power our story</h2>
        <p>
          Our platform has helped thousands launch faster,
          scale smarter, and earn more.
        </p>

        <div className="cd4-stats-grid">
          {[
            ["4x", "Faster Launch", "#5334ec"],
            ["10K+", "Products Built", "#ffa000"],
            ["$2M+", "Revenue", "#ef4065"],
            ["99%", "Uptime", "#10b5a7"],
          ].map(([value, label, color]) => (
            <div key={label}>
              <strong>
                <i style={{ background: color }} />
                {value}
              </strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}