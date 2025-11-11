"use client";

import { formatCurrency } from "@/lib/format";
import type { ExpenseCategory } from "@/types/expense";

interface SummaryCardsProps {
  total: number;
  recurring: number;
  average: number;
  byCategory: Record<ExpenseCategory, number>;
}

const accent = ["bg-ink-900 text-sand-50", "bg-white text-ink-900"];

export function SummaryCards({
  total,
  recurring,
  average,
  byCategory
}: SummaryCardsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <article className="rounded-2xl bg-ink-900 p-5 text-sand-50">
        <h2 className="text-xs uppercase tracking-wide text-sand-50/70">
          Total Spend
        </h2>
        <p className="mt-2 text-2xl font-semibold">{formatCurrency(total)}</p>
      </article>
      <article className="rounded-2xl border border-ink-300 bg-white p-5">
        <h2 className="text-xs uppercase tracking-wide text-ink-500">
          Recurring
        </h2>
        <p className="mt-2 text-2xl font-semibold text-ink-900">
          {formatCurrency(recurring)}
        </p>
      </article>
      <article className="rounded-2xl border border-ink-300 bg-white p-5">
        <h2 className="text-xs uppercase tracking-wide text-ink-500">
          Average
        </h2>
        <p className="mt-2 text-2xl font-semibold text-ink-900">
          {formatCurrency(average)}
        </p>
      </article>
      <div className="sm:col-span-3">
        <div className="rounded-2xl border border-ink-300 bg-white p-5">
          <h3 className="text-xs uppercase tracking-wide text-ink-500">
            Category Breakdown
          </h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {Object.entries(byCategory)
              .sort(([, a], [, b]) => b - a)
              .map(([category, value], index) => (
                <div
                  key={category}
                  className={`rounded-xl border border-ink-300 px-4 py-3 text-sm font-medium ${accent[index % accent.length]}`}
                >
                  <span>{category}</span>
                  <span className="ml-2 font-semibold">
                    {formatCurrency(value)}
                  </span>
                </div>
              ))}
            {Object.keys(byCategory).length === 0 ? (
              <p className="col-span-3 text-sm text-ink-500">
                Capture expenses to see category analytics.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
