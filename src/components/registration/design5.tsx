import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  CalendarDays,
  BellRing,
  UsersRound,
  CalendarCheck,
} from "lucide-react";

import "./design5.css";

const slides = [
  {
    title: "Stay updated.",
    subtitle: "Never miss an event.",
    icon: CalendarDays,
  },
  {
    title: "Stay connected.",
    subtitle: "Get instant updates.",
    icon: BellRing,
  },
  {
    title: "Meet new people.",
    subtitle: "Grow your community.",
    icon: UsersRound,
  },
  {
    title: "Plan your future.",
    subtitle: "Make every day count.",
    icon: CalendarCheck,
  },
];

export default function RegistrationDesign5() {
  const [active, setActive] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  const SlideIcon = slides[active].icon;

  return (
    <section className="rg5-section">
      <div className="rg5-card">
        <div className="rg5-left">
          <div className="rg5-logo">LOGO</div>

          <div className="rg5-slider" key={active}>
            <h2>
              {slides[active].title}
              <br />
              {slides[active].subtitle}
            </h2>

            <div className="rg5-slide-icon">
              <SlideIcon size={110} strokeWidth={1.2} />
            </div>
          </div>

          <div className="rg5-dots">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.title}
                className={active === index ? "active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Slide ${index + 1}`}
                aria-pressed={active === index}
              />
            ))}
          </div>
        </div>

        <div className="rg5-right">
          <h1>CREATE AN ACCOUNT</h1>

          <div className="rg5-social">
            <button
              type="button"
              aria-label="Facebook"
              onClick={() => setMessage("Facebook login is not connected in this demo.")}
            >
              f
            </button>

            <button
              type="button"
              aria-label="Google"
              onClick={() => setMessage("Google login is not connected in this demo.")}
            >
              G+
            </button>
          </div>

          <p className="rg5-description">
            or register with your email
          </p>

          <form
            className="rg5-form"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("Form validated successfully. This is a UI demo.");
            }}
          >
            <div className="rg5-field">
              <UserRound size={21} />
              <input
                type="text"
                placeholder="Name"
                aria-label="Name"
                autoComplete="name"
                required
              />
            </div>

            <div className="rg5-field">
              <Mail size={21} />
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                required
              />
            </div>

            <div className="rg5-field">
              <LockKeyhole size={21} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                autoComplete="new-password"
                minLength={6}
                required
              />

              <button
                type="button"
                className="rg5-password"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button type="submit" className="rg5-submit">
              JOIN
            </button>
          </form>

          <p className="rg5-signin">
            Already have an account?{" "}
            <a href="#/login">Sign in.</a>
          </p>

          {message && (
            <p className="rg5-message" role="status">
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}