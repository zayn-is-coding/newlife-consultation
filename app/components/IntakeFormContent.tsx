"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import Button from "./Button";

export default function IntakeFormContent({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    cityState: "",
    knowsScore: "",
    scoreRange: "",
    issues: [] as string[],
    otherIssue: "",
    primaryGoal: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const toggleIssue = useCallback((issue: string) => {
    setForm((prev) => ({
      ...prev,
      issues: prev.issues.includes(issue)
        ? prev.issues.filter((i) => i !== issue)
        : [...prev.issues, issue],
    }));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const loadingToast = toast.loading("Submitting your intake form...");
    setSubmitting(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      toast.dismiss(loadingToast);
      if (res.ok) {
        setSubmitted(true);
        toast.success("Intake form submitted successfully!");
      } else {
        const data = await res.json();
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      toast.dismiss(loadingToast);
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground mb-3">Thank You!</h3>
        <p className="font-body text-gray-500 mb-8 max-w-sm mx-auto">
          Your intake form has been submitted. We&apos;ll review your information and reach out within 24 hours.
        </p>
        <Button onClick={onClose} variant="primary">Close</Button>
      </div>
    );
  }

  const inputBase = "w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors duration-200 font-body text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 font-body">
      {/* Personal Info */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Full Name <span className="text-danger">*</span></label>
          <input type="text" required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} className={inputBase} placeholder="John Doe" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Phone Number <span className="text-danger">*</span></label>
            <input type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputBase} placeholder="(555) 123-4567" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Email Address <span className="text-danger">*</span></label>
            <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={inputBase} placeholder="you@email.com" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Current City & State <span className="text-danger">*</span></label>
          <input type="text" required value={form.cityState} onChange={(e) => update("cityState", e.target.value)} className={inputBase} placeholder="New York, NY" />
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Credit Profile Overview */}
      <div>
        <h3 className="font-display text-lg font-bold text-foreground mb-4">Credit Profile Overview</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Do you know your current credit score?</label>
            <div className="flex gap-4">
              {["Yes", "No"].map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="knowsScore" value={opt} checked={form.knowsScore === opt} onChange={(e) => update("knowsScore", e.target.value)} className="w-4 h-4 text-primary accent-primary" />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Estimated Score Range</label>
            <div className="flex flex-wrap gap-3">
              {["Below 400", "500–600", "600–700", "700+"].map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="scoreRange" value={opt} checked={form.scoreRange === opt} onChange={(e) => update("scoreRange", e.target.value)} className="w-4 h-4 text-primary accent-primary" />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Current Issues */}
      <div>
        <h3 className="font-display text-lg font-bold text-foreground mb-4">Current Issues</h3>
        <p className="text-sm text-gray-500 mb-3">Check all that apply</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Late Payments", "Collections", "Charge-Offs", "High Credit Utilization", "Identity Errors"].map((issue) => (
            <label key={issue} className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={form.issues.includes(issue)}
                onChange={() => toggleIssue(issue)}
                className="w-4 h-4 rounded text-primary accent-primary"
              />
              <span className="text-sm">{issue}</span>
            </label>
          ))}
        </div>
        <div className="mt-3 p-3 rounded-xl border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-colors">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.issues.includes("Other")}
              onChange={() => toggleIssue("Other")}
              className="w-4 h-4 rounded text-primary accent-primary"
            />
            <span className="text-sm">Other</span>
          </label>
          {form.issues.includes("Other") && (
            <input
              type="text"
              value={form.otherIssue}
              onChange={(e) => update("otherIssue", e.target.value)}
              className="mt-3 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="Please specify..."
            />
          )}
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Goals */}
      <div>
        <h3 className="font-display text-lg font-bold text-foreground mb-4">Goals</h3>
        <div>
          <label className="block text-sm font-medium mb-2">What is your primary goal?</label>
          <div className="grid sm:grid-cols-2 gap-3">
            {["Buy a home", "Purchase a vehicle", "Business funding", "General credit improvement"].map((goal) => (
              <label key={goal} className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer">
                <input type="radio" name="primaryGoal" value={goal} checked={form.primaryGoal === goal} onChange={(e) => update("primaryGoal", e.target.value)} className="w-4 h-4 text-primary accent-primary" />
                <span className="text-sm">{goal}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <Button type="submit" variant="primary" fullWidth size="lg" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Intake Form"}
        </Button>
      </div>
    </form>
  );
}
