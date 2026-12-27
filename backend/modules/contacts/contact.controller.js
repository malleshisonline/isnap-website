import { createLead, releaseWmtBatch, takeLeadsForWmt } from "./contact.service.js";

export const createContact = async (req, res) => {
  await createLead(req.validated.body);
  res.status(201).json({ message: "Enquiry submitted" });
};

export const getLeadsForWmt = async (req, res) => {
  const { batch, leads, hasMore } = await takeLeadsForWmt(req.validated.query.limit);

  // If WMT disconnects before the reply is sent, put the leads back for the next call.
  const release = () =>
    releaseWmtBatch(batch).catch((error) => console.error(`WMT batch ${batch} not released: ${error.message}`));

  if (res.closed || req.socket.destroyed) return release();
  res.once("close", () => {
    if (!res.writableFinished) release();
  });

  res.set("Cache-Control", "no-store").json({ success: true, count: leads.length, hasMore, leads });
};
