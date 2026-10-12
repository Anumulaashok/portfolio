export type ContactFields = { name: string; email: string; company: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const EMPTY_FIELDS: ContactFields = { name: "", email: "", company: "", message: "" };
export const FIELD_ORDER: (keyof ContactFields)[] = ["name", "email", "company", "message"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(fields.email.trim())) errors.email = "That email doesn't look right.";
  if (fields.message.trim().length < 10) errors.message = "Please write at least a short message (10+ characters).";
  return errors;
}

// Netlify Forms expects urlencoded data including form-name; bot-field is the honeypot.
export function encodeSubmission(formName: string, fields: ContactFields, botField: string) {
  return new URLSearchParams({ "form-name": formName, "bot-field": botField, ...fields }).toString();
}
