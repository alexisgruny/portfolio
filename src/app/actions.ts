"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { SITE } from "@/site";

const resend = new Resend(process.env.RESEND_API_KEY);
const rateLimitMap = new Map<string, number>();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The action returns an error *key*; the form shows it in the visitor's language
// (see form.errors in the dictionaries).
export type ContactError = "rateLimit" | "required" | "invalidEmail" | "sendFailed";
export type ActionState = { success: true } | { error: ContactError } | null;

export async function sendContactEmail(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0].trim() ??
    headersList.get("x-real-ip") ??
    "unknown";

  const now = Date.now();
  const last = rateLimitMap.get(ip) ?? 0;
  if (now - last < 60_000) {
    return { error: "rateLimit" };
  }
  rateLimitMap.set(ip, now);

  const name = (formData.get("name") as string | null)?.trim();
  const email = (formData.get("email") as string | null)?.trim();
  const message = (formData.get("message") as string | null)?.trim();
  const lang = formData.get("lang") === "en" ? "EN" : "FR";

  if (!name || !email || !message) {
    return { error: "required" };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { error: "invalidEmail" };
  }

  try {
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: SITE.email,
      replyTo: email,
      subject: `[Portfolio ${lang}] Message de ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`,
    });
    return { success: true };
  } catch {
    return { error: "sendFailed" };
  }
}
