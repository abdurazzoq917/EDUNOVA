export type FormStatus = "idle" | "error" | "success";

export interface FormState {
  status: FormStatus;
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Non-secret values echoed back so a failed submit keeps the user's input. */
  values?: Record<string, string>;
}

export const initialFormState: FormState = { status: "idle" };

/** Only same-origin absolute paths are accepted as post-login destinations. */
export function safeNext(value: FormDataEntryValue | null, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }
  return trimmed;
}

export function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}
