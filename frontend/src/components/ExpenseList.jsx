import { deleteExpense } from "../services/expenseApi";

export default function ExpenseList({
    expenses,
    fetchExpenses,
    setEditExpense,
    darkMode
}) {

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this expense?"
        );

        if (!confirmDelete) return;

        try {
            await deleteExpense(id);
            fetchExpenses();
        }
        catch (error) {
            console.log(error);
        }
    };

    return (
        <div>

            <h2
                style={{
                    marginTop: "20px",
                    color: darkMode ? "#fff" : "#000"
                }}
            >
                Expense History
            </h2>

            <hr />

            {
                expenses.length === 0 ?

                    <h3>
                        📝 No Expenses Found
                    </h3>

                    :

                    expenses.map(expense => (

                        <div
                            key={expense._id}
                            style={{
                                marginBottom: "10px",
                                padding: "10px",
                                borderRadius: "10px",
                                border: darkMode ? "1px solid #555" : "1px solid #ddd",
                                background: expense.amount < 0 ? (darkMode ? "#662222" : "#ffcccc")
                                    :
                                    (darkMode ? "#225522" : "#ccffcc"),
                                color: darkMode ? "#fff" : "#000"
                            }}
                        >
                            <h3>{expense.title}</h3>
                            <p>Amount :
                                <span
                                    style={{
                                        color: expense.amount > 0
                                            ? (darkMode ? "lime" : "green")
                                            : "red"
                                    }}
                                >
                                    {" "}
                                    {expense.amount > 0 ? `+₹${expense.amount}` : `-₹${Math.abs(expense.amount)}`}
                                </span>
                            </p>

                            <p>Category :{" "}{expense.category}</p>
                            <p>Date :{" "}{new Date(expense.date).toLocaleDateString()}</p>
                            <button onClick={() => setEditExpense(expense)}>
                                ✏ Edit
                            </button>
                            {" "}
                            <button onClick={() => handleDelete(expense._id) }>
                                🗑 Delete
                            </button>
                        </div>

                    ))
            }

        </div>
    );
}