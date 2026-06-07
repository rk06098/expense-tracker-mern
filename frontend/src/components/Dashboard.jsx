import ExpenseChart from "./ExpenseChart";

export default function Dashboard({ expenses, darkMode }) {

    const balance = expenses.reduce(
        (acc, expense) => acc + expense.amount,
        0
    );

    const income = expenses
        .filter(expense => expense.amount > 0)
        .reduce((acc, expense) => acc + expense.amount, 0);

    const totalExpense = Math.abs(
        expenses
            .filter(expense => expense.amount < 0)
            .reduce((acc, expense) => acc + expense.amount, 0)
    );

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthExpense = Math.abs(
        expenses
            .filter(expense => {
                const date = new Date(expense.date);

                return (
                    expense.amount < 0 &&
                    date.getMonth() === currentMonth &&
                    date.getFullYear() === currentYear
                );
            })
            .reduce((acc, expense) => acc + expense.amount, 0)
    );

    const recentTransactions = [...expenses]
        .sort(
            (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    return (
        <div
            style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                
            }}
        >

            <h2 style={{color: darkMode ? "#fff" : "#000"}}>Dashboard</h2>

            <hr />

            <h3>
                Balance :
                <span>
                    {" "}₹{Math.abs(balance)}
                </span>
            </h3>

            <h3>
                Income :
                <span style={{ color: "green" }}>
                    {" "}₹{income}
                </span>
            </h3>

            <h3>
                Total Expenses :
                <span style={{ color: "red" }}>
                    {" "}₹{totalExpense}
                </span>
            </h3>

            <h3>
                Current Month Expenses :
                <span style={{ color: "red" }}>
                    {" "}₹{currentMonthExpense}
                </span>
            </h3>

            <hr />

            <ExpenseChart
                expenses={expenses}
                darkMode={darkMode}
            />

            <h3>Recent Transactions</h3>

            {
                recentTransactions.map(expense => (

                    <p key={expense._id}>

                        {expense.title}

                        {" : "}

                        <span
                            style={{
                                color:
                                    expense.amount > 0
                                        ? "green"
                                        : "red"
                            }}
                        >
                            {
                                expense.amount > 0
                                    ? `+₹${expense.amount}`
                                    : `-₹${Math.abs(expense.amount)}`
                            }
                        </span>

                    </p>

                ))
            }

            <hr />

        </div>
    );
}