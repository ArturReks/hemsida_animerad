import { useState, type FormEvent } from "react";

// Web3Forms public access key (designed to be used from the browser), carried over from the original site.
const WEB3FORMS_ACCESS_KEY = "83e3fefe-26c9-442b-8b16-9dabbe0a75ec";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    let ok = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as { success?: boolean };
      ok = res.ok && body.success === true;
    } catch {
      ok = false;
    }
    setStatus(ok ? "sent" : "error");
  }

  return (
    <div className="contact-form" data-rv="up">
      {status === "sent" ? (
        <div className="form-note" role="status">
          <p className="t">Message sent.</p>
          <p className="d">I'll get back to you as soon as I can.</p>
        </div>
      ) : null}
      {status === "error" ? (
        <div className="form-note" role="alert">
          <p className="t">Something went wrong.</p>
          <p className="d">Please try again or email me directly.</p>
        </div>
      ) : null}
      {status !== "sent" ? (
        <form onSubmit={onSubmit}>
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input type="hidden" name="subject" value="Portfolio contact" />
          <input
            type="checkbox"
            name="botcheck"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="form-group">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" type="text" name="name" placeholder="Anna Andersson" required maxLength={200} />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="anna@example.com"
              required
              maxLength={320}
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your project or why you'd like to connect..."
              required
              maxLength={5000}
            />
          </div>
          <button type="submit" className="btn btn-send" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message →"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
