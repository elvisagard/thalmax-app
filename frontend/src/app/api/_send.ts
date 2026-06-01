type SendEmailInput = {
  subject: string;
  html: string;
  replyTo?: string;
};

const recentSubmissions = new Map<string, number>();

export function rateLimit(ip: string) {
  const now = Date.now();
  const previous = recentSubmissions.get(ip) || 0;
  if (now - previous < 10 * 60 * 1000) {
    return false;
  }
  recentSubmissions.set(ip, now);
  return true;
}

export function getIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

export function tableFromData(data: Record<string, unknown>) {
  const rows = Object.entries(data)
    .map(
      ([key, value]) =>
        `<tr><th style="text-align:left;padding:8px;border:1px solid #dde8ed;">${key}</th><td style="padding:8px;border:1px solid #dde8ed;">${String(value || "")}</td></tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:14px;">${rows}</table>`;
}

export async function sendEmail({ subject, html, replyTo }: SendEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = [
    process.env.CONTACT_EMAIL_PRIMARY || "maxxtreme@aol.com",
    process.env.CONTACT_EMAIL_SECONDARY || "prolle04@gmail.com",
  ];

  if (!apiKey) {
    return { ok: false, status: 500, message: "RESEND_API_KEY is not configured" };
  }

  const response = await fetch("https://api.resend.com/emails", {
    body: JSON.stringify({
      from: "Thalmax Website <onboarding@resend.dev>",
      html,
      reply_to: replyTo,
      subject,
      to,
    }),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  return {
    ok: response.ok,
    status: response.status,
    message: response.ok ? "sent" : await response.text(),
  };
}

