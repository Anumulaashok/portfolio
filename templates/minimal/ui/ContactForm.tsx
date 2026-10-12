"use client";

import { useContactForm } from "@/core/contact/useContactForm";

type Props = { formName: string; email: string; successMessage: string; errorMessage: string };

const FIELDS = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "company", label: "Company", type: "text", autoComplete: "organization" },
] as const;

export function ContactForm({ formName, email, successMessage, errorMessage }: Props) {
  const form = useContactForm(formName);

  if (form.status === "success") {
    return (
      <div role="status" className="m-form">
        <p>{successMessage}</p>
        <p>
          <button type="button" className="m-btn" onClick={form.reset}>
            Send another message
          </button>
        </p>
      </div>
    );
  }

  const message = form.field("message");
  return (
    <form {...form.formProps} className="m-form">
      <p hidden aria-hidden="true">
        <label>
          Leave this field empty
          <input {...form.honeypotProps} />
        </label>
      </p>
      {FIELDS.map((f) => {
        const field = form.field(f.key);
        return (
          <div key={f.key}>
            <label htmlFor={field.id}>
              {f.label} {f.key === "company" && <span className="m-optional">(optional)</span>}
            </label>
            <input type={f.type} autoComplete={f.autoComplete} {...field.inputProps} />
            {field.error && (
              <p id={field.errorId} className="m-error">
                {field.error}
              </p>
            )}
          </div>
        );
      })}
      <div>
        <label htmlFor={message.id}>Message</label>
        <textarea rows={5} {...message.inputProps} />
        {message.error && (
          <p id={message.errorId} className="m-error">
            {message.error}
          </p>
        )}
      </div>
      {form.status === "error" && (
        <p id={form.errorId} role="alert" className="m-alert">
          {errorMessage} <a href={`mailto:${email}`}>{email}</a>
        </p>
      )}
      <p>
        <button type="submit" className="m-btn m-btn-primary" disabled={form.submitting} aria-busy={form.submitting}>
          {form.submitLabel}
        </button>
      </p>
    </form>
  );
}
