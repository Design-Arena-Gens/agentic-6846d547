export type ExpenseCategory =
  | "Housing"
  | "Transportation"
  | "Food"
  | "Utilities"
  | "Health"
  | "Subscriptions"
  | "Shopping"
  | "Travel"
  | "Other";

export interface Expense {
  id: string;
  label: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  notes?: string;
}
