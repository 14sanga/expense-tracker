import { useState } from "react";
import { CATEGORIES } from "../data/expense";
import styles from './expense-form.module.css';
import Button from "./button";

function ExpenseForm({ setExpenses }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert('Inserisci una descrizione');
      return;
    }

    if (!amount || amount <= 0) {
      alert('Inserisci un importo valido');
      return;
    }

    if (!category) {
      alert('Seleziona una categoria');
      return;
    }

    const newExpense = {
      id: Date.now(),
      description,
      amount,
      category,
      createdAt: new Date()
    };

    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);

    // Reset form fields
    setDescription("");
    setAmount("");
    setCategory("");
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className={styles.select}
      >
        <option value="">Seleziona categoria</option>
        {
          CATEGORIES.map(category => {
            return <option key={category} value={category}>{category}</option>
          })
        }
      </select>
      <input
        name="amount"
        type="number"
        step="0.01"
        value={amount}
        placeholder="Inserisci l'importo della spesa"
        onChange={(e) => setAmount(e.target.value)}
        className={styles.input}
      />
      <input
        name="description"
        value={description}
        placeholder="Inserisci la descrizione della spesa"
        onChange={(e) => setDescription(e.target.value)}
        className={styles.input}
      />
      <Button variant="primary" type="submit">
        Aggiungi Spesa
      </Button>
    </form>
  )
}
export default ExpenseForm;