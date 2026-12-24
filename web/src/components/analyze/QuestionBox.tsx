"use client";

import { forwardRef, useId, type FormEvent } from "react";
import { ArrowRight, Loader2, Search, X } from "lucide-react";

export const EXAMPLE_QUERIES = [
  { label: "Compare Medicaid vs Medicare on RPM", question: "Compare Medicaid and Medicare spending on remote patient monitoring codes" },
  { label: "Most expensive drugs", question: "What are the most expensive drugs in Medicare Part D?" },
  { label: "Obesity trends", question: "How has obesity prevalence changed over the past decade?" },
  { label: "Top billing NPIs across programs", question: "Which NPIs bill the most across Medicare Part B and Part D?" },
  { label: "Hospital hip replacement costs", question: "What does a hip replacement cost at different hospitals?" },
  { label: "Cardiologists by state", question: "How many cardiologists are in each state?" },
];

interface QuestionBoxProps {
  value: string;
  onChange: (value: string) => void;
  // Called with a non-empty question. An empty submit just focuses the input.
  onSubmit: () => void;
  label?: string;
  placeholder?: string;
  submitLabel?: string;
  // "busy": the submit button shows a spinner (the home page, while /analyze loads).
  // "running": an analysis is in progress; the input locks and the button becomes Cancel.
  state?: "idle" | "busy" | "running";
  onCancel?: () => void;
  centered?: boolean;
}

// The one place a question is typed: the home page hero and /analyze.
export const QuestionBox = forwardRef<HTMLInputElement, QuestionBoxProps>(function QuestionBox(
  { value, onChange, onSubmit, label, placeholder = "e.g. How has obesity prevalence changed since 2014?", submitLabel = "Ask", state = "idle", onCancel, centered },
  ref,
) {
  const id = useId();
  const locked = state !== "idle";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked) return;
    if (!value.trim()) {
      e.currentTarget.querySelector("input")?.focus();
      return;
    }
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} role="search">
      {label && (
        <label htmlFor={id} className={`block text-[0.6875rem] font-bold tracking-[0.14em] uppercase text-accent mb-3 ${centered ? "text-center" : ""}`}>
          {label}
        </label>
      )}
      <div className="flex items-stretch bg-surface border-2 border-foreground rounded-sm shadow-[0_2px_10px_var(--warm-shadow-lg)] transition-shadow focus-within:border-accent focus-within:shadow-[0_0_0_4px_rgba(185,28,28,0.14)]">
        <Search className="w-5 h-5 text-muted shrink-0 self-center ml-3 sm:ml-4" aria-hidden />
        <input
          ref={ref}
          id={id}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={locked}
          maxLength={1000}
          aria-label={label ? undefined : placeholder}
          className="flex-1 min-w-0 bg-transparent border-none outline-none font-sans text-base sm:text-[1.0625rem] text-foreground placeholder:text-muted placeholder:italic px-3 py-3.5 sm:py-4 disabled:opacity-70"
        />
        {state === "running" && onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 flex items-center gap-2 px-4 sm:px-6 text-sm font-semibold uppercase tracking-wider text-accent border-l-2 border-foreground hover:bg-red-50 transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        ) : (
          <button
            type="submit"
            disabled={locked}
            className="shrink-0 flex items-center gap-2 px-4 sm:px-6 text-sm font-semibold uppercase tracking-wider text-white bg-accent hover:bg-accent-hover transition-colors disabled:cursor-wait"
          >
            {submitLabel}
            {locked ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        )}
      </div>
    </form>
  );
});

// Suggested questions, shown under the box. Picking one fills the box so it
// can be edited before it's asked.
export function ExampleQuestions({ onPick, centered }: { onPick: (question: string) => void; centered?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}>
      <span className="text-xs font-semibold tracking-[0.08em] uppercase text-muted mr-1">Try</span>
      {EXAMPLE_QUERIES.map((eq) => (
        <button
          key={eq.label}
          type="button"
          onClick={() => onPick(eq.question)}
          title={eq.question}
          className="px-3 py-1.5 rounded-sm text-xs font-medium text-teal hover:text-teal-hover bg-surface border border-rule hover:border-teal transition-colors"
        >
          {eq.label}
        </button>
      ))}
    </div>
  );
}
