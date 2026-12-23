"use client";

// The website enquiry form (→ /api/lead → Google Sheet + Inloop CRM). Used by the CTA section and the coming-soon popup.
import { useState } from "react";
import { motion } from "framer-motion";
import { EMAIL, PHONES } from "@/data/team";

const EASE = [0.16, 1, 0.3, 1];

// [what the visitor reads, the name the CRM knows it by] — keep the second one the same as SERVICES / BUDGETS in the CRM
const NEEDS = [
  ["Branding & identity", "Brand Strategy & Identity"],
  ["Social media marketing", "Social Media Management"],
  ["Content creation & UGC", "Content Creation"],
  ["Creative studio", "AI-Powered Creative"],
  ["Website design & development", "Website Design & Development"],
  ["Performance marketing (Meta & Google ads)", "Performance & Paid Media"],
  ["SEO, AEO & GEO", "SEO & Search"],
  ["Influencer & creator marketing", "Influencer Marketing"],
  ["Strategic PR & communications", "Strategic PR & Comms"],
  ["E-commerce growth", "E-commerce Growth"],
  ["Not sure yet, recommend something", "Not sure / open to recommendation"],
];
const BUDGETS = [
  ["Under ₹50K", "Under ₹50K / month"],
  ["₹50K–₹2L", "₹50K to ₹2L / month"],
  ["₹2L–₹5L", "₹2L to ₹5L / month"],
  ["₹5L+", "₹5L+ / month"],
  ["Not sure yet", "Not sure yet"],
];

function Select({ name, placeholder, options, required = true, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select name={name} required={required} defaultValue="" aria-label={placeholder} className="gs-field">
        <option value="" disabled={required}>{placeholder}{required ? " *" : ""}</option>
        {options.map(([label, value]) => (
          <option key={value} value={value}>{label}</option>
        ))}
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
        body: JSON.stringify({ ...d, newsletter: false }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        // Sheet not connected yet: hand the enquiry to the visitor's email app instead
        const body = [
          `Name: ${d.firstName} ${d.lastName}`,
          `Phone: ${d.phone}`,
          `Email: ${d.email}`,
          `Brand: ${d.company}`,
          `Location: ${d.location}`,
          `Service interest: ${d.service}`,
          `Estimated budget: ${d.budget || "Not specified"}`,
          "",
          d.message || "Project details: Not specified",
        ].join("\n");
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`New enquiry: ${d.company}`)}&body=${encodeURIComponent(body)}`;
        setState({ status: "done" });
        return;
      }
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong");
      // Meta and Google: count a lead only once the enquiry is saved (d.website is the bot trap).
      // Only the service goes to Google, never the person's name, phone or email.
      if (!d.website) {
        window.fbq?.("track", "Lead");
        (window.dataLayer ||= []).push({ event: "generate_lead", service: d.service || "" });
      }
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
      <input name="firstName" required autoComplete="given-name" placeholder="First name *" aria-label="First name" className="gs-field" />
      <input name="lastName" required autoComplete="family-name" placeholder="Last name *" aria-label="Last name" className="gs-field" />
      <input name="phone" type="tel" required autoComplete="tel" placeholder="Phone number *" aria-label="Phone number" className="gs-field" />
      <input name="email" type="email" required autoComplete="email" placeholder="Work email *" aria-label="Work email" className="gs-field" />
      <input name="company" required autoComplete="organization" placeholder="Brand name *" aria-label="Brand name" className="gs-field" />
      <input name="location" required autoComplete="address-level2" placeholder="City *" aria-label="City" className="gs-field" />
      <Select name="service" placeholder="What do you need help with?" options={NEEDS} />
      <Select name="budget" placeholder="Monthly marketing budget" options={BUDGETS} required={false} />
      <textarea name="message" rows={2} placeholder="Tell us about your brand, goals and timeline" aria-label="Tell us about your brand, goals and timeline" className="gs-field sm:col-span-2 resize-none min-h-[69px]" />

      {/* Honeypot — hidden from people, bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

      <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="h-12 px-8 bg-[var(--brand)] text-black text-[15px] font-medium rounded-[8px] hover:bg-white hover:text-black transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
        >
          {state.status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <span aria-live="polite" className="text-[13px] text-white/75">
          {state.status === "done" && <>Thank you. We reply within 24 hours.</>}
          {state.status === "error" && (
            <>
              Couldn&apos;t send right now. Please email us at{" "}
              <a href={`mailto:${EMAIL}`} className="underline hover:text-[var(--brand)]">{EMAIL}</a>
            </>
          )}
        </span>
      </div>

      <p className="sm:col-span-2 -mt-4 text-[15px] font-light leading-[1.6] text-white/75">
        Prefer to talk? Call <a href={`tel:${PHONES[0].tel}`} className="text-white underline underline-offset-4 hover:text-[var(--brand)]">{PHONES[0].label}</a> or email{" "}
        <a href={`mailto:${EMAIL}`} className="text-white underline underline-offset-4 hover:text-[var(--brand)]">{EMAIL}</a>.
      </p>
    </motion.form>
  );
}
