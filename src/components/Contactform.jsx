import React, { useState } from 'react';
import Button from './Button';

const initialForm = { name: '', email: '', message: '' };

const inputClass =
  'w-full rounded-md border border-gray-300 px-4 py-2.5 text-base text-gray-800 placeholder-gray-400 transition focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30';

export default function Contactform() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Replace with your real endpoint (Formspree, EmailJS, your own API, etc.)
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(form),
      // });

      await new Promise((resolve) => setTimeout(resolve, 800)); // fake delay
      setForm(initialForm);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="w-full rounded-lg bg-white p-5 shadow-md sm:p-6 lg:p-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate={false}>
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us what's on your mind..."
            required
            minLength={10}
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
        </div>

        <Button
          type="submit"
          className="w-full rounded-md bg-red-500 px-4 py-2.5 text-base font-medium text-white transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500/30 sm:w-auto"
          disabled={status === 'sending'}
          value={status === 'sending' ? 'Sending...' : 'Send message'}
        >
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </Button>

        {status === 'success' && (
          <p role="status" className="text-sm text-green-600">
            Thanks! Your message has been sent.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="text-sm text-red-600">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </div>
  );
}