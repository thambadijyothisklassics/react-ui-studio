import { useState } from "react";
import { Coffee, ArrowLeft, ArrowRight } from "lucide-react";
import "./design5.css";

export default function Design5() {
  const [register, setRegister] = useState(false);
  const [message, setMessage] = useState("");

  function selectMode(value: boolean) {
    setRegister(value);
    setMessage("");

    document
      .getElementById("cc5-auth")
      ?.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth",
        block: "nearest",
      });
  }

  const brand = (
    <div className="cc5-brand">
      <Coffee size={75} strokeWidth={1.3} />
      <h2>Sandeep's</h2>
      <span>COFFEECAFE</span>
    </div>
  );

  return (
    <section className="cc5-section">

      <div className="cc5-phone cc5-splash">
        <div className="cc5-circle top" />
        <div className="cc5-circle bottom" />
        {brand}
      </div>

      <div className="cc5-phone cc5-welcome">

        {brand}

        <div className="cc5-welcome-content">
          <h3>Welcome</h3>

          <p>
            Discover your favourite coffee and enjoy
            a fresh start to every day.
          </p>

          <div className="cc5-actions">
            <button onClick={() => selectMode(false)}>
              Sign in
            </button>

            <button onClick={() => selectMode(true)}>
              Sign Up
            </button>
          </div>
        </div>

      </div>

      <div className="cc5-phone cc5-auth" id="cc5-auth">

        <div className="cc5-auth-header">

          <div className="cc5-topbar">
            <button
              aria-label="Back to welcome"
              onClick={() => {
                document.querySelector(".cc5-welcome")
                  ?.scrollIntoView({ block: "nearest" });
              }}
            >
              <ArrowLeft size={19} />
            </button>

            <button onClick={() => selectMode(!register)}>
              {register ? "Sign In" : "Register"}
            </button>
          </div>

          <h3>{register ? "Create Account" : "Sign In"}</h3>

          <p>
            Welcome to Sandeep's Coffee Cafe.
            Your favourite coffee is waiting.
          </p>

        </div>

        <form
          className="cc5-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(
              register
                ? "Registration demo completed."
                : "Sign in demo completed."
            );
          }}
        >

          {register && (
            <input placeholder="Full Name" required />
          )}

          <input placeholder="Username" required />

          {register && (
            <input type="email" placeholder="Email" required />
          )}

          <input
            type="password"
            placeholder="Password"
            required
          />

          {!register && (
            <button
              type="button"
              className="cc5-forgot"
              onClick={() => setMessage("Password reset demo")}
            >
              Forgot Password?
            </button>
          )}

          <button className="cc5-submit">
            {register ? "Sign Up" : "Sign in"}
          </button>

          <div className="cc5-social">

            <button
              type="button"
              onClick={() => setMessage("Google login demo")}
            >
              <strong className="cc5-google">G</strong>
              Continue with Google
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => setMessage("Facebook login demo")}
            >
              <strong className="cc5-facebook">f</strong>
              Continue with Facebook
              <ArrowRight size={16} />
            </button>

          </div>

          <small role="status">{message}</small>

        </form>

      </div>

    </section>
  );
}