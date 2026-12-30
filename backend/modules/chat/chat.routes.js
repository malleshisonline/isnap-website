import { Router } from "express";
import rateLimit from "express-rate-limit";
import validate from "../../middlewares/validate.js";
import { createReply } from "./chat.controller.js";
import { chatSchema } from "./chat.validation.js";

const router = Router();

// Limit each IP to 20 messages per 15 minutes
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many messages. Please try again later." },
});

router.post("/", chatLimiter, validate({ body: chatSchema }), createReply);

export default router;
