import { useState } from "react";
import {
  HeartPulse,
  ArrowRight,
  Stethoscope,
  ShieldCheck,
  Headphones,
  Cross,
  X,
} from "lucide-react";

import "./design8.css";

export default function Design8() {
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="fc8-section">
      <div className="fc8-container">

        <header className="fc8-navbar">
          <div className="fc8-logo">
            <Cross size={34} />
            <strong>Fynite<span>Care</span></strong>
          </div>

          <nav>
            <a href="#fc8-home">Home</a>
            <a href="#fc8-services">Services</a>
            <a href="#fc8-services">Technology</a>
            <a href="#fc8-services">FAQ's</a>
            <button onClick={() => setBooking(true)}>
              Contact us
            </button>
          </nav>

          <button
            className="fc8-outline"
            onClick={() => setBooking(true)}
          >
            Book a Schedule
            <ArrowRight size={19} />
          </button>
        </header>

        <div className="fc8-hero" id="fc8-home">

          <div className="fc8-content">
            <div className="fc8-tag">
              <HeartPulse size={18} />
              Smart Healthcare, Just for You
            </div>

            <h2>
              Your Health,
              <br />
              Our <span>Priority</span>
            </h2>

            <p>
              Advanced technology and compassionate
              care come together to deliver a healthier,
              happier you.
            </p>

            <div className="fc8-actions">
              <button
                className="fc8-primary"
                onClick={() => setBooking(true)}
              >
                Book a Schedule
                <ArrowRight size={20} />
              </button>

              <a
                className="fc8-outline"
                href="#fc8-services"
              >
                Explore Services
              </a>
            </div>

            <div className="fc8-trust">
              <div className="fc8-avatars">
                {["JD", "AM", "SK", "NR"].map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>

              <div>
                <strong>4K+</strong>
                <small>Trusted by Thousands</small>
              </div>
            </div>
          </div>

          <div className="fc8-visual">
            <img
              src={`${import.meta.env.BASE_URL}images/heroes/fynitecare.png`}
              alt="FyniteCare healthcare doctor"
            />
          </div>

        </div>

        <div className="fc8-services" id="fc8-services">

          <div className="fc8-service-title">
            <span>Why Choose Us</span>
            <h3>Care you can trust.</h3>
          </div>

          {[
            {
              icon: Stethoscope,
              title: "Expert Doctors",
              text: "Professional and compassionate care.",
            },
            {
              icon: ShieldCheck,
              title: "Advanced Technology",
              text: "Modern healthcare solutions.",
            },
            {
              icon: Headphones,
              title: "24/7 Support",
              text: "Always here to help you.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}

        </div>

        {booking && (
          <div className="fc8-modal">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMessage("Appointment demo submitted.");
              }}
            >
              <button
                type="button"
                className="fc8-close"
                aria-label="Close"
                onClick={() => {
                  setBooking(false);
                  setMessage("");
                }}
              >
                <X />
              </button>

              <h3>Book a Schedule</h3>
              <input placeholder="Full Name" required />
              <input
                type="email"
                placeholder="Email"
                required
              />
              <input type="date" aria-label="Date" required />

              <button className="fc8-primary">
                Book Appointment
              </button>

              <p role="status">{message}</p>
            </form>
          </div>
        )}

      </div>
    </section>
  );
}