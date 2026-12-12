import { useState } from "react";
import {
  House,
  Heart,
  Search,
  MapPin,
  Building2,
  Tag,
  ShieldCheck,
  Users,
  Headphones,
  Award,
} from "lucide-react";

import "./design7.css";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    text: "Trusted & verified listings only",
  },
  {
    icon: Users,
    title: "Expert Agents",
    text: "Professional guidance every step of the way",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    text: "We're here to help you anytime",
  },
];

const stats = [
  {
    icon: House,
    value: "15,000+",
    text: "Properties Listed",
  },
  {
    icon: Users,
    value: "8,500+",
    text: "Happy Clients",
  },
  {
    icon: MapPin,
    value: "120+",
    text: "Cities Covered",
  },
  {
    icon: Award,
    value: "10+",
    text: "Years of Experience",
  },
];

export default function Design7() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [location, setLocation] = useState("");
  const [property, setProperty] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="hr7-section">

      <div className="hr7-hero">

        <div className="hr7-background" />

        <header className="hr7-navbar">

          <div className="hr7-logo">
            <House size={38} strokeWidth={1.5} />

            <div>
              <strong>HomeFind</strong>
              <small>REAL ESTATE</small>
            </div>
          </div>

          <nav>
            {[
              "Buy",
              "Rent",
              "Sell",
              "Agents",
              "About Us",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => {
                  if (["Buy", "Rent", "Sell"].includes(item)) {
                    setActiveTab(item);
                  } else {
                    setMessage(`${item} — UI demo`);
                  }
                }}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="hr7-auth">

            <button
              onClick={() => setMessage("Saved properties — UI demo")}
            >
              <Heart size={18} /> Saved
            </button>

            <button
              className="hr7-signin"
              onClick={() => setMessage("Sign In — UI demo")}
            >
              Sign In
            </button>

          </div>

        </header>

        <div className="hr7-content">

          <div className="hr7-eyebrow">
            Find Your Perfect Home
            <span />
          </div>

          <h2>
            Find a place
            <br />
            you'll <em>love</em> to live.
          </h2>

          <p>
            Discover verified properties for sale or rent
            in the best locations. Your dream home is
            just a search away.
          </p>

          <div className="hr7-search-panel">

            <div className="hr7-tabs">

              {["Buy", "Rent", "Sell"].map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "Sell"
                    ? <Tag size={17} />
                    : <House size={17} />}

                  {tab}
                </button>
              ))}

            </div>

            <form
              className="hr7-search-form"
              onSubmit={(event) => {
                event.preventDefault();

                setMessage(
                  `${activeTab}: ${property || "All properties"} in ${location || "All locations"} — ${price || "Any price"}`
                );
              }}
            >

              <div className="hr7-field">
                <label htmlFor="hr7-location">
                  Location
                </label>

                <div>
                  <MapPin size={16} />

                  <input
                    id="hr7-location"
                    placeholder="Enter location"
                    value={location}
                    onChange={(event) =>
                      setLocation(event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="hr7-field">
                <label htmlFor="hr7-property">
                  Property Type
                </label>

                <div>
                  <Building2 size={16} />

                  <select
                    id="hr7-property"
                    value={property}
                    onChange={(event) =>
                      setProperty(event.target.value)
                    }
                  >
                    <option value="">Select type</option>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Independent House</option>
                    <option>Plot</option>
                  </select>
                </div>
              </div>

              <div className="hr7-field">
                <label htmlFor="hr7-price">
                  Price Range
                </label>

                <div>
                  <Tag size={16} />

                  <select
                    id="hr7-price"
                    value={price}
                    onChange={(event) =>
                      setPrice(event.target.value)
                    }
                  >
                    <option value="">Any Price</option>
                    <option>Below ₹25 Lakhs</option>
                    <option>₹25–50 Lakhs</option>
                    <option>₹50 Lakhs–1 Crore</option>
                    <option>Above ₹1 Crore</option>
                  </select>
                </div>
              </div>

              <button
                className="hr7-search-button"
                type="submit"
              >
                <Search size={18} />
                Search
              </button>

            </form>

          </div>

          {message && (
            <p className="hr7-message" role="status">
              {message}
            </p>
          )}

          <div className="hr7-benefits">

            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title}>
                  <span className="hr7-benefit-icon">
                    <Icon size={22} />
                  </span>

                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.text}</small>
                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </div>

      <div className="hr7-stats">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="hr7-stat"
              key={item.text}
            >
              <Icon size={42} strokeWidth={1.4} />

              <div>
                <strong>{item.value}</strong>
                <span>{item.text}</span>
              </div>
            </div>
          );
        })}

      </div>

    </section>
  );
}