import { ArrowUpRight } from "lucide-react";
import "./design11.css";

export default function Design11() {
  return (
    <section className="ai11-section">
      <div className="ai11-container">
        <header className="ai11-navbar">
          <strong>Logo</strong>

          <nav>
            {[
              "Product",
              "Solutions",
              "Resources",
              "Company",
              "Pricing",
            ].map((item) => (
              <button key={item}>{item}</button>
            ))}
          </nav>

          <div className="ai11-nav-actions">
            <button className="ai11-outline">
              Contact Me <ArrowUpRight size={15} />
            </button>

            <button className="ai11-primary">
              Start Building <ArrowUpRight size={15} />
            </button>
          </div>
        </header>

        <div className="ai11-hero">
          <div className="ai11-content">
            <span className="ai11-eyebrow">
              AI Infrastructure for Modern Teams
            </span>

            <p className="ai11-subheading">
              BUILD SMARTER PRODUCTS POWERED BY
            </p>

            <h1>
              ARTIFICIAL
              <br />
              INTELLIGENCE
            </h1>

            <p className="ai11-description">
              Transform complex workflows into intelligent
              experiences with enterprise-grade AI solutions
              designed for startups, product teams, and
              global businesses.
            </p>

            <div className="ai11-actions">
              <button className="ai11-outline">
                Book a Demo
              </button>

              <button className="ai11-primary">
                Start Building
                <ArrowUpRight size={19} />
              </button>
            </div>

            <div className="ai11-stats">
              <div>
                <strong>98.7%</strong>
                <span>Model Accuracy</span>
              </div>

              <div>
                <strong>120+</strong>
                <span>Global Clients</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>AI Automation</span>
              </div>
            </div>
          </div>

          <div className="ai11-visual">
            <div className="ai11-orbit" />

            <img
              src={`${import.meta.env.BASE_URL}images/heroes/ai-robot.png`}
              alt="Futuristic artificial intelligence robot"
            />
          </div>
        </div>
      </div>
    </section>
  );
}