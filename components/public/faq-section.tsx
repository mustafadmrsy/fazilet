import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { faqs } from "@/db/schema";

type Faq = typeof faqs.$inferSelect;

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  const mid = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, mid), faqs.slice(mid)];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="mb-6 text-center font-serif-display text-2xl font-bold text-ink-900 sm:text-3xl">
        Sıkça Sorulan Sorular
      </h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {columns.map((col, i) => (
          <Accordion key={i} type="single" collapsible className="flex flex-col gap-3">
            {col.map((faq) => (
              <AccordionItem key={faq.id} value={String(faq.id)}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ))}
      </div>
    </section>
  );
}
