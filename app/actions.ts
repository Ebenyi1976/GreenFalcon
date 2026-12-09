"use server";

import { Resend } from "resend";
import type { Dictionary } from "@/lib/text";

// ─────────────────────────────────────────────────────────────
// Form handling. Each form sends an email to you through Resend.
// Settings (set these in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY     your Resend API key (starts with "re_")
//   CONTACT_TO_EMAIL   where form emails go (your inbox)
//   CONTACT_FROM_EMAIL sender, e.g. "Green Falcon Website <website@greenfalconstaffing.com>"
//                      (the domain must be verified in Resend; until then use
//                      "Green Falcon Website <onboarding@resend.dev>")
// ─────────────────────────────────────────────────────────────

export type ErrorCode = keyof Dictionary["forms"]["errors"];
export type FormState = {
  status: "idle" | "success" | "error";
  errors?: Record<string, ErrorCode>;
  values?: Record<string, string | string[]>;
  submittedAt?: number;
};

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel's request limit is 4.5 MB)
const ALLOWED_EXT = [".pdf", ".doc", ".docx"];
const MIN_FILL_MS = 2500; // bots usually submit instantly

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim().slice(0, 4000);
const list = (fd: FormData, k: string) => fd.getAll(k).map((v) => String(v).trim()).filter(Boolean);
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
};

/** Honeypot + timing check. Returns true if this looks like a bot. */
function isSpam(fd: FormData) {
  if (str(fd, "website")) return true; // hidden field humans never fill in
  const started = Number(fd.get("started_at"));
  if (!started || Date.now() - started < MIN_FILL_MS) return true;
  return false;
}

async function sendEmail(opts: {
  subject: string;
  lines: [string, string | string[] | undefined][];
  replyTo?: string;
  attachment?: File | null;
}): Promise<boolean> {
  const text = opts.lines
    .map(([label, v]) => `${label}: ${Array.isArray(v) ? v.join(", ") || "-" : v || "-"}`)
    .join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Green Falcon Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Local testing without a Resend key: print the email to the terminal instead.
      console.log(`\n[form] ${opts.subject}\n${text}\n${opts.attachment ? `(attachment: ${opts.attachment.name})` : ""}\n`);
      return true;
    }
    console.error("[form] RESEND_API_KEY or CONTACT_TO_EMAIL is not set — email not sent.");
    return false;
  }

  try {
    const resend = new Resend(apiKey);
    const attachments =
      opts.attachment && opts.attachment.size > 0
        ? [{ filename: opts.attachment.name, content: Buffer.from(await opts.attachment.arrayBuffer()) }]
        : undefined;
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: opts.subject,
      text: `${text}\n\n— Sent from the website form`,
      ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
      ...(attachments ? { attachments } : {}),
    });
    if (error) {
      console.error("[form] Resend error:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[form] Failed to send:", err);
    return false;
  }
}

function done(ok: boolean, values: FormState["values"]): FormState {
  return ok
    ? { status: "success", submittedAt: Date.now() }
    : { status: "error", values, submittedAt: Date.now() };
}

// ── Employer "Request Workers" form ──
export async function requestWorkers(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isSpam(fd)) return { status: "success", submittedAt: Date.now() };

  const v = {
    companyName: str(fd, "companyName"),
    contactName: str(fd, "contactName"),
    phone: str(fd, "phone"),
    email: str(fd, "email"),
    industry: str(fd, "industry"),
    workers: str(fd, "workers"),
    startDate: str(fd, "startDate"),
    location: str(fd, "location"),
    jobDescription: str(fd, "jobDescription"),
  };

  const errors: Record<string, ErrorCode> = {};
  if (!v.companyName) errors.companyName = "required";
  if (!v.contactName) errors.contactName = "required";
  if (!v.phone) errors.phone = "required";
  else if (!phoneOk(v.phone)) errors.phone = "phone";
  if (!v.email) errors.email = "required";
  else if (!emailOk(v.email)) errors.email = "email";
  if (!v.industry) errors.industry = "required";
  if (!v.workers) errors.workers = "required";
  else if (!/^\d{1,4}$/.test(v.workers) || Number(v.workers) < 1) errors.workers = "number";

  if (Object.keys(errors).length) return { status: "error", errors, values: v, submittedAt: Date.now() };

  const ok = await sendEmail({
    subject: `Worker request: ${v.companyName} (${v.workers} workers)`,
    replyTo: v.email,
    lines: [
      ["Company", v.companyName],
      ["Contact", v.contactName],
      ["Phone", v.phone],
      ["Email", v.email],
      ["Industry", v.industry],
      ["Number of workers", v.workers],
      ["Start date", v.startDate],
      ["Location", v.location],
      ["Job description", v.jobDescription],
    ],
  });
  return done(ok, v);
}

// ── Job seeker application ──
export async function applyForWork(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isSpam(fd)) return { status: "success", submittedAt: Date.now() };

  const v = {
    name: str(fd, "name"),
    phone: str(fd, "phone"),
    email: str(fd, "email"),
    city: str(fd, "city"),
    workTypes: list(fd, "workTypes"),
    days: list(fd, "days"),
    shifts: list(fd, "shifts"),
    transport: str(fd, "transport"),
    experience: str(fd, "experience"),
  };
  const resume = fd.get("resume");
  const file = resume instanceof File && resume.size > 0 ? resume : null;

  const errors: Record<string, ErrorCode> = {};
  if (!v.name) errors.name = "required";
  if (!v.phone) errors.phone = "required";
  else if (!phoneOk(v.phone)) errors.phone = "phone";
  if (v.email && !emailOk(v.email)) errors.email = "email";
  if (!v.city) errors.city = "required";
  if (v.workTypes.length === 0) errors.workTypes = "choose";
  if (!v.transport) errors.transport = "required";
  if (file) {
    const lower = file.name.toLowerCase();
    if (!ALLOWED_EXT.some((ext) => lower.endsWith(ext))) errors.resume = "fileType";
    else if (file.size > MAX_FILE_BYTES) errors.resume = "fileSize";
  }

  if (Object.keys(errors).length) return { status: "error", errors, values: v, submittedAt: Date.now() };

  const ok = await sendEmail({
    subject: `Job application: ${v.name} — ${v.city}`,
    replyTo: v.email || undefined,
    attachment: file,
    lines: [
      ["Name", v.name],
      ["Phone", v.phone],
      ["Email", v.email],
      ["City", v.city],
      ["Interested in", v.workTypes],
      ["Days", v.days],
      ["Shifts", v.shifts],
      ["Reliable transportation", v.transport],
      ["Experience", v.experience],
      ["Resume attached", file ? file.name : "No"],
    ],
  });
  return done(ok, v);
}

// ── General contact form ──
export async function sendContact(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isSpam(fd)) return { status: "success", submittedAt: Date.now() };

  const v = {
    name: str(fd, "name"),
    phone: str(fd, "phone"),
    email: str(fd, "email"),
    message: str(fd, "message"),
  };
  const errors: Record<string, ErrorCode> = {};
  if (!v.name) errors.name = "required";
  if (!v.phone) errors.phone = "required";
  else if (!phoneOk(v.phone)) errors.phone = "phone";
  if (v.email && !emailOk(v.email)) errors.email = "email";
  if (!v.message) errors.message = "required";

  if (Object.keys(errors).length) return { status: "error", errors, values: v, submittedAt: Date.now() };

  const ok = await sendEmail({
    subject: `Website message from ${v.name}`,
    replyTo: v.email || undefined,
    lines: [
      ["Name", v.name],
      ["Phone", v.phone],
      ["Email", v.email],
      ["Message", v.message],
    ],
  });
  return done(ok, v);
}
