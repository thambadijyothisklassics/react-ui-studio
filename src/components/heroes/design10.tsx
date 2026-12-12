import {
  Armchair,
  Users,
  Leaf,
  Sofa,
  ArrowUpRight,
} from "lucide-react";

import "./design10.css";

const features = [
  {
    icon: Armchair,
    title: "Authentic Craftsmanship",
    text: "Celebrating the beauty of skilled artisan work.",
  },
  {
    icon: Users,
    title: "Personalized Service",
    text: "Committed to making furniture shopping seamless.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    text: "Advocating green living through eco-friendly furniture.",
  },
  {
    icon: Sofa,
    title: "Innovative Design",
    text: "Creating pieces that fuse style and functionality.",
  },
];

export default function Design10() {
  return (
    <section className="fn10-section">
      <div className="fn10-container">
        <header className="fn10-navbar">
          <strong>FURNIZEN</strong>

          <nav>
            {[
              "Collection",
              "Service",
              "Project",
              "Pricing",
              "About",
            ].map((item) => (
              <button key={item}>{item}</button>
            ))}
          </nav>

          <button className="fn10-primary">Sign up</button>
        </header>

        <div className="fn10-hero">
          <div className="fn10-content">
            <h1>
              Your Comfort
              <br />
              Zone Begins
              <br />
              with Furnizen
            </h1>

            <p>
              Experience the Perfect Blend of Quality,
              Comfort, and Design in Every Piece.
              Revamp Your Space and Cater to Your
              Unique Taste and Lifestyle.
            </p>

            <div className="fn10-actions">
              <button className="fn10-primary">
                Shop Now <ArrowUpRight size={17} />
              </button>

              <button className="fn10-secondary">
                Explore Collection ▸
              </button>
            </div>
          </div>

          <div className="fn10-image">
            <img
              src={`${import.meta.env.BASE_URL}images/heroes/furnizen.png`}
              alt="Premium wooden lounge chair"
            />
          </div>
        </div>

        <div className="fn10-features">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article key={feature.title}>
                <Icon size={28} strokeWidth={1.3} />
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}

          <button
            className="fn10-arrow"
            aria-label="Explore furniture collection"
          >
            <ArrowUpRight size={65} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}