import crypto from "crypto";
import mongoose from "mongoose";
import Lead from "./contact.model.js";

export const createLead = ({ name, phone, email, business, businessType, referredBy, message }) =>
  Lead.create({
    customerName: name,
    phone,
    email,
    businessName: business,
    businessType,
    referredBy,
    details: message,
  });

const toWmtLead = (lead) => ({
  id: lead._id,
  customerName: lead.customerName,
  phone: lead.phone,
  email: lead.email,
  businessName: lead.businessName ?? "",
  businessType: lead.businessType ?? "",
  source: lead.source,
  referredBy: lead.referredBy ?? "",
  details: lead.details,
  createdAt: lead.createdAt,
});

export const releaseWmtBatch = (batch) =>
  Lead.updateMany({ wmtBatch: batch }, { $unset: { wmtSentAt: 1, wmtBatch: 1 } }, { timestamps: false });

// Takes the oldest unsent leads and marks them as sent, so the next call only gets newer ones.
export const takeLeadsForWmt = async (limit) => {
  const batch = crypto.randomUUID();
  const unsent = await Lead.find({ wmtSentAt: null }).sort({ _id: 1 }).limit(limit).select("_id").lean();

  try {
    // The wmtSentAt check stops two calls at the same moment from taking the same lead.
    await Lead.updateMany(
      { _id: mongoose.trusted({ $in: unsent.map((lead) => lead._id) }), wmtSentAt: null },
      { wmtSentAt: new Date(), wmtBatch: batch },
      { timestamps: false }
    );
    const leads = await Lead.find({ wmtBatch: batch }).sort({ _id: 1 }).lean();
    const hasMore = Boolean(await Lead.exists({ wmtSentAt: null }));
    return { batch, leads: leads.map(toWmtLead), hasMore };
  } catch (error) {
    await releaseWmtBatch(batch).catch(() => {});
    throw error;
  }
};
