export const contactDetails = {
  email: "support@isnap.in",
  phoneDisplay: "+91 90526 40916",
  phoneHref: "tel:+919052640916",
  whatsappHref: "https://wa.me/919052640916",
  linkedinHref: "https://www.linkedin.com/company/isnap-online-private-limited/",
  company: "iSnap Online Pvt Ltd",
  officeAddress: "HiTech City, Plot no. 90/3, Phase 3, Kavurihills, Madhapur, Hyderabad, Telangana 500081",
};

export const contactInterests = [
  "Marketplace launch",
  "Catalogue & listing",
  "D2C website",
  "Digital marketing",
  "Logistics",
  "Not sure yet",
] ;

export function contactEmailDraft(data, interests) {
  const value = (key) => String(data.get(key) ?? "").trim();
  const body = [
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    `Phone: ${value("phone")}`,
    `Business name: ${value("business")}`,
    `Interested in: ${interests.join(", ") || "Not specified"}`,
    "",
    value("message"),
  ].join("\n");
  return `mailto:support@isnap.in?subject=${encodeURIComponent("Growth enquiry from " + value("name"))}&body=${encodeURIComponent(body)}`;
}