import { useMemo } from "react";

function useExpenseStats(expenses) {
  const total = useMemo(() => expenses.reduce((acc, expense) => acc + Number(expense.amount), 0),
    [expenses]
  );

  const totalCount = expenses.length;

  const averageExpense = useMemo(() => totalCount > 0
    ? expenses.reduce((sum, exp) => sum + Number(exp.amount), 0) / totalCount
    : 0
    , [expenses, totalCount]
  );

  const byCategory = useMemo(() => expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += Number(expense.amount);
    return acc;
  }, {}), [expenses]);
  // Risultato: { "Cibo": 150.50, "Trasporti": 80, "Casa": 200, ... }

  return {
    total,
    totalCount,
    averageExpense,
    byCategory
  }
}

export default useExpenseStats