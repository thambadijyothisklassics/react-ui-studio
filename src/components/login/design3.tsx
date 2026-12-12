import { useState } from "react";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";

import "./design3.css";

export default function Design3() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="lg3-section">

      <div className="lg3-shape lg3-shape-one" />
      <div className="lg3-shape lg3-shape-two" />
      <div className="lg3-shape lg3-shape-three" />

      <div className="lg3-container">

        {/* Cloud Background */}

        <div className="lg3-cloud-background">
          <span className="lg3-cloud lg3-cloud-1" />
          <span className="lg3-cloud lg3-cloud-2" />
          <span className="lg3-cloud lg3-cloud-3" />
          <span className="lg3-cloud lg3-cloud-4" />
          <span className="lg3-cloud lg3-cloud-5" />
          <span className="lg3-cloud lg3-cloud-6" />
          <span className="lg3-cloud lg3-cloud-7" />
          <span className="lg3-cloud lg3-cloud-8" />
          <span className="lg3-cloud lg3-cloud-9" />
        </div>

        {/* Login Form */}

        <div className="lg3-left">

          <form
            className="lg3-form"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("Demo sign-in successful!");
            }}
          >

            <div className="lg3-heading">
              <h2>Hello!</h2>
              <p>Sign in to your account</p>
            </div>

            {/* Email */}

            <div className="lg3-input-group">

              <Mail
                className="lg3-input-icon"
                size={23}
              />

              <input
                type="email"
                placeholder="E-mail"
                aria-label="Email address"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />

            </div>

            {/* Password */}

            <div className="lg3-input-group">

              <LockKeyhole
                className="lg3-input-icon"
                size={23}
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
              />

              <button
                type="button"
                className="lg3-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

            </div>

            {/* Remember Me */}

            <div className="lg3-options">

              <label className="lg3-remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="lg3-forgot"
                onClick={() =>
                  setMessage(
                    "Password recovery is a demo feature."
                  )
                }
              >
                Forgot password?
              </button>

            </div>

            {/* Sign In Button */}

            <button
              type="submit"
              className="lg3-submit"
            >
              SIGN IN
            </button>

            {message && (
              <p className="lg3-message" role="status">
                {message}
              </p>
            )}

            {/* Registration Link */}

            <p className="lg3-register">
              Don't have an account?{" "}

              <a href="#/registration">
                Create
              </a>
            </p>

          </form>

        </div>

        {/* Right Side Content */}

        <div className="lg3-right">

          <div className="lg3-welcome">

            <h2>Welcome Back!</h2>

            <p>
              Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Sed pharetra magna nisl,
              at posuere sem dapibus sed.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}