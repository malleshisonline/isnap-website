import { z } from "zod";

const required = (label, max) =>
  z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(max);

const optional = (max) =>
  z.string().trim().max(max).optional().transform((value) => value || undefined);

// Keys match the contact form's field names. Unknown keys (e.g. source) are dropped.
export const createContactSchema = z.object({
  name: required("Name", 120),
  phone: required("Phone", 40),
  email: required("Email", 254).pipe(z.email("Enter a valid email")),
  business: optional(160),
  businessType: optional(160),
  referredBy: optional(160),
  message: required("Message", 3000),
});

export const listLeadsSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(100),
});
