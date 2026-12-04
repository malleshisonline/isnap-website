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