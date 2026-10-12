"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  EMPTY_FIELDS,
  FIELD_ORDER,
  encodeSubmission,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from "./validate";

export type ContactStatus = "idle" | "submitting" | "success" | "error";

// Static detection form lives at public/__forms.html; posting to it keeps Netlify Forms working on a static export.
export const FORMS_ENDPOINT = "/__forms.html";

export function useContactForm(formName: string) {
  const [fields, setFields] = useState<ContactFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [botField, setBotField] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const field = (name: keyof ContactFields) => {
    const id = `contact-${name}`;
    const error = errors[name];
    return {
      id,
      name,
      value: fields[name],
      error,
      errorId: `${id}-error`,
      inputProps: {
        id,
        name,
        value: fields[name],
        required: name !== "company",
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
        onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const value = e.target.value;
          setFields((f) => ({ ...f, [name]: value }));
          if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
        },
      },
    };
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(fields);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeSubmission(formName, fields, botField),
      });
      if (!res.ok) throw new Error(`Form POST failed with ${res.status}`);
      setStatus("success");
      setFields(EMPTY_FIELDS);
    } catch {
      // Fields are deliberately kept so the visitor never loses their message.
      setStatus("error");
    }
  };

  return {
    status,
    submitting: status === "submitting",
    submitLabel: status === "submitting" ? "Sending…" : status === "error" ? "Try again" : "Send message",
    field,
    reset: () => setStatus("idle"),
    formProps: {
      ref: formRef,
      name: formName,
      method: "POST",
      noValidate: true,
      onSubmit,
      "aria-describedby": status === "error" ? "contact-error" : undefined,
    },
    errorId: "contact-error",
    honeypotProps: {
      name: "bot-field",
      tabIndex: -1,
      autoComplete: "off",
      value: botField,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setBotField(e.target.value),
    },
  };
}
