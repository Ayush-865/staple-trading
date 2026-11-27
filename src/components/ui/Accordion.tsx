import * as RadixAccordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { FAQ } from '@/content/faqs';

interface AccordionProps {
  items: FAQ[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const reduced = useReducedMotion();

  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      className={cn('divide-y divide-[var(--color-border)]', className)}
    >
      {items.map((item, i) => (
        <RadixAccordion.Item key={i} value={String(i)}>
          <RadixAccordion.Header>
            <RadixAccordion.Trigger className="w-full flex items-center justify-between gap-4 py-5 text-left font-semibold text-[var(--color-text)] hover:text-[var(--color-brand)] transition-colors group">
              <span className="text-base md:text-lg">{item.question}</span>
              <ChevronDown
                size={20}
                className="shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 group-data-[state=open]:rotate-180"
              />
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content
            className="overflow-hidden"
            asChild
          >
            <motion.div
              initial={false}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="pb-5 text-[var(--color-text-muted)] leading-relaxed text-sm md:text-base">
                {item.answer}
              </p>
            </motion.div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
