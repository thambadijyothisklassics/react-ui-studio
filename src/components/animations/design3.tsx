import { useEffect, useState } from "react";
import { Send, Check, LoaderCircle } from "lucide-react";
import "./design3.css";

export default function Design3() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent"
  >("idle");

  useEffect(() => {
    if (status !== "sending") return;

    const timer = window.setTimeout(() => {
      setStatus("sent");
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <section className="sent3-section">

      <button
        className={`sent3-button ${status}`}
        disabled={status === "sending"}
        aria-label={
          status === "sent" ? "Reset button" : "Send demo"
        }
        onClick={() =>
          setStatus(status === "sent" ? "idle" : "sending")
        }
      >

        <span className="sent3-circle">
          {status === "idle" && <Send size={36} />}
          {status === "sending" && <LoaderCircle size={36} />}
          {status === "sent" && (
            <Check size={48} strokeWidth={5} />
          )}
        </span>

        <span className="sent3-text" aria-live="polite">
          {status === "idle"
            ? "Send"
            : status === "sending"
            ? "Sending..."
            : "Sent!"}
        </span>

      </button>

    </section>
  );
}