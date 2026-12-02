import { normalizePhoneE164 } from "../phone";
import type { ContactDetailedFormValues } from "./schema";

export type ContactDetailedApiPayload = {
  category: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  message: string;
};

export function buildContactDetailedPayload(
  values: ContactDetailedFormValues
): ContactDetailedApiPayload {
  return {
    category: "General inquiry",
    firstName: values.firstName.trim(),
    lastName: "nil",
    email: values.email.trim(),
    phone: normalizePhoneE164(values.phone),
    companyName: "nil",
    message: values.message.trim()
  };
}
