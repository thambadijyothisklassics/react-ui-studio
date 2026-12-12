import { useState } from "react";
import {
  ChefHat,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Heart,
  Pizza,
  Sandwich,
} from "lucide-react";

import "./foodhub.css";

export default function FoodHub() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="fh-section">

      <div className="fh-decoration fh-decoration-one" />
      <div className="fh-decoration fh-decoration-two" />

      <Sandwich className="fh-doodle fh-burger" />
      <Pizza className="fh-doodle fh-pizza" />
      <Heart className="fh-doodle fh-heart" />

      <div className="fh-layout">

        <div className="fh-brand">

          <div className="fh-logo">

            <ChefHat
              size={85}
              strokeWidth={1.6}
            />

            <h2>
              Food <span>Hub</span>
            </h2>

            <div className="fh-logo-line" />

            <p>
              Good Food, <span>Good Mood!</span>
            </p>

          </div>

          <img
            className="fh-food-image"
            src={`${import.meta.env.BASE_URL}images/registration/foodhub.png`}
            alt="Burger, pizza and crispy french fries"
          />

        </div>

        <div className="fh-form-wrapper">

          <div className="fh-orange-back" />

          <form
            className="fh-form"
            onSubmit={(event) => {
              event.preventDefault();

              setMessage(
                `Welcome, ${name}! Registration demo completed.`
              );
            }}
          >

            <div className="fh-heading">

              <h2>Create Your Account</h2>

              <p>
                Join Food Hub and enjoy
                <br />
                delicious meals delivered to you!
              </p>

            </div>

            <div className="fh-input">

              <span className="fh-input-icon">
                <UserRound size={21} />
              </span>

              <input
                type="text"
                placeholder="Full Name"
                aria-label="Full Name"
                autoComplete="name"
                value={name}
                required
                onChange={(event) =>
                  setName(event.target.value)
                }
              />

            </div>

            <div className="fh-input">

              <span className="fh-input-icon">
                <Mail size={21} />
              </span>

              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={email}
                required
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />

            </div>

            <div className="fh-input">

              <span className="fh-input-icon">
                <LockKeyhole size={21} />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                autoComplete="new-password"
                minLength={8}
                value={password}
                required
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

              <button
                className="fh-eye"
                type="button"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword
                  ? <EyeOff size={20} />
                  : <Eye size={20} />}
              </button>

            </div>

            <button
              className="fh-submit"
              type="submit"
            >
              SIGN UP
              <ArrowRight size={18} />
            </button>

            {message && (
              <p className="fh-message" role="status">
                {message}
              </p>
            )}

            <div className="fh-bottom">

              <span />

              <ChefHat size={28} />

              <span />

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}