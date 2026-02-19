import { NextResponse } from "next/server";
import { captureServerEvent } from "@/lib/analytics/posthog-server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendEmailViaResend(payload: {
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !from || !to) return;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: payload.subject,
      html: payload.html,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to send email: ${res.status}`);
  }
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const company = formData.get("company")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  if (!name || !email || !company || !EMAIL_RE.test(email)) {
    // Capture validation error event
    await captureServerEvent("contact_submit_error", {
      $current_url: request.url,
    });
    return NextResponse.redirect(new URL("/no/kontaktskjema/feil", request.url), 303);
  }

  try {
    await sendEmailViaResend({
      subject: `Kontaktskjema: ${name}`,
      html: `
        <h2>Ny henvendelse fra kontaktskjema</h2>
        <p><strong>Navn:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-post:</strong> ${escapeHtml(email)}</p>
        <p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Borettslag/Sameie:</strong> ${escapeHtml(company)}</p>
        <p><strong>Melding:</strong></p>
        <pre>${escapeHtml(message)}</pre>
      `,
    });

    // Capture success event (server-side, reliable even if client JS blocked)
    await captureServerEvent("contact_submit_success", {
      $current_url: request.url,
    });

    return NextResponse.redirect(new URL("/no/kontaktskjema/takk", request.url), 303);
  } catch {
    // Capture error event
    await captureServerEvent("contact_submit_error", {
      $current_url: request.url,
    });
    return NextResponse.redirect(new URL("/no/kontaktskjema/feil", request.url), 303);
  }
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
