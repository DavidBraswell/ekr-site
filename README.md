# Law Firm Demo Site

A concept website for a law practice in Mobile, AL, built with Next.js and Tailwind CSS.

[View the live site](https://ekr-site-kappa.vercel.app/)

## Features
- **Floating call-to-action card** that appears after the visitor scrolls past a set point
- **Testimonials grid** rendered from data, so adding a testimonial doesn't require new markup
- **Working contact form** that submits to a Next.js server action, which validates input, filters spam with a hidden honeypot field, and sends the email through Resend, so the API key never reaches the browser
- **Responsive layout** for phones and desktops

## Stack
Next.js · React · TypeScript · Tailwind CSS · Resend · Vercel

## Running locally
1. `npm install`
2. Create `.env.local` with `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM`
3. `npm run dev`
