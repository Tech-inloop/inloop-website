"use client";

// The website enquiry form (→ /api/lead → Google Sheet + Inloop CRM). Used by the CTA section and the coming-soon popup.
import { useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/services";
import { EMAIL } from "@/data/team";

const EASE = [0.16, 1, 0.3, 1];

const BUDGETS = ["Under ₹50K / month", "₹50K to ₹2L / month", "₹2L to ₹5L / month", "₹5L+ / month", "Not sure yet"];

function Select({ name, placeholder, options, required = true }) {
  return (
    <div className="relative">
      <select name={name} required={required} defaultValue="" aria-label={placeholder} className="gs-field">
        <option value="" disabled={required}>{placeholder}{required ? " *" : ""}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
        <option value="Not sure / open to recommendation">Not sure / open to recommendation</option>
      </select>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--brand)]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export default function LeadForm({ className = "" }) {
  const [state, setState] = useState({ status: "idle" }); // idle | sending | done | error

  // Leads go to the Inloop Google Sheet via /api/lead (see google-apps-script/SETUP.md)
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, newsletter: Boolean(d.newsletter) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        // Sheet not connected yet — hand the enquiry to the visitor's email app instead
        const body = [
          `Name: ${d.firstName} ${d.lastName}`,
          `Phone: ${d.phone}`,
          `Email: ${d.email}`,
          `Brand: ${d.company}`,
          `Location: ${d.location}`,
          `Service interest: ${d.service}`,
          `Estimated budget: ${d.budget || "Not specified"}`,
          `Newsletter: ${d.newsletter ? "Yes" : "No"}`,
          "",
          d.message || "Project details: Not specified",
        ].join("\n");
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`New enquiry — ${d.company}`)}&body=${encodeURIComponent(body)}`;
        setState({ status: "done" });
        return;
      }
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong");
      form.reset();
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className={`relative grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 ${className}`}
    >
      <input name="firstName" required placeholder="First Name *" aria-label="First Name" className="gs-field" />
      <input name="lastName" required placeholder="Last Name *" aria-label="Last Name" className="gs-field" />
      <input name="phone" type="tel" required placeholder="Contact Number *" aria-label="Contact Number" className="gs-field sm:col-span-2" />
      <input name="email" type="email" required placeholder="Email Address *" aria-label="Email Address" className="gs-field sm:col-span-2" />
      <input name="company" required placeholder="Brand Name *" aria-label="Brand Name" className="gs-field" />
      <input name="location" required placeholder="Location *" aria-label="Location" className="gs-field" />
      <Select name="service" placeholder="Service Interest" options={SERVICES.map((s) => s.tag)} />
      <Select name="budget" placeholder="Estimated Budget" options={BUDGETS} required={false} />
      <textarea name="message" rows={2} placeholder="Describe Your Project..." aria-label="Describe Your Project" className="gs-field sm:col-span-2 resize-none min-h-[69px]" />

      {/* Honeypot — hidden from people, bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

      <label className="sm:col-span-2 flex items-center gap-3 w-fit cursor-pointer text-[14px] font-bold text-white">
        <input type="checkbox" name="newsletter" className="w-[18px] h-[18px] accent-[var(--brand)] cursor-pointer" />
        Subscribe to Newsletter
      </label>

      <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="h-12 px-8 bg-[var(--brand)] text-white text-[12px] uppercase tracking-[0.6px] hover:bg-white hover:text-black transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
        >
          {state.status === "sending" ? "Sending…" : "Submit Message"}
        </button>
        <span aria-live="polite" className="text-[13px] text-white/75">
          {state.status === "done" && <>Thank you — we&apos;ll be in touch within a day.</>}
          {state.status === "error" && (
            <>
              Couldn&apos;t send right now. Please email us at{" "}
              <a href={`mailto:${EMAIL}`} className="underline hover:text-[var(--brand)]">{EMAIL}</a>
            </>
          )}
        </span>
      </div>
    </motion.form>
  );
}
