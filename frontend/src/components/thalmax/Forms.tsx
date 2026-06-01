"use client";

import { FormEvent, useState } from "react";
import { counties } from "./data";

type FormState = "idle" | "submitting" | "success" | "error";

async function submitForm(
  endpoint: string,
  event: FormEvent<HTMLFormElement>,
  setState: (state: FormState) => void,
) {
  event.preventDefault();
  const form = event.currentTarget;
  setState("submitting");

  const data = Object.fromEntries(new FormData(form).entries());
  const response = await fetch(endpoint, {
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });

  if (response.ok) {
    form.reset();
    setState("success");
    return;
  }

  setState("error");
}

function StatusMessage({
  state,
  success,
}: {
  state: FormState;
  success: string;
}) {
  if (state === "success") {
    return <p className="form-status success">{success}</p>;
  }
  if (state === "error") {
    return (
      <p className="form-status error">
        We could not send this yet. Please call Thalmax directly for immediate
        help.
      </p>
    );
  }
  return null;
}

export function ApplyForm() {
  const [state, setState] = useState<FormState>("idle");
  return (
    <form
      className="form-card"
      onSubmit={(event) => submitForm("/api/apply", event, setState)}
    >
      <div className="form-grid">
        <label>
          Full Name
          <input name="fullName" required />
        </label>
        <label>
          Email Address
          <input name="email" required type="email" />
        </label>
        <label>
          Phone Number
          <input name="phone" required type="tel" />
        </label>
        <label>
          Credential Type
          <select name="credentialType" required>
            <option value="">Select credential</option>
            <option>RN</option>
            <option>LPN</option>
            <option>CNA</option>
            <option>HHA</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Florida License / Certification Number
          <input name="licenseNumber" required />
        </label>
        <label>
          Availability
          <select name="availability" required>
            <option value="">Select availability</option>
            <option>Full-time per-diem</option>
            <option>Weekends only</option>
            <option>Evenings/nights</option>
            <option>Flexible</option>
          </select>
        </label>
      </div>
      <fieldset>
        <legend>Counties available to work in</legend>
        <div className="checkbox-grid">
          {counties.map((county) => (
            <label key={county}>
              <input name={`county_${county}`} type="checkbox" value={county} />
              {county}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Brief message
        <textarea
          name="message"
          placeholder="Tell us about your experience and availability"
        />
      </label>
      <label className="consent">
        <input name="consent" required type="checkbox" value="yes" />I understand
        I am applying as an independent contractor, not as an employee of
        Thalmax Nurse Registry.
      </label>
      <button className="btn btn-green form-submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Submitting..." : "Submit Application →"}
      </button>
      <StatusMessage
        state={state}
        success="Thank you! We've received your application and will be in touch within 1 business day."
      />
    </form>
  );
}

export function RequestStaffForm() {
  const [state, setState] = useState<FormState>("idle");
  return (
    <form
      className="form-card soft"
      onSubmit={(event) => submitForm("/api/request-staff", event, setState)}
    >
      <div className="form-grid">
        <label>
          Contact Name
          <input name="contactName" required />
        </label>
        <label>
          Facility / Organization Name
          <input name="organization" required />
        </label>
        <label>
          Facility Type
          <select name="facilityType" required>
            <option value="">Select facility type</option>
            <option>Skilled Nursing Facility</option>
            <option>Assisted Living Facility</option>
            <option>Hospice</option>
            <option>Hospital</option>
            <option>Home Health Agency</option>
            <option>Private Homecare</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          County
          <select name="county" required>
            <option value="">Select county</option>
            {counties.map((county) => (
              <option key={county}>{county}</option>
            ))}
          </select>
        </label>
        <label>
          Phone Number
          <input name="phone" required type="tel" />
        </label>
        <label>
          Email Address
          <input name="email" required type="email" />
        </label>
        <label>
          When do you need coverage?
          <input name="coverageDate" placeholder="ASAP or specific date" required />
        </label>
        <label>
          Shift Type
          <select name="shiftType" required>
            <option value="">Select shift</option>
            <option>Days</option>
            <option>Evenings</option>
            <option>Nights</option>
            <option>Weekends</option>
            <option>Flexible</option>
          </select>
        </label>
      </div>
      <fieldset>
        <legend>Credential needed</legend>
        <div className="checkbox-grid small">
          {["RN", "LPN", "CNA", "HHA"].map((credential) => (
            <label key={credential}>
              <input name={`credential_${credential}`} type="checkbox" value={credential} />
              {credential}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Additional details
        <textarea
          name="details"
          placeholder="Describe the case or coverage need"
        />
      </label>
      <button className="btn btn-primary form-submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Submitting..." : "Submit Request →"}
      </button>
      <StatusMessage
        state={state}
        success="Thank you. We will contact you within 4 business hours. For urgent needs call 347-262-4942."
      />
    </form>
  );
}

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  return (
    <form
      className="form-card"
      onSubmit={(event) => submitForm("/api/contact", event, setState)}
    >
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Email
        <input name="email" required type="email" />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" />
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button className="btn btn-green form-submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending..." : "Send Message →"}
      </button>
      <StatusMessage state={state} success="Thank you. We received your message." />
    </form>
  );
}

