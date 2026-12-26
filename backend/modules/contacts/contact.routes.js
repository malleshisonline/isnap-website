import { Router } from "express";
import rateLimit from "express-rate-limit";
import validate from "../../middlewares/validate.js";
import { createContact } from "./contact.controller.js";
import { createContactSchema } from "./contact.validation.js";

const router = Router();

// Limit each IP to 10 submissions per 15 minutes
const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many enquiries. Please try again later." },
});

router.post("/", submitLimiter, validate({ body: createContactSchema }), createContact);

export default router;
