import { Check } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";
import { enquiryBlockContent } from "@/lib/data";

export default function EnquiryBlock({
  heading = enquiryBlockContent.heading,
  defaultService = "",
}: {
  heading?: string;
  defaultService?: string;
}) {
  const c = enquiryBlockContent;
  return (
    <section id="enquire" data-navbar-theme="light" className="scroll-mt-24 bg-ivory px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">{c.label}</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-text-dark md:text-4xl">{heading}</h2>
          <ul className="mt-8 space-y-3">
            {c.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-text-dark/80">
                <Check className="mt-0.5 size-4 shrink-0 text-violet" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-text-dark/10 bg-white p-6 shadow-sm md:p-8">
          <ContactForm defaultService={defaultService} submitLabel="Send my enquiry" />
        </div>
      </div>
    </section>
  );
}
