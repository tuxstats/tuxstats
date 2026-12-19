"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  organization: string;
  audienceType: string;
  collaborationType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  organization: "",
  audienceType: "University / Academic",
  collaborationType: "Joint Research",
  message: "",
};

export function CollaborateForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.organization.trim()) {
      nextErrors.organization = "Please specify your organisation, university, or independent status.";
    }
    if (!form.message.trim() || form.message.trim().length < 20) {
      nextErrors.message = "Please describe your proposed collaboration (at least 20 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    // Simulate async submission cleanly
    await new Promise((resolve) => setTimeout(resolve, 750));
    setStatus("success");
    setErrors({});
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#1F7A3D]/35 bg-[#FFF8EA] p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1F7A3D]" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-xl font-semibold text-[#121A15]">
              Collaboration Inquiry Recorded
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
              Thank you, <span className="text-[#121A15]">{form.name}</span>. Your
              proposal for <span className="text-[#1F7A3D]">{form.collaborationType}</span>{" "}
              has been validated. Note: As this is an open-source research portal
              preview, no external email backend is wired yet—formal contact
              endpoints will be published with our first survey release.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_FORM);
                setStatus("idle");
              }}
              className="mt-5 rounded-sm border border-[#CBD1C7] bg-[#FBFBF8] px-4 py-2 font-mono text-xs text-[#121A15] hover:border-[#1F7A3D]"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-[#E4E7E0] bg-white p-6 shadow-sm sm:p-8"
    >
      {status === "error" && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-sm border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Please review the highlighted fields below before submitting.</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="collab-name"
            className="block font-mono text-xs text-[#4B5751] uppercase"
          >
            Full Name *
          </label>
          <input
            id="collab-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="collab-email"
            className="block font-mono text-xs text-[#4B5751] uppercase"
          >
            Email Address *
          </label>
          <input
            id="collab-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
            placeholder="you@institution.edu"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="collab-org"
            className="block font-mono text-xs text-[#4B5751] uppercase"
          >
            Organisation / University / Community *
          </label>
          <input
            id="collab-org"
            type="text"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            aria-invalid={Boolean(errors.organization)}
            className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
            placeholder="e.g., University LUG or Independent"
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs text-red-400">{errors.organization}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="collab-audience"
            className="block font-mono text-xs text-[#4B5751] uppercase"
          >
            Partner Category
          </label>
          <select
            id="collab-audience"
            value={form.audienceType}
            onChange={(e) => setForm({ ...form, audienceType: e.target.value })}
            className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
          >
            <option>University / Academic</option>
            <option>Research Institution</option>
            <option>Open-Source Foundation</option>
            <option>Linux Community / LUG</option>
            <option>Technology Company</option>
            <option>Independent Researcher</option>
            <option>Event Organizer</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="collab-type"
          className="block font-mono text-xs text-[#4B5751] uppercase"
        >
          Collaboration Track
        </label>
        <select
          id="collab-type"
          value={form.collaborationType}
          onChange={(e) => setForm({ ...form, collaborationType: e.target.value })}
          className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
        >
          <option>Joint Research</option>
          <option>Survey Distribution</option>
          <option>Data Analysis</option>
          <option>Academic Publications</option>
          <option>Community Events</option>
          <option>Educational Programmes</option>
          <option>Sponsorship / Infrastructure Support</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="collab-message"
          className="block font-mono text-xs text-[#4B5751] uppercase"
        >
          Proposal Details *
        </label>
        <textarea
          id="collab-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-3.5 py-2.5 text-sm text-[#121A15] focus:border-[#1F7A3D] focus:outline-none"
          placeholder="Tell us about your research goals, community reach, or event idea..."
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-sm bg-[#1F7A3D] px-6 py-3 text-sm font-semibold text-[#FBFBF8] transition-colors hover:bg-[#17562D] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Validating...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit Collaboration Proposal
          </>
        )}
      </button>
    </form>
  );
}
