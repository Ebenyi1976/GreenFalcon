"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { applyForWork, requestWorkers, sendContact, type FormState } from "@/app/actions";
import { CheckIcon } from "@/components/Icons";
import type { Dictionary } from "@/lib/text";
import { industryList } from "@/lib/industries";

const initial: FormState = { status: "idle" };

const inputCls =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 aria-[invalid=true]:border-red-700";

type F = Dictionary["forms"];
/** Only the text the forms need (keeps the rest of the site text out of the page code). */
type FormText = Pick<Dictionary, "forms" | "industries">;

// ── Shared pieces ─────────────────────────────────────────────

function Field({
  id,
  label,
  required,
  hint,
  error,
  f,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  f: F;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">
        {label}{" "}
        <span className="text-sm font-normal text-muted">({required ? f.required : f.optional})</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function described(id: string, hint?: string, error?: string) {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

/** Hidden anti-spam fields: a honeypot humans never see, and the time the form was opened. */
function SpamGuard() {
  const startedRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);
  return (
    <>
      <input ref={startedRef} type="hidden" name="started_at" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}

function Success({ title, text }: { title: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-2xl border-2 border-brand bg-tint p-8 text-center outline-none">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
        <CheckIcon className="h-7 w-7" />
      </span>
      <p className="mt-4 text-2xl font-bold text-ink">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}

function ErrorBox({ state, f }: { state: FormState; f: F }) {
  if (state.status !== "error") return null;
  const hasFieldErrors = state.errors && Object.keys(state.errors).length > 0;
  return (
    <div role="alert" className="rounded-lg border-l-4 border-red-700 bg-red-50 p-4 text-red-900">
      <p className="font-semibold">{f.errorTitle}</p>
      <p className="mt-1">{hasFieldErrors ? f.errorFix : f.errorGeneric}</p>
    </div>
  );
}

function SubmitButton({ pending, label, sending }: { pending: boolean; label: string; sending: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-brand px-8 py-3 text-lg font-semibold text-white hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
    >
      {pending ? sending : label}
    </button>
  );
}

const val = (s: FormState, k: string) => {
  const v = s.values?.[k];
  return typeof v === "string" ? v : "";
};
const has = (s: FormState, k: string, option: string) => {
  const v = s.values?.[k];
  return Array.isArray(v) && v.includes(option);
};

function PrivacyNote({ f }: { f: F }) {
  return (
    <div className="space-y-2 text-sm text-muted">
      <p className="rounded-lg bg-tint p-3">{f.fields.privacyNote}</p>
      <p>
        <Link href="/privacy" className="underline hover:text-brand">
          {f.fields.consent}
        </Link>
      </p>
    </div>
  );
}

// ── Employer: Request Workers ─────────────────────────────────

export function EmployerForm({ dict }: { dict: FormText }) {
  const f = dict.forms;
  const [state, action, pending] = useActionState(requestWorkers, initial);
  const e = (k: string) => (state.errors?.[k] ? f.errors[state.errors[k]] : undefined);

  if (state.status === "success") return <Success title={f.successTitle} text={f.successEmployer} />;

  return (
    <form key={state.submittedAt} action={action} className="relative space-y-5">
      <ErrorBox state={state} f={f} />
      <SpamGuard />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="companyName" label={f.fields.companyName} required error={e("companyName")} f={f}>
          <input id="companyName" name="companyName" required autoComplete="organization" defaultValue={val(state, "companyName")}
            aria-invalid={!!e("companyName")} aria-describedby={described("companyName", undefined, e("companyName"))} className={inputCls} />
        </Field>
        <Field id="contactName" label={f.fields.contactName} required error={e("contactName")} f={f}>
          <input id="contactName" name="contactName" required autoComplete="name" defaultValue={val(state, "contactName")}
            aria-invalid={!!e("contactName")} aria-describedby={described("contactName", undefined, e("contactName"))} className={inputCls} />
        </Field>
        <Field id="phone" label={f.fields.phone} required error={e("phone")} f={f}>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" defaultValue={val(state, "phone")}
            aria-invalid={!!e("phone")} aria-describedby={described("phone", undefined, e("phone"))} className={inputCls} />
        </Field>
        <Field id="email" label={f.fields.email} required error={e("email")} f={f}>
          <input id="email" name="email" type="email" required autoComplete="email" defaultValue={val(state, "email")}
            aria-invalid={!!e("email")} aria-describedby={described("email", undefined, e("email"))} className={inputCls} />
        </Field>
        <Field id="industry" label={f.fields.industry} required error={e("industry")} f={f}>
          <select id="industry" name="industry" required defaultValue={val(state, "industry")}
            aria-invalid={!!e("industry")} aria-describedby={described("industry", undefined, e("industry"))} className={inputCls}>
            <option value="" disabled>{f.select}</option>
            {industryList.map(({ key }) => (
              <option key={key} value={dict.industries.items[key].name}>{dict.industries.items[key].name}</option>
            ))}
            <option value={f.fields.industryOther}>{f.fields.industryOther}</option>
          </select>
        </Field>
        <Field id="workers" label={f.fields.workers} required error={e("workers")} f={f}>
          <input id="workers" name="workers" type="number" min={1} max={9999} required inputMode="numeric" defaultValue={val(state, "workers")}
            aria-invalid={!!e("workers")} aria-describedby={described("workers", undefined, e("workers"))} className={inputCls} />
        </Field>
        <Field id="startDate" label={f.fields.startDate} f={f}>
          <input id="startDate" name="startDate" type="date" defaultValue={val(state, "startDate")} className={inputCls} />
        </Field>
        <Field id="location" label={f.fields.location} f={f}>
          <input id="location" name="location" autoComplete="address-level2" defaultValue={val(state, "location")} className={inputCls} />
        </Field>
      </div>
      <Field id="jobDescription" label={f.fields.jobDescription} hint={f.fields.jobDescriptionHint} f={f}>
        <textarea id="jobDescription" name="jobDescription" rows={4} defaultValue={val(state, "jobDescription")}
          aria-describedby={described("jobDescription", f.fields.jobDescriptionHint)} className={inputCls} />
      </Field>
      <p className="text-sm text-muted">
        <Link href="/privacy" className="underline hover:text-brand">{f.fields.consent}</Link>
      </p>
      <SubmitButton pending={pending} label={f.submitRequest} sending={f.sending} />
    </form>
  );
}

// ── Job seekers: Application ──────────────────────────────────

export function ApplyForm({ dict }: { dict: FormText }) {
  const f = dict.forms;
  const [state, action, pending] = useActionState(applyForWork, initial);
  const e = (k: string) => (state.errors?.[k] ? f.errors[state.errors[k]] : undefined);
  const [fileError, setFileError] = useState<string>();

  if (state.status === "success") return <Success title={f.successTitle} text={f.successApply} />;

  const checkFile = (input: HTMLInputElement) => {
    const file = input.files?.[0];
    let msg: string | undefined;
    if (file) {
      const name = file.name.toLowerCase();
      if (![".pdf", ".doc", ".docx"].some((x) => name.endsWith(x))) msg = f.errors.fileType;
      else if (file.size > 4 * 1024 * 1024) msg = f.errors.fileSize;
    }
    setFileError(msg);
    input.setCustomValidity(msg ?? "");
  };

  const checkbox = (name: string, value: string, label: string) => (
    <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-4 py-2.5 hover:bg-tint has-[:checked]:border-brand has-[:checked]:bg-tint">
      <input type="checkbox" name={name} value={value} defaultChecked={has(state, name, value)} className="h-5 w-5 accent-[#1f4d2b]" />
      <span>{label}</span>
    </label>
  );

  const resumeError = fileError ?? e("resume");

  return (
    <form key={state.submittedAt} action={action} className="relative space-y-6">
      <ErrorBox state={state} f={f} />
      <SpamGuard />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={f.fields.name} required error={e("name")} f={f}>
          <input id="name" name="name" required autoComplete="name" defaultValue={val(state, "name")}
            aria-invalid={!!e("name")} aria-describedby={described("name", undefined, e("name"))} className={inputCls} />
        </Field>
        <Field id="phone" label={f.fields.phone} required error={e("phone")} f={f}>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" defaultValue={val(state, "phone")}
            aria-invalid={!!e("phone")} aria-describedby={described("phone", undefined, e("phone"))} className={inputCls} />
        </Field>
        <Field id="email" label={f.fields.email} error={e("email")} f={f}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={val(state, "email")}
            aria-invalid={!!e("email")} aria-describedby={described("email", undefined, e("email"))} className={inputCls} />
        </Field>
        <Field id="city" label={f.fields.city} required error={e("city")} f={f}>
          <input id="city" name="city" required autoComplete="address-level2" defaultValue={val(state, "city")}
            aria-invalid={!!e("city")} aria-describedby={described("city", undefined, e("city"))} className={inputCls} />
        </Field>
      </div>

      <fieldset aria-describedby={e("workTypes") ? "workTypes-error" : undefined}>
        <legend className="font-semibold text-ink">
          {f.fields.workTypes} <span className="text-sm font-normal text-muted">({f.required})</span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {industryList.map(({ key }) => checkbox("workTypes", dict.industries.items[key].name, dict.industries.items[key].name))}
        </div>
        {e("workTypes") && <p id="workTypes-error" className="mt-1.5 text-sm font-medium text-red-700">{e("workTypes")}</p>}
      </fieldset>

      <fieldset>
        <legend className="font-semibold text-ink">
          {f.fields.availability} <span className="text-sm font-normal text-muted">({f.optional})</span>
        </legend>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-muted">{f.fields.days}</p>
            <div className="grid gap-2">
              {checkbox("days", "Weekdays", f.fields.weekdays)}
              {checkbox("days", "Weekends", f.fields.weekends)}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-muted">{f.fields.shifts}</p>
            <div className="grid gap-2">
              {checkbox("shifts", "Morning", f.fields.morning)}
              {checkbox("shifts", "Afternoon", f.fields.afternoon)}
              {checkbox("shifts", "Night", f.fields.night)}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset aria-describedby={e("transport") ? "transport-error" : undefined}>
        <legend className="font-semibold text-ink">
          {f.fields.transport} <span className="text-sm font-normal text-muted">({f.required})</span>
        </legend>
        <div className="mt-2 flex gap-3">
          {[
            ["Yes", f.yes],
            ["No", f.no],
          ].map(([value, label]) => (
            <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-5 py-2.5 hover:bg-tint has-[:checked]:border-brand has-[:checked]:bg-tint">
              <input type="radio" name="transport" value={value} required defaultChecked={val(state, "transport") === value} className="h-5 w-5 accent-[#1f4d2b]" />
              <span>{label}</span>
            </label>
          ))}
        </div>
        {e("transport") && <p id="transport-error" className="mt-1.5 text-sm font-medium text-red-700">{e("transport")}</p>}
      </fieldset>

      <Field id="experience" label={f.fields.experience} hint={f.fields.experienceHint} f={f}>
        <textarea id="experience" name="experience" rows={4} defaultValue={val(state, "experience")}
          aria-describedby={described("experience", f.fields.experienceHint)} className={inputCls} />
      </Field>

      <Field id="resume" label={f.fields.resume} hint={f.fields.resumeHint} error={resumeError} f={f}>
        <input
          id="resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(ev) => checkFile(ev.currentTarget)}
          aria-invalid={!!resumeError}
          aria-describedby={described("resume", f.fields.resumeHint, resumeError)}
          className="mt-1.5 block w-full text-base file:mr-4 file:min-h-11 file:rounded-lg file:border-0 file:bg-tint file:px-4 file:py-2 file:font-semibold file:text-brand hover:file:bg-line"
        />
      </Field>

      <PrivacyNote f={f} />
      <SubmitButton pending={pending} label={f.submitApplication} sending={f.sending} />
    </form>
  );
}

// ── General contact form ──────────────────────────────────────

export function ContactForm({ dict }: { dict: FormText }) {
  const f = dict.forms;
  const [state, action, pending] = useActionState(sendContact, initial);
  const e = (k: string) => (state.errors?.[k] ? f.errors[state.errors[k]] : undefined);

  if (state.status === "success") return <Success title={f.successTitle} text={f.successContact} />;

  return (
    <form key={state.submittedAt} action={action} className="relative space-y-5">
      <ErrorBox state={state} f={f} />
      <SpamGuard />
      <Field id="name" label={f.fields.name} required error={e("name")} f={f}>
        <input id="name" name="name" required autoComplete="name" defaultValue={val(state, "name")}
          aria-invalid={!!e("name")} aria-describedby={described("name", undefined, e("name"))} className={inputCls} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label={f.fields.phone} required error={e("phone")} f={f}>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" defaultValue={val(state, "phone")}
            aria-invalid={!!e("phone")} aria-describedby={described("phone", undefined, e("phone"))} className={inputCls} />
        </Field>
        <Field id="email" label={f.fields.email} error={e("email")} f={f}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={val(state, "email")}
            aria-invalid={!!e("email")} aria-describedby={described("email", undefined, e("email"))} className={inputCls} />
        </Field>
      </div>
      <Field id="message" label={f.fields.message} required error={e("message")} f={f}>
        <textarea id="message" name="message" rows={5} required defaultValue={val(state, "message")}
          aria-invalid={!!e("message")} aria-describedby={described("message", undefined, e("message"))} className={inputCls} />
      </Field>
      <PrivacyNote f={f} />
      <SubmitButton pending={pending} label={f.submit} sending={f.sending} />
    </form>
  );
}
