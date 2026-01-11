import { useState } from "react";
import { CATEGORIES } from "../data/expense";
import styles from './edit-expense-form.module.css';
import Button from "./button";

function EditExpenseForm({ expense, onSave, onCancel }) {
  const [description, setDescription] = useState(expense.description);
  const [amount, setAmount] = useState(expense.amount);
  const [category, setCategory] = useState(expense.category);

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

    onSave(expense.id, { description, amount, category })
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
      <div className={styles.actions}>
        <Button type="button" onClick={onCancel} variant="secondary">Annulla</Button>
        <Button type="submit" variant="primary">Salva Spesa</Button>
      </div>
    </form>
  )
}
export default EditExpenseForm;