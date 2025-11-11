"use client";

import { ExpenseControls } from "@/components/ExpenseControls";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { SummaryCards } from "@/components/SummaryCards";
import { useExpenseStore } from "@/lib/useExpenseStore";

export default function Home() {
  const {
    expenses,
    rawExpenses,
    totals,
    categoryFilter,
    setCategoryFilter,
    search,
    setSearch,
    month,
    setMonth,
    addExpense,
    deleteExpense
  } = useExpenseStore();

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.35em] text-ink-500">
          Expense Dashboard
        </p>
        <h1 className="text-4xl font-semibold text-ink-900">
          Keep your spending in focus.
        </h1>
        <p className="text-sm text-ink-500">
          Capture purchases, watch recurring costs, and stay mindful about where
          money moves.
        </p>
      </header>

      <ExpenseForm onSubmit={addExpense} />

      <SummaryCards
        total={totals.total}
        recurring={totals.recurring}
        average={totals.average}
        byCategory={totals.byCategory as any}
      />

      <ExpenseControls
        category={categoryFilter}
        onCategoryChange={setCategoryFilter}
        search={search}
        onSearchChange={setSearch}
        month={month}
        onMonthChange={setMonth}
      />

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs uppercase tracking-wide text-ink-500">
          <span>{expenses.length} Shown</span>
          <span>{rawExpenses.length} Total</span>
        </div>
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      </section>
    </main>
  );
}
