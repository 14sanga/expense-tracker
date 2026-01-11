import useExpenseStats from "../hooks/use-expense-stats";
import styles from './dashboard.module.css';

function Dashboard({ expenses }) {
  const { total, totalCount, averageExpense, byCategory } = useExpenseStats(expenses);

  return (
    <div className={styles.dashboard}>
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <h2 className={styles.total}>Totale: €{total.toFixed(2)}</h2>
        </div>
        <div className={styles.statCard}>
          <p className={styles.count}>{totalCount}</p>
          <p className={styles.label}>Spese registrate</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.count}>€{averageExpense.toFixed(2)}</p>
          <p className={styles.label}>Media</p>
        </div>
      </div>
      <div className={styles.categorySummary}>
        <h3 className={styles.categoryTitle}>Per Categoria</h3>
        <div className={styles.categoryGrid}>
          {Object.entries(byCategory).map(([cat, amount]) => (
            <div key={cat} className={styles.categoryCard}>
              <span className={styles.categoryName}>{cat}</span>
              <span className={styles.categoryAmount}>€{amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard