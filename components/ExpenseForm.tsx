 "use client";

import { useState } from "react";
import { z } from "zod";
import type { ExpenseCategory, Expense } from "@/types/expense";

const categories = [
  "Housing",
  "Transportation",
  "Food",
  "Utilities",
  "Health",
  "Subscriptions",
  "Shopping",
  "Travel",
  "Other"
] as const satisfies readonly ExpenseCategory[];

const schema = z.object({
  label: z.string().min(2, "Add a short label"),
  amount: z.number().positive("Add a valid amount"),
  date: z.string(),
  category: z.enum(categories),
  notes: z.string().optional()
});

interface ExpenseFormProps {
  onSubmit: (expense: Expense) => void;
}

export function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [form, setForm] = useState({
    label: "",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    category: "Other",
    notes: ""
  });
  const [error, setError] = useState<string | null>(null);

  function handleChange<T extends keyof typeof form>(key: T, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function reset() {
    setForm({
      label: "",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      category: "Other",
      notes: ""
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = schema.safeParse({
      label: form.label.trim(),
      amount: Number(form.amount),
      date: form.date,
      category: form.category,
      notes: form.notes.trim()
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid entry");
      return;
    }

    onSubmit({
      id: crypto.randomUUID(),
      ...parsed.data
    });

    reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 rounded-2xl border border-ink-300 bg-white/70 p-4 backdrop-blur"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <label className="text-xs uppercase tracking-wide text-ink-500">
            Label
          </label>
          <input
            value={form.label}
            onChange={(event) => handleChange("label", event.target.value)}
            placeholder="e.g. Coffee"
            className="mt-1 w-full rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm transition focus:border-mint-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-ink-500">
            Amount
          </label>
          <input
            value={form.amount}
            onChange={(event) => handleChange("amount", event.target.value)}
            placeholder="15.00"
            inputMode="decimal"
            className="mt-1 w-full rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm transition focus:border-mint-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-ink-500">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(event) => handleChange("date", event.target.value)}
            className="mt-1 w-full rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm transition focus:border-mint-400 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="sm:w-1/2">
          <label className="text-xs uppercase tracking-wide text-ink-500">
            Category
          </label>
          <select
            value={form.category}
            onChange={(event) => handleChange("category", event.target.value)}
            className="mt-1 w-full rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm transition focus:border-mint-400 focus:outline-none"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:w-1/2">
          <label className="text-xs uppercase tracking-wide text-ink-500">
            Notes
          </label>
          <input
            value={form.notes}
            onChange={(event) => handleChange("notes", event.target.value)}
            placeholder="Optional details"
            className="mt-1 w-full rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm transition focus:border-mint-400 focus:outline-none"
          />
        </div>
      </div>
      {error ? (
        <p className="rounded-lg bg-coral-400/10 px-3 py-2 text-xs text-coral-400">
          {error}
        </p>
      ) : null}
      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-ink-900 px-4 py-2 text-sm font-semibold text-sand-50 transition hover:bg-ink-700"
        >
          Add Expense
        </button>
      </div>
    </form>
  );
}
