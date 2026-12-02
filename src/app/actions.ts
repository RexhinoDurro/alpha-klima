"use server";

export type QuoteState = {
  status: "idle" | "success" | "error";
  reason?: "invalid" | "notConfigured" | "failed";
  errors?: { name?: boolean; phone?: boolean };
  values?: { name: string; phone: string; need: string; city: string; message: string };
};

const PHONE = /^\+?[\d\s().-]{7,20}$/;

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "")
    .trim()
    .slice(0, max);
}

/**
 * Receives quote requests. Delivery goes to LEAD_WEBHOOK_URL (Make, Zapier,
 * n8n, a Telegram or Slack bot, a CRM...) as JSON. Without it, development
 * logs the request and production asks the visitor to call or use WhatsApp.
 */
export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: real people never fill this field.
  if (field(formData, "company_website", 200)) return { status: "success" };

  const values = {
    name: field(formData, "name", 120),
    phone: field(formData, "phone", 40),
    need: field(formData, "need", 80),
    city: field(formData, "city", 80),
    message: field(formData, "message", 2000),
  };

  const errors: QuoteState["errors"] = {};
  if (values.name.length < 2) errors.name = true;
  if (!PHONE.test(values.phone)) errors.phone = true;
  if (errors.name || errors.phone) return { status: "error", reason: "invalid", errors, values };

  const payload = {
    ...values,
    locale: field(formData, "locale", 5),
    source: field(formData, "source", 40),
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote] LEAD_WEBHOOK_URL is not set. Request received:", payload);
      return { status: "success" };
    }
    return { status: "error", reason: "notConfigured", values };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return { status: "success" };
  } catch (error) {
    console.error("[quote] delivery failed", error);
    return { status: "error", reason: "failed", values };
  }
}
