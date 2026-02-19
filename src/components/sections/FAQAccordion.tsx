import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
}

export function FAQAccordion({ items, title }: FAQAccordionProps) {
  return (
    <div className="w-full">
      {title && <h3 className="mb-6">{title}</h3>}
      <Accordion type="single" collapsible className="w-full">
        {items.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-medium text-lg md:text-xl">
              {item.question}
            </AccordionTrigger>
            <AccordionContent>
              <div 
                className="prose prose-lg md:prose-xl max-w-none prose-p:text-lg md:prose-p:text-xl prose-p:leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.answer }}
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
