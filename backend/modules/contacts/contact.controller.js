import { createLead } from "./contact.service.js";

export const createContact = async (req, res) => {
  await createLead(req.validated.body);
  res.status(201).json({ message: "Enquiry submitted" });
};
