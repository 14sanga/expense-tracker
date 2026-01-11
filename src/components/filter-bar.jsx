import { CATEGORIES } from "../data/expense"
import styles from './filter-bar.module.css';
import Button from "./button";

function FilterBar({ searchText, setSearchText, category, setCategory }) {
  const hasFilter = searchText || category;

  function handleReset() {
    setCategory("");
    setSearchText("");
  }

  return (
    <div className={styles.filterBar}>
      <input
        value={searchText}
        placeholder='Cerca per testo...'
        onChange={(e) => setSearchText(e.target.value)}
        className={styles.searchInput}
      />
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
      {hasFilter && (
        <Button type="button" onClick={handleReset} variant="secondary">
          Reset
        </Button>
      )}
    </div>
  )
}

export default FilterBar