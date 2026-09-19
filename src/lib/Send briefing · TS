import { createServerFn } from "@tanstack/react-start";

export type BriefingPayload = {
  name: string;
  companyName: string;
  role: string;
  email: string;
  interest: string;
  message: string;
};

/**
 * Emails a briefing request. Reads SMTP credentials from env vars at
 * request time, so nothing here needs to change per environment — only
 * the env vars set on the host (see README for the list).
 */
export const sendBriefing = createServerFn({ method: "POST" })
  .validator((data: BriefingPayload) => data)
  .handler(async ({ data }) => {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } =
      process.env;

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.error(
        "[briefing] SMTP_HOST / SMTP_USER / SMTP_PASS are not set — briefing was not emailed:",
        data,
      );
      return { delivered: false, reason: "not-configured" as const };
    }

    const { default: nodemailer } = await import("nodemailer");
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const to = (MAIL_TO || "co@kaliyugaa.in,cto@kaliyugaa.in")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await transport.sendMail({
        from: MAIL_FROM || SMTP_USER,
        to,
        replyTo: data.email,
        subject: `Briefing request — ${data.companyName} (${data.interest})`,
        text: [
          `Name: ${data.name}`,
          `Company: ${data.companyName}`,
          `Role: ${data.role || "—"}`,
          `Work email: ${data.email}`,
          `Interest: ${data.interest}`,
          "",
          data.message,
        ].join("\n"),
      });
      return { delivered: true as const };
    } catch (err) {
      console.error("[briefing] SMTP send failed:", err);
      return { delivered: false, reason: "send-failed" as const };
    }
  });
