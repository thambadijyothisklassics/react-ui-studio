import { useState } from "react";
import { Cross, CalendarDays } from "lucide-react";
import "./design6.css";

export default function Design6() {
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="hr6-section">

      <div className="hr6-panel">

        <header className="hr6-navbar">

          <div className="hr6-logo">
            <Cross size={34} fill="#62aeb3" />
            <strong>
              CAREPLUS
              <br />
              MEDICAL
            </strong>
          </div>

          <nav>
            {[
              "Home",
              "Services",
              "Departments",
              "Doctors",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setMessage(`${item} — UI demo`)}
              >
                {item}
              </button>
            ))}
          </nav>

          <button
            className="hr6-button"
            onClick={() =>
              document
                .getElementById("hr6-department")
                ?.focus()
            }
          >
            Book Appointment
          </button>

        </header>

        <div className="hr6-hero">

          <div className="hr6-content">

            <h2>
              Your Health,
              <br />
              Our Priority
            </h2>

            <p>
              Compassionate Care for You and
              <br />
              Your Family
            </p>

          </div>

          <div className="hr6-visual">

            <img
              src={`${import.meta.env.BASE_URL}images/heroes/medical.png`}
              alt="Doctor consulting a patient"
            />

          </div>

        </div>

        <form
          className="hr6-booking"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage(
              `Demo appointment: ${department}, ${doctor}, ${date}`
            );
          }}
        >

          <div className="hr6-field">
            <label htmlFor="hr6-department">
              Department
            </label>

            <select
              id="hr6-department"
              value={department}
              required
              onChange={(event) =>
                setDepartment(event.target.value)
              }
            >
              <option value="">Department</option>
              <option>General Medicine</option>
              <option>Cardiology</option>
              <option>Dermatology</option>
              <option>Orthopedics</option>
            </select>
          </div>

          <div className="hr6-field">
            <label htmlFor="hr6-doctor">Doctor</label>

            <select
              id="hr6-doctor"
              value={doctor}
              required
              onChange={(event) =>
                setDoctor(event.target.value)
              }
            >
              <option value="">Doctor</option>
              <option>Dr. James</option>
              <option>Dr. Sarah</option>
              <option>Dr. Robert</option>
            </select>
          </div>

          <div className="hr6-field">
            <label htmlFor="hr6-date">
              Date
            </label>

            <div className="hr6-date">
              <CalendarDays size={18} />

              <input
                id="hr6-date"
                type="date"
                value={date}
                required
                onChange={(event) =>
                  setDate(event.target.value)
                }
              />
            </div>
          </div>

          <button
            className="hr6-button hr6-book-button"
            type="submit"
          >
            Book Now
          </button>

        </form>

        {message && (
          <p className="hr6-message" role="status">
            {message}
          </p>
        )}

      </div>

    </section>
  );
}