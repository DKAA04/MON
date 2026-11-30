"use client";

import { FormEvent, useState } from "react";
import { site } from "../content/site";

const reasons = [
  { value: "join", label: "Join a future session" },
  { value: "events", label: "Get event updates" },
  { value: "programs", label: "Suggest or ask about a program" },
  { value: "volunteer", label: "Volunteer" },
  { value: "partnership", label: "Explore a partnership" },
  { value: "professional-support", label: "Ask about a professional connection" },
  { value: "merch", label: "Join the merchandise first-drop list" },
  { value: "app", label: "Join the MON Bot / app interest list" },
  { value: "hello", label: "Something else" },
];

export function ContactForm({ initialReason }: { initialReason?: string }) {
  const safeInitialReason = reasons.some((item) => item.value === initialReason)
    ? initialReason as string
    : "join";
  const [reason, setReason] = useState(safeInitialReason);
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = reasons.find((item) => item.value === reason)?.label ?? reason;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nReason: ${topic}\n\n${data.get("message")}`;
    window.location.href = `mailto:n.haririan@mindovernumb.org?subject=${encodeURIComponent(`MON: ${topic}`)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="form-note"><span aria-hidden="true">*</span> Required. Sending opens your own email app with the message ready; nothing is sent until you press Send there.</p>
      <div className="field field-wide">
        <label htmlFor="reason">I’m reaching out to…</label>
        <select id="reason" name="reason" value={reason} onChange={(event) => setReason(event.target.value)}>
          {reasons.map((item) => (
            <option value={item.value} key={item.value}>{item.label}</option>
          ))}
        </select>
      </div>
      {reason === "volunteer" && (
        <p className="form-note">
          Want to join the team behind MON? Use the{" "}
          <a href={site.teamForm.href} target="_blank" rel="noopener noreferrer">{site.teamForm.label}<span className="sr-only"> (opens in a new tab)</span></a>{" "}
          instead. This form is for offering a skill or asking about volunteering.
        </p>
      )}
      <div className="field-grid">
        <div className="field">
          <label htmlFor="name">Name <span className="required" aria-hidden="true">*</span></label>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email <span className="required" aria-hidden="true">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </div>
      </div>
      <div className="field field-wide">
        <label htmlFor="message">What would you like us to know? <span className="required" aria-hidden="true">*</span></label>
        <textarea id="message" name="message" rows={6} placeholder="A few honest lines are perfect." required />
      </div>
      <label className="consent-row">
        <input type="checkbox" required aria-required="true" />
        <span>I’m happy for Mind Over Numb to reply about this message.</span>
      </label>
      <button className="button button-primary" type="submit">
        Open email to MON
      </button>
      {prepared && (
        <div className="form-status" role="status">
          <strong>Finish sending in your email app.</strong>
          <span>
            Press Send in your email app to deliver your message to n.haririan@mindovernumb.org.
            If it did not open, email us directly at that address.
          </span>
        </div>
      )}
    </form>
  );
}
