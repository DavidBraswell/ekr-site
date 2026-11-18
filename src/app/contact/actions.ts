"use server";

import { Resend } from "resend";
import { site } from "@/content/site";

export type ContactState = { ok: boolean; error?: string };

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real visitors never see this field, bots tend to fill it in
  if (formData.get("website")) return { ok: true };

  const get = (key: string) => String(formData.get(key) ?? "").trim();
  console.log(formData)
  const firstName = get("firstName");
  const lastName = get("lastName");
  const email = get("email");
  const phone = get("phone");
  const message = get("message");

  if (!firstName || !lastName || !email || !phone) {
    return { ok: false, error: "Please fill in all required fields." };
  }
  if (message.length > 5000) {
    return { ok: false, error: "Your message is too long. Please shorten it." };
  }

  const fallback = `Something went wrong. Please call ${site.phone}.`;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !process.env.CONTACT_TO || !process.env.CONTACT_FROM) {
    return { ok: false, error: fallback };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM,
    to: process.env.CONTACT_TO,
    replyTo: email,
    subject: `New website inquiry from ${firstName} ${lastName}`.replace(/[\r\n]/g, " "),
    text: [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      message || "(no comments)",
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });

  if (error) return { ok: false, error: fallback };
  return { ok: true };
}