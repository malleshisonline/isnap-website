import { Plus } from "lucide-react";

const questions = [
  { q: "What does isnap cost?", a: "Pricing depends on your catalogue, channels and the work you need. After a free consultation, we scope the services and explain the fees before you decide." },
  { q: "Do I need GST to sell online?", a: "Many marketplaces and product categories require GST registration, but requirements can vary by category and channel. We review your products and documents, then tell you what applies before registration." },
  { q: "How long does it take to go live?", a: "The timeline depends on document verification, marketplace approvals and catalogue readiness. We share a channel-by-channel plan after reviewing your details, without promising an arbitrary launch date." },
  { q: "Which marketplaces can you manage?", a: "We support Amazon, Flipkart, Meesho, Myntra, JioMart, Blinkit, Zepto, international channels and your own D2C website. The right mix depends on your products and operations." },
  { q: "Who controls my seller account?", a: "Your business remains the account owner. Accounts use your business details and settlement information; isnap receives only the operational access needed to provide the agreed services." },
  { q: "How does reporting work?", a: "We bring sales, orders, advertising, inventory and returns into regular reviews. You see what sold, what was spent, what needs attention and what we recommend next." },
];

export function FAQ() {
  return (
    <section className="px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-sm font-semibold text-link">Questions, answered</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">Before you hand over the keys.</h2>
          <p className="mt-5 max-w-sm leading-7 text-muted-foreground">Clear expectations about accounts, costs, approvals and reporting.</p>
        </div>
        <div className="border-t border-border">
          {questions.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold marker:hidden">
                {item.q}
                <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-7 leading-7 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
