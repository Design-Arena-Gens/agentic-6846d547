"use client";

import type { ExpenseCategory } from "@/types/expense";

interface ExpenseControlsProps {
  category: ExpenseCategory | "All";
  onCategoryChange: (value: ExpenseCategory | "All") => void;
  search: string;
  onSearchChange: (value: string) => void;
  month: string;
  onMonthChange: (value: string) => void;
}

const categories: (ExpenseCategory | "All")[] = [
  "All",
  "Housing",
  "Transportation",
  "Food",
  "Utilities",
  "Health",
  "Subscriptions",
  "Shopping",
  "Travel",
  "Other"
];

export function ExpenseControls({
  category,
  onCategoryChange,
  search,
  onSearchChange,
  month,
  onMonthChange
}: ExpenseControlsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-ink-300 bg-white/70 p-4 backdrop-blur sm:flex-row sm:items-center">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative flex-1">
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search expenses"
            className="w-full rounded-xl border border-ink-300 bg-white px-3 py-2 pl-10 text-sm focus:border-mint-400 focus:outline-none"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-ink-500">
            ⌕
          </span>
        </div>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value as any)}
          className="w-40 rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm focus:border-mint-400 focus:outline-none"
        >
          {categories.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <input
        type="month"
        value={month}
        onChange={(event) => onMonthChange(event.target.value)}
        className="rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm focus:border-mint-400 focus:outline-none"
      />
    </div>
  );
}
