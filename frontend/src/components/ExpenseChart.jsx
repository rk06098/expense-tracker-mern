import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

export default function ExpenseChart({ expenses }) {

  // Only expenses
  const expenseData = expenses.filter(
    expense => expense.amount < 0
  );

  // Category totals
  const categoryTotals = {};

  expenseData.forEach(expense => {

    if (categoryTotals[expense.category]) {

      categoryTotals[expense.category] +=
        Math.abs(expense.amount);

    }

    else {

      categoryTotals[expense.category] =
        Math.abs(expense.amount);

    }

  });

  const data = Object.keys(categoryTotals).map(
    category => ({

      name: category,

      value: categoryTotals[category]

    })
  );

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF",
    "#FF4560"
  ];

  return (

    <div>

      <h3>Expense Chart</h3>

      {
        data.length === 0 ?

          <p>No Expense Data</p>

          :
          <div
            style={{
              display: "flex",
              justifyContent: "center"
            }}
          >
            <PieChart width={350} height={250}>

              <Pie

                data={data}

                dataKey="value"

                nameKey="name"

                outerRadius={80}

                label

              >

                {

                  data.map((entry, index) => (

                    <Cell

                      key={index}

                      fill={
                        COLORS[
                        index % COLORS.length
                        ]
                      }

                    />

                  ))

                }

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>
          </div>
      }

    </div>

  );

}