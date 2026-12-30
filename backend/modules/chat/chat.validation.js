import { z } from "zod";

const message = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(2000),
});

export const chatSchema = z.object({
  messages: z
    .array(message)
    .min(1)
    .max(12)
    .refine((list) => list[0]?.role === "user" && list.at(-1)?.role === "user", "Messages must start and end with the visitor")
    .refine((list) => !(list.at(-1)?.content.length > 500), "Message is too long"),
});
