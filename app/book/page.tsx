"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FORMSPREE_ID = "YOUR_FORM_ID"; // Replace with your Formspree form ID

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
};

function Field({ label, name, type = "text", required, placeholder }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-bold text-gray-700">
        {label}{" "}
        {required && <span className="text-red-400">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-tgl-teal bg-gray-50 transition"
      />
    </div>
  );
}

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const data = new FormData(e.currentTarget);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to send your message. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-tgl-teal-light px-6">
        <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-lg flex flex-col gap-6 items-center">
          <div className="w-20 h-20 bg-tgl-teal rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Booking Received!
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Thank you for reaching out to TGL Childcare Services. We&apos;ll be
            in touch within 24 hours to confirm your appointment.
          </p>
          <Link
            href="/"
            className="bg-tgl-teal text-white px-8 py-3 rounded-full font-bold hover:bg-tgl-dark transition-colors w-full text-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tgl-teal-light">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 shadow-sm px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Image
              src="/tgllogo.png"
              alt="TGL Childcare Services"
              width={60}
              height={60}
              className="object-contain"
            />
          </Link>
          <Link
            href="/"
            className="text-sm font-bold text-gray-600 hover:text-tgl-teal transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Page header */}
        <div className="text-center mb-10 flex flex-col gap-3">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Book an Appointment
          </h1>
          <p className="text-gray-600">
            Fill in the form below and we&apos;ll get back to you within 24 hours to
            confirm your appointment.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-lg p-8 flex flex-col gap-6"
        >
          {/* Parent & Child */}
          <div className="grid md:grid-cols-2 gap-6">
            <Field
              label="Parent / Guardian Name"
              name="parentName"
              required
              placeholder="e.g. Jane Smith"
            />
            <Field
              label="Child's Name"
              name="childName"
              required
              placeholder="e.g. Liam Smith"
            />
          </div>

          {/* Age & Care type */}
          <div className="grid md:grid-cols-2 gap-6">
            <Field
              label="Child's Age"
              name="childAge"
              required
              placeholder="e.g. 3 years"
            />
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700">
                Type of Care <span className="text-red-400">*</span>
              </label>
              <select
                name="careType"
                required
                className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-tgl-teal bg-gray-50 transition"
              >
                <option value="">Select type...</option>
                <option value="Full Day">Full Day</option>
                <option value="Half Day">Half Day</option>
                <option value="After School">After School</option>
                <option value="Holiday Care">Holiday Care</option>
              </select>
            </div>
          </div>

          {/* Contact */}
          <div className="grid md:grid-cols-2 gap-6">
            <Field
              label="Email Address"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
            <Field
              label="Phone Number"
              name="phone"
              type="tel"
              required
              placeholder="+44 000 000 0000"
            />
          </div>

          {/* Date */}
          <Field
            label="Preferred Start Date"
            name="startDate"
            type="date"
            required
          />

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-700">
              Additional Information
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Any additional details, special requirements, or questions..."
              className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-tgl-teal bg-gray-50 resize-none transition"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm font-semibold text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-tgl-teal text-white py-4 rounded-full font-extrabold text-base hover:bg-tgl-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? "Sending..." : "Send Enquiry"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            We&apos;ll never share your details with third parties.
          </p>
        </form>
      </div>
    </div>
  );
}
