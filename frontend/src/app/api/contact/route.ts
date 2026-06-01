import { getIp, rateLimit, sendEmail, tableFromData } from "../_send";

export async function POST(request: Request) {
  if (!rateLimit(getIp(request))) {
    return Response.json({ error: "Too many submissions" }, { status: 429 });
  }
  const data = await request.json();
  const result = await sendEmail({
    html: tableFromData(data),
    replyTo: data.email,
    subject: `New Website Contact — ${data.name || "Unnamed"}`,
  });
  return Response.json(result, { status: result.ok ? 200 : result.status });
}

