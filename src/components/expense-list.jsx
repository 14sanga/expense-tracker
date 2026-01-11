import ExpenseItem from "./expense-item";
import styles from './expense-list.module.css';

function ExpenseList({ expenses, editingId, onSave, onCancel, onEdit, onDelete }) {
  const sortedExpenses = [...expenses].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  if (expenses.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>Non ci sono spese disponibili. Aggiungine una qui sotto!</p>
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {sortedExpenses.map(item => {
        return <ExpenseItem key={item.id} expenseItem={item} isEditing={editingId === item.id} onSave={onSave} onCancel={onCancel} onEdit={onEdit} onDelete={onDelete} />
      })}
    </ul>
  )
}
export default ExpenseList;