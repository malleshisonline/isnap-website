import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    businessName: { type: String, trim: true },
    businessType: { type: String, trim: true },
    source: { type: String, enum: ["website"], default: "website", immutable: true },
    referredBy: { type: String, trim: true },
    details: { type: String, required: true, trim: true },
    // Set when the lead is sent to WMT, so it is not sent again. wmtBatch identifies the call that took it.
    wmtSentAt: { type: Date },
    wmtBatch: { type: String },
  },
  { timestamps: true, collection: "leads" }
);

leadSchema.index({ wmtSentAt: 1, _id: 1 });
leadSchema.index({ wmtBatch: 1 }, { sparse: true });

export default mongoose.model("Lead", leadSchema);
