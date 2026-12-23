import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

function validatePayload(body: unknown): { data?: ContactPayload; error?: string } {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }
  const raw = body as Record<string, unknown>;
  const name = String(raw.name ?? "").trim();
  const email = String(raw.email ?? "").trim();
  const phone = String(raw.phone ?? "").trim();
  const service = String(raw.service ?? "").trim();
  const message = String(raw.message ?? "").trim();

  if (!name || name.length > 120) {
    return { error: "Please provide a name (1–120 characters)." };
  }
  if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
    return { error: "Please provide a valid email address." };
  }
  if (phone.length > 30) {
    return { error: "Phone number must be 30 characters or fewer." };
  }
  if (service.length > 100) {
    return { error: "Service selection must be 100 characters or fewer." };
  }
  if (!message || message.length > 2000) {
    return { error: "Please provide a message (1–2000 characters)." };
  }

  return { data: { name, email, phone, service, message } };
}

export async function POST(req: NextRequest) {
  let parsed: unknown;
  try {
    parsed = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON payload." }, { status: 400 });
  }

  const { data, error } = validatePayload(parsed);
  if (!data || error) {
    return NextResponse.json(
      { ok: false, error: error ?? "Validation failed." },
      { status: 400 }
    );
  }

  const record = {
    ...data,
    receivedAt: new Date().toISOString(),
  };

  // 1. Resend email delivery when RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || "dheerajmsd2404@gmail.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[Grand Line Portfolio] ${data.service || "General Inquiry"} — ${data.name}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "N/A"}\nService: ${
          data.service || "General Inquiry"
        }\n\nMessage:\n${data.message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service rejected delivery. Please try again or email dheerajmsd2404@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      channel: "resend",
      message: "Message sent! Dheeraj will reply shortly.",
    });
  }

  // 2. Webhook delivery when CONTACT_WEBHOOK_URL is configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    const whRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });

    if (!whRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Webhook delivery failed. Please reach out directly at dheerajmsd2404@gmail.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      channel: "webhook",
      message: "Message sent! Dheeraj will reply shortly.",
    });
  }

  // 3. Persistent local JSONL log fallback (matches original server.py behavior when running locally)
  try {
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(path.join(dataDir, "messages.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
    return NextResponse.json({
      ok: true,
      channel: "local-log",
      message: "Message logged in local server storage. Configure RESEND_API_KEY for email forwarding.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Contact backend requires RESEND_API_KEY or CONTACT_WEBHOOK_URL in serverless deployments. Please email dheerajmsd2404@gmail.com directly.",
      },
      { status: 503 }
    );
  }
}
