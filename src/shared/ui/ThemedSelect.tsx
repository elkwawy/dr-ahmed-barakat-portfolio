"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useDismiss } from "@/shared/hooks/useDismiss";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface ThemedSelectProps<T extends string> {
  id: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
}

export function ThemedSelect<T extends string>({ id, value, options, onChange }: ThemedSelectProps<T>) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = options.find((option) => option.value === value) ?? options[0];

  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(rootRef, isOpen, close);

  const open = () => {
    setActiveIndex(Math.max(options.findIndex((option) => option.value === value), 0));
    setIsOpen(true);
  };

  const choose = (next: T) => {
    onChange(next);
    setIsOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) return open();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + step + options.length) % options.length);
    } else if ((event.key === "Enter" || event.key === " ") && isOpen) {
      event.preventDefault();
      choose(options[activeIndex].value);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={isOpen ? `${listId}-${activeIndex}` : undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={onKeyDown}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-bg-primary/80 px-4 py-3 text-start text-sm text-text-primary transition-colors cursor-pointer focus:outline-none focus-visible:border-accent-teal ${
          isOpen ? "border-accent-teal shadow-[0_0_0_3px_rgba(45,212,191,0.12)]" : "border-border-subtle hover:border-border-accent"
        }`}
      >
        <span className="truncate font-semibold">{selected.label}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-accent-teal transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border-accent/60 bg-bg-elevated/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onPointerEnter={() => setActiveIndex(index)}
                  onClick={() => choose(option.value)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    index === activeIndex ? "bg-accent-teal/10" : ""
                  } ${isSelected ? "text-accent-teal" : "text-text-primary"}`}
                >
                  <span className="flex flex-col">
                    <span className="font-semibold">{option.label}</span>
                    {option.hint && <span className="text-xs text-text-muted">{option.hint}</span>}
                  </span>
                  {isSelected && <Check className="h-4 w-4 shrink-0" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
