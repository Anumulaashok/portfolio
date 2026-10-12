"use client";

import { useContactForm } from "@/core/contact/useContactForm";

type Props = { formName: string; email: string; successMessage: string; errorMessage: string };

export function ContactForm({ formName, email, successMessage, errorMessage }: Props) {
  const form = useContactForm(formName);

  if (form.status === "success") {
    return (
      <div role="status" className="rounded-block border border-line bg-surface p-8">
        <p className="display-md text-ink">{successMessage}</p>
        <button
          type="button"
          onClick={form.reset}
          className="mt-6 text-[15px] text-ink underline decoration-line underline-offset-[6px] hover:text-accent hover:decoration-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form {...form.formProps} className="grid gap-5 rounded-block border border-line bg-surface p-6 md:p-8">
      <p hidden aria-hidden="true">
        <label>
          Leave this field empty
          <input {...form.honeypotProps} />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" autoComplete="name" field={form.field("name")} />
        <Field label="Email" type="email" autoComplete="email" field={form.field("email")} />
      </div>
      <Field label="Company" optional autoComplete="organization" field={form.field("company")} />
      <Field label="Message" multiline field={form.field("message")} />

      {form.status === "error" && (
        <p id={form.errorId} role="alert" className="rounded-[8px] border border-accent px-4 py-3 text-[15px] text-ink">
          {errorMessage}{" "}
          <a href={`mailto:${email}`} className="text-accent underline underline-offset-4">
            {email}
          </a>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={form.submitting}
          aria-busy={form.submitting}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-accent-ink transition-opacity duration-200 ease-out hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
        >
          {form.submitLabel}
        </button>
        <p className="text-[13px] text-muted">Prefer email? {email}</p>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  field: ReturnType<ReturnType<typeof useContactForm>["field"]>;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  multiline?: boolean;
};

function Field({ label, field, type = "text", autoComplete, optional, multiline }: FieldProps) {
  const className = `w-full rounded-[10px] border bg-bg px-4 py-3 text-[16px] text-ink placeholder:text-muted transition-colors duration-200 ease-out focus:border-accent focus:outline-none ${
    field.error ? "border-accent" : "border-line"
  }`;

  return (
    <div>
      <label htmlFor={field.id} className="mb-2 block text-[14px] font-medium text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {multiline ? (
        <textarea rows={6} {...field.inputProps} className={className} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...field.inputProps} className={className} />
      )}
      {field.error && (
        <p id={field.errorId} className="mt-2 text-[14px] text-accent">
          {field.error}
        </p>
      )}
    </div>
  );
}
