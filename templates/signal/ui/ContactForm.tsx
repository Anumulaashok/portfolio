"use client";

import { useContactForm } from "@/core/contact/useContactForm";

type Props = { formName: string; email: string; successMessage: string; errorMessage: string };

const input =
  "w-full rounded-[10px] border bg-bg px-3.5 py-2.5 text-[16px] text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function ContactForm({ formName, email, successMessage, errorMessage }: Props) {
  const form = useContactForm(formName);

  if (form.status === "success") {
    return (
      <div role="status" className="sg-card p-6">
        <p className="sg-h3 text-ink">{successMessage}</p>
        <button type="button" onClick={form.reset} className="mt-4 text-[14px] font-medium text-accent hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  const fields = [
    { label: "Name", key: "name", type: "text", autoComplete: "name" },
    { label: "Email", key: "email", type: "email", autoComplete: "email" },
    { label: "Company", key: "company", type: "text", autoComplete: "organization", optional: true },
  ] as const;

  return (
    <form {...form.formProps} className="sg-card grid gap-4 p-5 md:p-6">
      <p hidden aria-hidden="true">
        <label>
          Leave this field empty
          <input {...form.honeypotProps} />
        </label>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const field = form.field(f.key);
          return (
            <div key={f.key} className={f.key === "company" ? "sm:col-span-2" : undefined}>
              <label htmlFor={field.id} className="mb-1.5 block text-[14px] font-medium text-ink">
                {f.label}
                {"optional" in f && <span className="ml-1 font-normal text-muted">(optional)</span>}
              </label>
              <input
                type={f.type}
                autoComplete={f.autoComplete}
                {...field.inputProps}
                className={`${input} ${field.error ? "border-accent" : "border-line"}`}
              />
              {field.error && (
                <p id={field.errorId} className="mt-1.5 text-[13px] text-accent">
                  {field.error}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {(() => {
        const field = form.field("message");
        return (
          <div>
            <label htmlFor={field.id} className="mb-1.5 block text-[14px] font-medium text-ink">
              Message
            </label>
            <textarea rows={5} {...field.inputProps} className={`${input} ${field.error ? "border-accent" : "border-line"}`} />
            {field.error && (
              <p id={field.errorId} className="mt-1.5 text-[13px] text-accent">
                {field.error}
              </p>
            )}
          </div>
        );
      })()}
      {form.status === "error" && (
        <p id={form.errorId} role="alert" className="rounded-[10px] border border-accent bg-accent-soft px-4 py-3 text-[14px] text-ink">
          {errorMessage}{" "}
          <a href={`mailto:${email}`} className="font-medium text-accent underline">
            {email}
          </a>
        </p>
      )}
      <div>
        <button
          type="submit"
          disabled={form.submitting}
          aria-busy={form.submitting}
          className="inline-flex items-center rounded-[10px] bg-accent px-5 py-2.5 text-[15px] font-semibold text-accent-ink hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
        >
          {form.submitLabel}
        </button>
      </div>
    </form>
  );
}
