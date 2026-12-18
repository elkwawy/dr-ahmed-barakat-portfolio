"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useDismiss } from "@/shared/hooks/useDismiss";
import { buildMonthGrid, fromIsoDate, getWeekdayLabels, startOfDay, toIsoDate } from "@/shared/lib/calendar";

interface DatePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  locale: string;
  placeholder: string;
}

/** Themed date picker; `value` is an ISO `YYYY-MM-DD` string, past days are disabled. */
export function DatePicker({ id, value, onChange, locale, placeholder }: DatePickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const selected = fromIsoDate(value);
  const today = useMemo(() => startOfDay(new Date()), []);
  const [view, setView] = useState(() => {
    const base = selected ?? today;
    return { year: base.getFullYear(), month: base.getMonth() };
  });

  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(rootRef, isOpen, close);

  const cells = useMemo(() => buildMonthGrid(view.year, view.month), [view]);
  const weekdays = useMemo(() => getWeekdayLabels(locale), [locale]);
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(
    new Date(view.year, view.month, 1)
  );
  const valueLabel = selected
    ? new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }).format(selected)
    : placeholder;
  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth();

  const shiftMonth = (step: number) =>
    setView(({ year, month }) => {
      const next = new Date(year, month + step, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const navButton =
    "flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-accent-teal/10 hover:text-accent-teal disabled:opacity-30 disabled:pointer-events-none cursor-pointer";

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-bg-primary/80 px-4 py-3 text-start text-sm transition-colors cursor-pointer focus:outline-none focus-visible:border-accent-teal ${
          isOpen ? "border-accent-teal shadow-[0_0_0_3px_rgba(45,212,191,0.12)]" : "border-border-subtle hover:border-border-accent"
        } ${selected ? "text-text-primary" : "text-text-muted"}`}
      >
        <span className="truncate">{valueLabel}</span>
        <CalendarDays className="h-4 w-4 shrink-0 text-accent-teal" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute end-0 top-full z-30 mt-2 w-[min(320px,calc(100vw-3rem))] rounded-2xl border border-border-accent/60 bg-bg-elevated/95 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <button type="button" aria-label="Previous month" disabled={isCurrentMonth} onClick={() => shiftMonth(-1)} className={navButton}>
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <span className="text-sm font-bold text-text-primary">{monthLabel}</span>
              <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className={navButton}>
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {weekdays.map((day) => (
                <span key={day} className="pb-1 text-[11px] font-semibold text-text-muted">{day}</span>
              ))}
              {cells.map((date, index) => {
                if (!date) return <span key={`empty-${index}`} />;
                const iso = toIsoDate(date);
                const isSelected = iso === value;
                const isToday = date.getTime() === today.getTime();
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={date < today}
                    aria-pressed={isSelected}
                    onClick={() => {
                      onChange(iso);
                      close();
                    }}
                    className={`flex aspect-square items-center justify-center rounded-lg text-sm transition-colors cursor-pointer disabled:cursor-not-allowed disabled:text-text-muted/40 ${
                      isSelected
                        ? "bg-accent-teal font-bold text-bg-primary shadow-[0_0_18px_rgba(45,212,191,0.35)]"
                        : `text-text-primary hover:bg-accent-teal/12 hover:text-accent-teal ${isToday ? "ring-1 ring-accent-teal/60" : ""}`
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
