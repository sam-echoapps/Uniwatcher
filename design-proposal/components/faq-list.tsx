"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale } from "@/components/locale-provider";

export function FaqList() {
  const { t } = useLocale();

  return (
    <Accordion type="single" collapsible className="border-t border-line">
      {t.faq.items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger className="min-h-11 items-center py-3 text-base font-semibold">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-mute">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
