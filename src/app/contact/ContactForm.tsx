"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 border border-neutral-200 rounded-lg bg-neutral-50 text-center">
        <p className="text-neutral-900 font-medium mb-2">Thank you for your message.</p>
        <p className="text-sm text-neutral-600">We&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 border border-neutral-200 rounded-lg space-y-4">
      <div>
        <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          required
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent resize-y"
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 bg-neutral-900 text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}
