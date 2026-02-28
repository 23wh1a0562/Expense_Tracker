import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#a83279"];

function ExpensePieChart({ expenses }) {
  // Group expenses by category
  const categoryData = Object.values(
    expenses.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { category: curr.category, amount: 0 };
      }
      acc[curr.category].amount += Number(curr.amount);
      return acc;
    }, {})
  );

  return (
    <div className="card shadow p-4 mt-4">
      <h4 className="mb-3">Expenses by Category</h4>

      <PieChart width={400} height={300}>
        <Pie
          data={categoryData}
          dataKey="amount"
          nameKey="category"
          outerRadius={100}
          label
        >
          {categoryData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default ExpensePieChart;