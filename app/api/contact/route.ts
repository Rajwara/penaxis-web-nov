import { NextRequest, NextResponse } from "next/server";
import { sendFormSubmission, type FormAttachment } from "@/lib/mailer";

// Shared endpoint for every form on the site (homepage "Let's Connect",
// the /contact page form, the Quick Quote modal, and the /careers
// application form). Each form sends a `source` label plus its own field
// set — this route just validates the basics and emails the submission
// via lib/mailer.ts.
//
// The /contact page form can also attach files. Those come in as
// multipart/form-data instead of JSON — Vercel's serverless functions cap
// request bodies at ~4.5MB, so limits here are deliberately conservative.
//
// `formType` picks the recipient from a small server-side allowlist below
// — never pass a client-supplied email address straight to the mailer,
// since that would turn this endpoint into an open relay.

const RECIPIENT_BY_FORM_TYPE: Record<string, string> = {
  careers: "support@penaxis.com",
};

const MAX_FILE_BYTES = 3 * 1024 * 1024; // 3MB per file
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // 4MB combined, staying under Vercel's ~4.5MB body cap
const MAX_FILES = 3;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let source = "Unknown form";
    let fields: Record<string, string> = {};
    let attachments: FormAttachment[] = [];
    let formType = "general";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      source = String(formData.get("source") || "Unknown form");
      formType = String(formData.get("formType") || "general");

      const rawFields = formData.get("fields");
      if (typeof rawFields === "string") {
        try {
          fields = JSON.parse(rawFields);
        } catch {
          return NextResponse.json({ error: "Malformed form fields." }, { status: 400 });
        }
      }

      const files = formData.getAll("attachments").filter((f): f is File => f instanceof File);

      if (files.length > MAX_FILES) {
        return NextResponse.json({ error: `Please attach at most ${MAX_FILES} files.` }, { status: 400 });
      }

      let totalBytes = 0;
      for (const file of files) {
        if (!ALLOWED_TYPES.has(file.type)) {
          return NextResponse.json(
            { error: `"${file.name}" isn't a supported file type. Use JPG, PNG, PDF, or Word documents.` },
            { status: 400 }
          );
        }
        if (file.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            { error: `"${file.name}" is too large. Max size per file is 3MB.` },
            { status: 400 }
          );
        }
        totalBytes += file.size;
        if (totalBytes > MAX_TOTAL_BYTES) {
          return NextResponse.json({ error: "Attachments are too large overall. Max total is 4MB." }, { status: 400 });
        }
      }

      attachments = await Promise.all(
        files.map(async (file) => ({
          filename: file.name,
          content: Buffer.from(await file.arrayBuffer()),
          contentType: file.type,
        }))
      );
    } else {
      const body = await req.json();
      source = body.source || "Unknown form";
      fields = body.fields || {};
      formType = body.formType || "general";
    }

    if (!fields || typeof fields !== "object") {
      return NextResponse.json({ error: "Missing form fields." }, { status: 400 });
    }

    // Honeypot: a hidden field real visitors never see. Messages that fill it
    // are still delivered (never silently dropped, since browser autofill can
    // fill hidden fields), but flagged as possible spam in the subject.
    const trapped = !!(fields.px_trap || fields.company_website);
    delete fields.px_trap;
    delete fields.company_website;
    if (trapped) source = `Possible spam: ${source}`;

    const name = (fields.name || "").trim();
    const email = (fields.email || "").trim();

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    await sendFormSubmission({
      source,
      fields,
      attachments: attachments.length > 0 ? attachments : undefined,
      to: RECIPIENT_BY_FORM_TYPE[formType],
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // A short, secret-free reason for the logs and the response, so a failure
    // can be traced from Vercel → Logs without exposing settings.
    const e = err as { message?: string; code?: string; responseCode?: number };
    const reason = /Missing SMTP configuration/.test(e?.message || "")
      ? "smtp_settings_missing"
      : e?.code === "EAUTH" || e?.responseCode === 535
        ? "smtp_login_rejected"
        : e?.code === "ECONNECTION" || e?.code === "ETIMEDOUT" || e?.code === "ESOCKET" || e?.code === "EDNS"
          ? "smtp_connection_failed"
          : e?.responseCode
            ? `smtp_error_${e.responseCode}`
            : "send_failed";
    console.error(`Contact form submission failed [${reason}]:`, err);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again or email us directly.", reason },
      { status: 500 }
    );
  }
}
