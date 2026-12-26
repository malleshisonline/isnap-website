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
