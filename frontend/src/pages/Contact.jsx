import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactDetails } from "@/lib/Contact";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const mapQuery = encodeURIComponent(contactDetails.officeAddress);

const fieldClass = "peer rounded-xl border-black/10 bg-white px-4 text-[15px] text-[#0b0b0b] shadow-none placeholder:text-transparent focus-visible:border-lime focus-visible:ring-2 focus-visible:ring-lime/40";
// Floating label: sits inside the empty field and moves up when the field is focused or filled (placeholder=" ").
const floatingLabel = "pointer-events-none absolute left-4 top-2 text-xs font-medium text-muted-foreground transition-all duration-150 motion-reduce:transition-none peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-[#0b0b0b]";
const linkClass = "text-[#0b0b0b] underline-offset-4 hover:underline";

const fields = [
  { id: "name", label: "Name", autoComplete: "name", required: true, maxLength: 120 },
  { id: "email", label: "Email", type: "email", autoComplete: "email", required: true, maxLength: 254 },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel", maxLength: 40 },
  { id: "business", label: "Brand or company", autoComplete: "organization", maxLength: 160 },
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const enquiry = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()]),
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

      setSubmissionStatus("success");
      form.reset();
    } catch {
      setSubmissionStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="bg-white">
      <section aria-labelledby="contact-heading" className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h1 id="contact-heading" className="text-4xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-5xl">
              Let’s talk <span className="text-lime">growth.</span>
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-muted-foreground">Tell us about your brand. We’ll get back to you.</p>

            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="mt-0.5 font-semibold"><a href={`mailto:${contactDetails.email}`} className={linkClass}>{contactDetails.email}</a></dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Phone & WhatsApp</dt>
                <dd className="mt-0.5 font-semibold">
                  <a href={contactDetails.phoneHref} className={linkClass}>{contactDetails.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Office</dt>
                <dd className="mt-0.5 font-semibold text-[#0b0b0b]">Madhapur, Hyderabad</dd>
              </div>
            </dl>
          </div>

          <form onSubmit={submit} aria-label="Contact iSnap" className="rounded-[2rem] border border-black/5 bg-[#f4f5f2] p-5 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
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
              <Textarea id="contact-message" name="message" rows={4} maxLength={3000} placeholder=" " className={`min-h-32 resize-y pb-3 pt-7 ${fieldClass}`} />
              <label htmlFor="contact-message" className={`${floatingLabel} peer-placeholder-shown:top-4`}>How can we help?</label>
            </div>

            <Button type="submit" variant="brand" size="nav" disabled={submitting} className="mt-5 text-white disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Sending..." : "Send enquiry"}
            </Button>
            {submissionStatus === "success" && <p role="status" className="mt-3 text-sm font-medium text-[#0b0b0b]">Thanks. Your enquiry has been submitted.</p>}
            {submissionStatus === "error" && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {API_URL ? "Couldn’t send your enquiry. Please try again or email" : "Online enquiries are not available yet. Please email"}{" "}
                <a className="underline" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a> or call{" "}
                <a className="underline" href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a>.
              </p>
            )}
          </form>
        </div>

        <div className="mx-auto mt-12 max-w-6xl lg:mt-16">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#0b0b0b]">Our office</h2>
              <address className="mt-1 text-sm not-italic leading-6 text-muted-foreground">{contactDetails.officeAddress}</address>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-sm font-semibold text-[#0b0b0b] underline-offset-4 hover:underline"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <iframe
            title="Map of the iSnap office in Madhapur, Hyderabad"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-4 h-72 w-full rounded-[1.5rem] border border-black/10 sm:h-96 sm:rounded-[2rem]"
          />
        </div>
      </section>
    </main>
  );
}
