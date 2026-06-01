import { getIp, rateLimit, sendEmail, tableFromData } from "../_send";

export async function POST(request: Request) {
  if (!rateLimit(getIp(request))) {
    return Response.json({ error: "Too many submissions" }, { status: 429 });
  }
  const data = await request.json();
  const subject = `New Nurse Application — ${data.credentialType || "Unknown"} — ${data.fullName || "Unnamed"}`;
  const result = await sendEmail({
    html: tableFromData(data),
    replyTo: data.email,
    subject,
  });
  return Response.json(result, { status: result.ok ? 200 : result.status });
}

