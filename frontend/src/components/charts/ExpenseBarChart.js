import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ExpenseBarChart = ({ expenses }) => {
  // Group expenses by month
  const monthlyTotals = expenses.reduce((acc, expense) => {
    const month = new Date(expense.date).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    if (!acc[month]) {
      acc[month] = 0;
    }

    acc[month] += expense.amount;
    return acc;
  }, {});

  // Convert to array and SORT chronologically
  const data = Object.keys(monthlyTotals)
    .map((month) => ({
      month,
      total: monthlyTotals[month],
      dateObj: new Date(month), // for sorting
    }))
    .sort((a, b) => a.dateObj - b.dateObj); // REAL month order

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="total" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ExpenseBarChart;