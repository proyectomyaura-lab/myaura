
"use client";

import * as React from "react";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";

type AuraAccordionItem = {
  title: string;
  content: React.ReactNode;
};

type AuraAccordionProps = {
  items: AuraAccordionItem[];
};

export function AuraAccordion({ items }: AuraAccordionProps) {
  return (
    <Accordion.Root className="w-full">
      {items.map((item, index) => (
        <Accordion.Item
          key={index}
          value={String(index)}
          className="border-b border-border"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold outline-none focus-visible:text-[var(--aura-primary)]">
              <span>{item.title}</span>
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform duration-200 group-data-[panel-open]:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Panel className="pb-5 text-sm leading-relaxed text-[var(--aura-text-muted)]">
            {item.content}
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
