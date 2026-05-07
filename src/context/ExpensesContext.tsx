import { createContext, PropsWithChildren, useContext, useState } from 'react';

export type Expense = {
  id: string;
  description: string;
  value: number;
};

type ExpensesContextData = {
  expenses: Expense[];
  addExpense: (description: string, value: number) => void;
  deleteExpense: (id: string) => void;
};

const ExpensesContext = createContext<ExpensesContextData | null>(null);

export function ExpensesProvider({ children }: PropsWithChildren) {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function addExpense(description: string, value: number) {
    const newExpense: Expense = {
      id: String(Date.now()),
      description,
      value,
    };

    setExpenses((currentExpenses) => [...currentExpenses, newExpense]);
  }

  function deleteExpense(id: string) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    );
  }

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpensesContext);

  if (!context) {
    throw new Error('useExpenses precisa estar dentro de ExpensesProvider');
  }

  return context;
}
