import { Router } from "express";
import rateLimit from "express-rate-limit";
import validate from "../../middlewares/validate.js";
import { authenticateWMT } from "../../middlewares/wmtAuth.js";
import { createContact, getLeadsForWmt } from "./contact.controller.js";
import { createContactSchema, listLeadsSchema } from "./contact.validation.js";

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

// Express answers HEAD with the GET handler, which would mark leads as sent without delivering them
router.head("/", (req, res) => res.sendStatus(405));
router.get("/", authenticateWMT, validate({ query: listLeadsSchema }), getLeadsForWmt);

export default router;
