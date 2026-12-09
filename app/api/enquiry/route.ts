import nodemailer from "nodemailer";

const hits = new Map<string, number[]>();
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: { type?: string; fields?: Record<string, unknown>; website?: string };
  try { const raw = await req.text(); if (raw.length > 20000) return fail("too_large", 413); body = JSON.parse(raw); } catch { return fail("bad_request", 400); }
  if (body?.website) return fail("rejected", 400); // honeypot
  const f = Object.fromEntries(Object.entries(body?.fields ?? {}).map(([k, v]) => [k.slice(0, 60), String(v).trim().slice(0, 4000)]));
  if (!f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email ?? "") || !f.details) return fail("invalid", 422);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 600000);
  if (recent.length >= 5) return fail("rate_limited", 429);
  hits.set(ip, [...recent, Date.now()]);

  const { SMTP_HOST, SMTP_PORT = "587", SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO = "info@mpro9.com" } = process.env;
  if (!SMTP_HOST) return fail("not_configured", 503);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port: +SMTP_PORT, secure: SMTP_PORT === "465", auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined })
      .sendMail({
        from: MAIL_FROM || SMTP_USER, to: MAIL_TO, replyTo: f.email,
        subject: `${body.type === "project" ? "Project brief" : "Contact enquiry"} from ${f.name}`.replace(/[\r\n]+/g, " "),
        text: Object.entries(f).map(([k, v]) => `${k}: ${v}`).join("\n"),
      });
  } catch (e) { console.error("Mail failed", e); return fail("send_failed", 502); }
  return Response.json({ ok: true });
}
