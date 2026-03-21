import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do you match tutors?",
    a: "We use learning diagnostics and goals to pair students with the right tutor profile.",
  },
  {
    q: "Can we change tutors?",
    a: "Yes. If the fit is not perfect, we match you with another tutor quickly.",
  },
  {
    q: "Do you offer online and in-person sessions?",
    a: "We offer online tutoring everywhere and in-person intensives in select regions.",
  },
  {
    q: "How does progress reporting work?",
    a: "Families receive session summaries plus weekly progress insights.",
  },
];

export function FAQ() {
  return (
    <section className="section-shell">
      <div className="mt-16">
        <h2 className="text-3xl font-semibold">Frequently asked questions</h2>
        <p className="mt-2 text-sm text-slate-600">Quick answers to common questions.</p>
      </div>
      <Accordion type="single" collapsible className="mt-8 space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.q} value={`faq-${index}`} className="rounded-2xl border bg-white/80 px-4">
            <AccordionTrigger className="text-left text-sm font-semibold">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-slate-600">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
