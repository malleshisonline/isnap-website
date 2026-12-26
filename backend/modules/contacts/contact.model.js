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
  },
  { timestamps: true, collection: "leads" }
);

export default mongoose.model("Lead", leadSchema);
