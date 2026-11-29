import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/site";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Accordion multiple hiddenUntilFound aria-label="Questions" className="border-t border-border-default">
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="border-b border-border-default">
          <AccordionHeader className="m-0">
            <AccordionTrigger className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left text-[17px] font-medium text-fg transition-colors hover:text-accent">
              {item.q}
              <Plus aria-hidden="true" className="size-4 shrink-0 text-fg-subtle" />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            <p className="max-w-[68ch] pb-5 text-[15px] leading-relaxed text-fg-muted">{item.a}</p>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
