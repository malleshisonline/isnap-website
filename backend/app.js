import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";
import contactRoutes from "./modules/contacts/contact.routes.js";
import chatRoutes from "./modules/chat/chat.routes.js";

const app = express();

app.disable("x-powered-by");

// Security headers
app.use(helmet());

// Only allow the frontend origin
app.use(
  cors({
    origin: env.CLIENT_URL.split(",").map((o) => o.trim()),
    credentials: true,
  })
);

// Limit each IP to 100 requests per 15 minutes
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

// Body parsing with size limits
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

app.use("/api/contacts", contactRoutes);
app.use("/api/chat", chatRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
