import { useState, useMemo } from 'react'
import ExpenseForm from './components/expense-form'
import Header from './components/header'
import ExpenseList from './components/expense-list'
import FilterBar from './components/filter-bar'
import Dashboard from './components/dashboard'
import useLocalStorage from './hooks/use-local-storage'
import styles from './App.module.css'
import ExpensesChart from './components/expense-chart'

function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");
  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(exp => exp.description.toLowerCase().includes(searchText.toLowerCase()))
      .filter(exp => !category || exp.category === category)
  }, [expenses, category, searchText])
  const [editingId, setEditingId] = useState(null);

  const deleteExpense = (id) => {
    const confirmed = window.confirm(
      "Sei sicuro di voler eliminare questa spesa?"
    )
    if (confirmed) {
      setExpenses(expenses.filter(exp => exp.id !== id))
    }
  }

  const editExpense = (id) => {
    setEditingId(id);
  }

  const saveExpense = (id, updatedData) => {
    setExpenses(expenses.map(exp =>
      exp.id === id
        ? { ...exp, ...updatedData }
        : exp
    ));
    setEditingId(null);
  }

  const cancelEdit = () => {
    setEditingId(null);
  }

  return (
    <div className={styles.app}>
      <Header title={"Expense Tracker"} />
      <main className={styles.main}>
        <Dashboard expenses={expenses} />
        <FilterBar category={category} setCategory={setCategory} searchText={searchText} setSearchText={setSearchText} />
        {
          filteredExpenses.length === 0 && (searchText || category) ?
            <div className={styles.noResults}>
              <p>Nessuna spesa trovata per i criteri di ricerca impostati</p>
            </div>
            :
            <ExpenseList expenses={filteredExpenses} onSave={saveExpense} onEdit={editExpense} onDelete={deleteExpense} onCancel={cancelEdit} editingId={editingId} />
        }
        <Dashboard expenses={expenses} />
        <ExpensesChart expenses={expenses} />
        <ExpenseForm setExpenses={setExpenses}></ExpenseForm>
      </main>
    </div>
  )
}

export default App

