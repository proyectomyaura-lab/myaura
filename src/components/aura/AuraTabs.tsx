
"use client";

import * as React from "react";
import { Tabs } from "@base-ui/react/tabs";

type AuraTab = {
  value: string;
  label: string;
  content?: React.ReactNode;
  disabled?: boolean;
};

type AuraTabsProps = {
  items: AuraTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function AuraTabs({
  items,
  value,
  defaultValue,
  onValueChange,
  className = "",
}: AuraTabsProps) {
  const hasContent = items.some((item) => item.content !== undefined);

  return (
    <Tabs.Root
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={onValueChange}
      className={className}
    >
      <Tabs.List className="flex gap-1 rounded-xl bg-[var(--aura-surface)] p-1">
        {items.map((item) => (
          <Tabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-[var(--aura-text-muted)] transition-colors hover:text-foreground data-active:bg-background data-active:text-foreground data-active:shadow-sm focus-visible:outline-2 focus-visible:outline-[var(--aura-focus)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {item.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {hasContent &&
        items.map((item) => (
          <Tabs.Panel
            key={item.value}
            value={item.value}
            className="pt-6 outline-none"
          >
            {item.content}
          </Tabs.Panel>
        ))}
    </Tabs.Root>
  );
}
