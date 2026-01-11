import EditExpenseForm from "./edit-expense-form";
import styles from './expense-item.module.css';
import Button from "./button";

function ExpenseItem({ expenseItem, isEditing, onSave, onCancel, onEdit, onDelete }) {
  const formattedDate = new Date(expenseItem.createdAt)
    .toLocaleDateString('it-IT');

  if (isEditing) {
    return <EditExpenseForm expense={expenseItem} onSave={onSave} onCancel={onCancel} />
  }

  return (
    <li className={styles.item}>
      <span className={styles.description}>{expenseItem.description}</span>
      <span className={styles.amount}>€{expenseItem.amount}</span>
      <span className={styles.category}>{expenseItem.category}</span>
      <span className={styles.date}>{formattedDate}</span>
      <div className={styles.actions}>
        <Button type="button" onClick={() => { onEdit(expenseItem.id) }} variant="secondary">
          Modifica
        </Button>
        <Button type="button" onClick={() => { onDelete(expenseItem.id) }} variant="danger">
          Elimina
        </Button>
      </div>
    </li>
  )
}
export default ExpenseItem;