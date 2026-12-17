"use client";

import { type FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-[#e9ddcd] bg-white p-6 shadow-[0_18px_60px_-40px_rgba(66,39,28,0.35)] sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#42271c]">
          Your name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          placeholder="e.g. Alex Morgan"
          className="w-full rounded-xl border border-[#e4d9ca] bg-[#fffdfa] px-4 py-3 text-sm outline-none placeholder:text-[#a79a8b] focus:border-[#9a452d] focus:ring-2 focus:ring-[#9a452d]/15"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-[#42271c]">
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+1 (555) 000-0000"
          className="w-full rounded-xl border border-[#e4d9ca] bg-[#fffdfa] px-4 py-3 text-sm outline-none placeholder:text-[#a79a8b] focus:border-[#9a452d] focus:ring-2 focus:ring-[#9a452d]/15"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#42271c]">
          Email <span className="font-normal text-[#8a7c6f]">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-xl border border-[#e4d9ca] bg-[#fffdfa] px-4 py-3 text-sm outline-none placeholder:text-[#a79a8b] focus:border-[#9a452d] focus:ring-2 focus:ring-[#9a452d]/15"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#42271c]">
          How can we help? <span className="font-normal text-[#8a7c6f]">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Ask about a reservation, private dining, or anything else."
          className="w-full resize-y rounded-xl border border-[#e4d9ca] bg-[#fffdfa] px-4 py-3 text-sm outline-none placeholder:text-[#a79a8b] focus:border-[#9a452d] focus:ring-2 focus:ring-[#9a452d]/15"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#7b2f21] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#9a452d]"
      >
        Send message <span aria-hidden="true">↗</span>
      </button>

      {submitted && (
        <p role="status" className="rounded-xl bg-[#eef3e8] px-4 py-3 text-sm text-[#42613d]">
          Thanks for reaching out! This demo form doesn’t send messages yet.
        </p>
      )}
    </form>
  );
}