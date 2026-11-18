"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";

const field =
  "w-full border border-navy/30 bg-white px-3 py-2 text-navy placeholder:text-navy/40 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/40";

const initial: ContactState = { ok: false };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initial);

  if (state.ok) {
    return (
      <div role="status" className="border-2 border-amber/60 p-6 text-center">
        <p className="font-heading text-2xl">Thank you.</p>
        <p className="mt-2">Your message has been received.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {/* Honeypot: hidden from people, bots tend to fill it in */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1 block text-sm font-semibold">
            First name:
          </label>
          <input id="firstName" name="firstName" type="text" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-1 block text-sm font-semibold">
            Last name:
          </label>
          <input id="lastName" name="lastName" type="text" required autoComplete="family-name" className={field} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">
            Email:
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
            Mobile phone:
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">
          Comments: <span className="font-normal text-navy/50">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={5} className={field} />
      </div>

      {state.error && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-amber px-6 py-3 font-semibold text-navy transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/40 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}