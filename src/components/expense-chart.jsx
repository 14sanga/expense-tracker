import { Pie } from 'react-chartjs-2'
import { useMemo } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

function ExpensesChart({ expenses }) {

  const chartData = useMemo(() => {
    const totalsByCategory = expenses.reduce((acc, exp) => {
      const category = exp.category || 'Altro'
      const amount = Number(exp.amount) || 0
      acc[category] = (acc[category] || 0) + amount
      return acc
    }, {})

    return {
      labels: Object.keys(totalsByCategory),
      datasets: [
        {
          data: Object.values(totalsByCategory),
          backgroundColor: [
            '#080280ff',
            '#02742cff',
            '#9c0303ff',
            '#b67504ff',
            '#016496ff'
          ]
        }
      ]
    }
  }, [expenses])

  if (expenses.length === 0) {
    return <p>Nessuna spesa da visualizzare</p>
  }

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h3>Spese per categoria</h3>

      {/* 👇 key forza il re-render */}
      <Pie
        key={expenses.length}
        data={chartData}
      />
    </div>
  )
}

export default ExpensesChart
