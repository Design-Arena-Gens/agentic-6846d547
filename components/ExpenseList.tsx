"use client";

import { formatCurrency, formatDate } from "@/lib/format";
import type { Expense } from "@/types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-300 bg-white/40 p-8 text-center text-sm text-ink-500">
        No expenses yet. Capture your first purchase above.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {expenses.map((expense) => (
        <article
          key={expense.id}
          className="group flex items-start justify-between rounded-2xl border border-ink-300 bg-white/70 p-4 backdrop-blur transition hover:border-ink-500"
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink-900">
                {expense.label}
              </span>
              <span className="rounded-full bg-mint-300/20 px-2 py-0.5 text-xs text-mint-400">
                {expense.category}
              </span>
            </div>
            {expense.notes ? (
              <p className="text-xs text-ink-500">{expense.notes}</p>
            ) : null}
            <span className="text-xs text-ink-500">{formatDate(expense.date)}</span>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-sm font-semibold text-ink-900">
              {formatCurrency(expense.amount)}
            </span>
            <button
              type="button"
              onClick={() => onDelete(expense.id)}
              className="text-xs text-ink-500 opacity-0 transition hover:text-coral-400 group-hover:opacity-100"
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
