import { useState } from "react";
import EnquirySuccess from "@/components/layouts/EnquirySuccess";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactDetails } from "@/lib/Contact";
import { useBlogPage } from "@/lib/use-blog-page";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const mapQuery = encodeURIComponent(contactDetails.officeAddress);

const fieldClass = "peer rounded-xl border-black/10 bg-white px-4 text-[15px] text-[#0b0b0b] shadow-none placeholder:text-transparent focus-visible:border-lime focus-visible:ring-2 focus-visible:ring-lime/40";
// Floating label: sits inside the empty field and moves up when the field is focused or filled (placeholder=" ").
const floatingLabel = "pointer-events-none absolute left-4 top-2 text-xs font-medium text-muted-foreground transition-all duration-150 motion-reduce:transition-none peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-[#0b0b0b]";

const cardClass = "rounded-[2rem] border border-lime/40 border-t-4 border-t-lime bg-linear-to-b from-[#f3f9e8] to-[#fbfdf7] p-5 shadow-[0_30px_60px_-45px_rgba(60,90,20,0.5)] sm:p-8";

const fields = [
  { id: "name", label: "Name", autoComplete: "name", required: true, maxLength: 120 },
  { id: "email", label: "Email", type: "email", autoComplete: "email", required: true, maxLength: 254 },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true, maxLength: 40 },
  { id: "business", label: "Brand or company", autoComplete: "organization", maxLength: 160 },
];

const channels = [
  { label: "Email", value: contactDetails.email, href: `mailto:${contactDetails.email}` },
  { label: "Call", value: contactDetails.phoneDisplay, href: contactDetails.phoneHref },
  { label: "WhatsApp", value: "Chat with our team", href: contactDetails.whatsappHref, external: true },
  { label: "Website", value: contactDetails.website, href: contactDetails.websiteHref },
  { label: "Offices", value: contactDetails.offices, href: "#office", wide: true },
];

export default function Contact() {
  useBlogPage(
    "Contact us | iSnap",
    "Contact iSnap in Hyderabad and Siddipet by phone, email, WhatsApp or the enquiry form to discuss selling your products online.",
  );
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [sentName, setSentName] = useState("");

  async function submit(event) {
    event.preventDefault();
    const enquiry = Object.fromEntries(
      [...new FormData(event.currentTarget).entries()].map(([key, value]) => [key, String(value).trim()]),
    );

    setSubmissionStatus("");
    if (!API_URL) {
      setSubmissionStatus("error");
      return;
    }
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });

      if (!response.ok) {
        throw new Error(`Enquiry submission failed with status ${response.status}`);
      }

      setSentName(enquiry.name);
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_55%_60%_at_25%_20%,rgba(171,227,89,0.28),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] [background-image:linear-gradient(to_right,rgba(11,11,11,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_55%_at_30%_25%,black,transparent)]"
      />

      <section aria-labelledby="contact-heading" className="relative px-5 py-12 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="inline-flex rounded-full border border-lime bg-lime-50 px-4 py-1.5 text-xs font-semibold text-[#0b0b0b]">Contact us</p>
            <h1 id="contact-heading" className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-[#0b0b0b] sm:text-5xl lg:text-6xl">
              Let’s talk <span className="text-lime">growth.</span>
            </h1>
            <p className="mt-4 max-w-sm text-[15px] leading-7 text-muted-foreground">Tell us about your brand. We’ll get back to you.</p>

            <ul className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {channels.map(({ label, value, href, external, wide }) => (
                <li key={label} className={wide ? "min-[420px]:col-span-2" : undefined}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex h-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-black/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                  >
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">{label}</span>
                      <span className="mt-0.5 block break-all text-sm font-semibold text-[#0b0b0b]">{value}</span>
                    </span>
                    <span aria-hidden="true" className="h-8 w-1 shrink-0 rounded-full bg-lime/40" />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {submissionStatus === "success" ? (
            <EnquirySuccess name={sentName} onReset={() => setSubmissionStatus("")} className={`${cardClass} min-h-[24rem] lg:min-h-[29rem]`} />
          ) : (
            <form onSubmit={submit} aria-labelledby="form-heading" className={cardClass}>
              <h2 id="form-heading" className="text-xl font-bold tracking-tight text-[#0b0b0b] sm:text-2xl">Send us an enquiry</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {fields.map(({ id, label, type = "text", required, ...rest }) => (
                  <div key={id} className="relative">
                    <Input id={`contact-${id}`} name={id} type={type} required={required} placeholder=" " className={`h-14 pb-1.5 pt-6 ${fieldClass}`} {...rest} />
                    <label htmlFor={`contact-${id}`} className={`${floatingLabel} peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2`}>
                      {label}{required && <span aria-hidden="true"> *</span>}
                    </label>
                  </div>
                ))}
              </div>
              <div className="relative mt-3 sm:mt-4">
                <Textarea id="contact-message" name="message" required rows={4} maxLength={3000} placeholder=" " className={`min-h-32 resize-y pb-3 pt-7 ${fieldClass}`} />
                <label htmlFor="contact-message" className={`${floatingLabel} peer-placeholder-shown:top-4`}>How can we help?<span aria-hidden="true"> *</span></label>
              </div>
              <Button type="submit" variant="brand" size="nav" disabled={submitting} className="mt-5 text-white disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Sending..." : "Send enquiry"}
              </Button>
              {submissionStatus === "error" && (
                <p role="alert" className="mt-3 text-sm text-destructive">
                  {API_URL ? "Couldn’t send your enquiry. Please try again or email" : "Online enquiries are not available yet. Please email"}{" "}
                  <a className="font-semibold" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a> or call{" "}
                  <a className="font-semibold" href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a>.
                </p>
              )}
            </form>
          )}
        </div>

        <div id="office" className="relative mx-auto mt-14 max-w-6xl scroll-mt-24 overflow-hidden rounded-[1.5rem] border border-black/10 sm:rounded-[2rem] lg:mt-20">
          <iframe
            title="Map of the iSnap office in Madhapur, Hyderabad"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-72 w-full sm:h-[26rem]"
          />
          <div className="border-t border-black/10 bg-white p-5 sm:absolute sm:bottom-5 sm:left-5 sm:max-w-sm sm:rounded-2xl sm:border-0 sm:shadow-[0_20px_40px_-20px_rgba(11,11,11,0.45)] sm:ring-1 sm:ring-black/5">
            <h2 className="text-lg font-bold tracking-tight text-[#0b0b0b]">Our office</h2>
            <p className="mt-1 text-sm font-semibold text-[#0b0b0b]">{contactDetails.company}</p>
            <address className="mt-1 text-sm not-italic leading-6 text-muted-foreground">{contactDetails.officeAddress}</address>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">We also work from Siddipet, Telangana.</p>
            <Button asChild variant="outline" size="nav" className="mt-4">
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">
                Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
