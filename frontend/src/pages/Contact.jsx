import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import warehouse from "@/assets/global-fulfilment.jpg";
import { contactInterests } from "@/lib/Contact";

const sellerEnquiryWebhook = "https://yogieshwar.app.n8n.cloud/webhook/isnap-seller-enquiry";
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65 },
};

export default function Contact() {
  const [interests, setInterests] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const enquiry = Object.fromEntries(formData.entries());

    setSubmitting(true);
    setSubmissionStatus("");

    try {
      const response = await fetch(sellerEnquiryWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...enquiry,
          interests,
        }),
      });

      if (!response.ok) {
        throw new Error(`Enquiry submission failed with status ${response.status}`);
      }

      setSubmissionStatus("success");
      form.reset();
      setInterests([]);
    } catch (error) {
      setSubmissionStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-20" aria-labelledby="contact-heading">
          <motion.div {...reveal} className="min-w-0">
            <p className="text-sm font-semibold text-link">Company · Contact</p>
            <h1 id="contact-heading" className="mt-6 max-w-lg font-display text-5xl font-bold leading-[1.08] sm:text-6xl">Let’s put your shop on every <span className="text-link">screen.</span></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">Tell us about your products and goals. Let’s plan your next step.</p>
            <motion.figure {...reveal} className="relative mt-9 overflow-hidden rounded-md">
              <img src={warehouse} alt="Products packed and ready for dispatch in a fulfilment warehouse" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-ink/90 px-5 py-4 text-sm font-medium text-ink-foreground">From your business to the world.</figcaption>
            </motion.figure>
          </motion.div>

          <motion.form {...reveal} onSubmit={submit} className="min-w-0 rounded-md border border-border bg-card p-5 sm:p-8" aria-label="Contact iSnap">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="contact-name" className="mb-2 block text-sm text-muted-foreground">Name <span aria-hidden="true">*</span></label><Input id="contact-name" name="name" autoComplete="name" required maxLength={120} className="h-12 bg-background" /></div>
              <div><label htmlFor="contact-email" className="mb-2 block text-sm text-muted-foreground">Email <span aria-hidden="true">*</span></label><Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className="h-12 bg-background" /></div>
              <div><label htmlFor="contact-phone" className="mb-2 block text-sm text-muted-foreground">Phone</label><Input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="h-12 bg-background" /></div>
              <div><label htmlFor="contact-business" className="mb-2 block text-sm text-muted-foreground">Business name</label><Input id="contact-business" name="business" autoComplete="organization" maxLength={160} className="h-12 bg-background" /></div>
            </div>
            <fieldset className="mt-6">
              <legend className="mb-3 text-sm text-muted-foreground">I’m interested in</legend>
              <div className="flex flex-wrap gap-2">
                {contactInterests.map((interest) => {
                  const selected = interests.includes(interest);
                  return <Button key={interest} type="button" variant="outline" aria-pressed={selected} onClick={() => setInterests((current) => selected ? current.filter((item) => item !== interest) : [...current, interest])} className={`h-auto min-h-10 whitespace-normal rounded-full px-4 py-2 text-left text-sm shadow-none ${selected ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "bg-background"}`}>{selected && <Check aria-hidden="true" />}{interest}</Button>;
                })}
              </div>
            </fieldset>
            <label htmlFor="contact-message" className="mb-2 mt-6 block text-sm text-muted-foreground">Message</label>
            <Textarea id="contact-message" name="message" rows={5} maxLength={3000} className="min-h-36 resize-y bg-background" />
            <Button type="submit" size="lg" disabled={submitting} className="mt-6 h-12 w-full bg-lime font-bold text-lime-foreground hover:bg-lime/85 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Sending..." : "Start selling"} {!submitting && <ArrowRight aria-hidden="true" />}</Button>
            {submissionStatus === "success" && <p role="status" className="mt-3 text-sm text-link">Thanks for reaching out. Your enquiry has been submitted.</p>}
            {submissionStatus === "error" && <p role="alert" className="mt-3 text-sm text-destructive">We couldn’t submit your enquiry. Please try again or email <a className="underline" href="mailto:support@isnap.in">support@isnap.in</a>.</p>}
          </motion.form>
        </section>

        <section className="border-t border-border bg-secondary px-5 py-12 sm:px-6 sm:py-16" aria-labelledby="office-heading">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal}><p className="text-sm font-semibold text-link">Get in touch</p><h2 id="office-heading" className="mt-2 font-display text-3xl font-bold">iSnap Online Pvt Ltd</h2></motion.div>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <motion.div {...reveal} className="flex items-start gap-4"><MapPin className="mt-1 size-6 shrink-0 text-link" aria-hidden="true" /><div><h3 className="text-base font-semibold">Our office</h3><address className="mt-2 text-sm not-italic leading-6 text-muted-foreground">HiTech City, Plot no. 90/3, Phase 3,<br />Kavurihills, Madhapur, Hyderabad,<br />Telangana 500081</address></div></motion.div>
              <motion.div {...reveal} className="flex items-start gap-4"><Phone className="mt-1 size-6 shrink-0 text-link" aria-hidden="true" /><div><h3 className="text-base font-semibold">Call us</h3><a href="tel:+919052640916" className="mt-2 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-link hover:underline">+91 90526 40916</a></div></motion.div>
              <motion.div {...reveal} className="flex items-start gap-4"><Mail className="mt-1 size-6 shrink-0 text-link" aria-hidden="true" /><div className="min-w-0"><h3 className="text-base font-semibold">Email us</h3><a href="mailto:support@isnap.in" className="mt-2 inline-block break-all text-sm text-muted-foreground underline-offset-4 hover:text-link hover:underline">support@isnap.in</a></div></motion.div>
            </div>
          </div>
        </section>
      </main>

    </MotionConfig>
  );
}