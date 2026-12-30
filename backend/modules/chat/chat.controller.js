import { answerVisitor } from "./chat.service.js";

export const createReply = async (req, res) => {
  const reply = await answerVisitor(req.validated.body.messages);
  res.set("Cache-Control", "no-store").json({ reply });
};
