import Dashboard from "./components/Dashboard";
import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ExpenseList from "./components/ExpenseList";
import ExpenseForm from "./components/ExpenseForm";
import Login from "./components/Login";
import Signup from "./components/Signup";

import { getExpenses } from "./services/expenseApi";

export default function App() {

  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editExpense, setEditExpense] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [isLogin, setIsLogin] = useState(true);

  const fetchExpenses = async () => {
    try {
      const response = await getExpenses();
      setExpenses(response.data);
    }
    catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchExpenses();
    }
  }, [token]);

  const filteredExpenses = expenses.filter(expense => {

    const searchMatch = expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All"
        ? true
        : expense.category === category;

    return searchMatch && categoryMatch;

  });
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setExpenses([]);
  };

  const boxStyle = {
    flex: 1,
    border: "1px solid lightgray",
    borderRadius: "10px",
    padding: "15px"
  };
  const buttonStyle = {
    background: darkMode ? "#333" : "#fff",
    color: darkMode ? "#fff" : "#000",
    border: darkMode ? "1px solid white" : "1px solid black",
    borderRadius: "2px",
  }
    // LOGIN / SIGNUP SCREEN

  if (!token) {

    return (

      <div
        style={{
          backgroundColor:
            darkMode
              ? "#333"
              : "#fff",

          color:
            darkMode
              ? "#fff"
              : "#000",

          minHeight: "100vh",

          padding: "20px"
        }}
      >

        <button

          onClick={() =>
            setDarkMode(!darkMode)
          }

        >

          {
            darkMode
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"
          }

        </button>

        <br />
        <br />

        {

          isLogin

            ?

            <Login

              setToken={setToken}

              setIsLogin={setIsLogin}

              darkMode={darkMode}

            />

            :

            <Signup

              setIsLogin={setIsLogin}

              darkMode={darkMode}

            />

        }

      </div>

    );

  }

  return (
    <div style={{
      backgroundColor: darkMode ? "#333" : "#fff",
      color: darkMode ? "#fff" : "black",
      minHeight: "100vh",
      padding: "20px",
      transition: "0.3s",
    }}>
      <div style={{display:"flex", gap:"20px", justifyContent:"center"}}>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={buttonStyle}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        {" "}
        <button onClick={logout} style={buttonStyle}> Logout </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          padding: "15px"
        }}
      >

        {/* Left Side */}

        <div style={boxStyle}>

          <Dashboard expenses={expenses} darkMode={darkMode} />

          <ExpenseForm
            fetchExpenses={fetchExpenses}
            editExpense={editExpense}
            setEditExpense={setEditExpense}
            darkMode={darkMode}
          />

        </div>

        {/* Right Side */}

        <div style={boxStyle}>

          <SearchBar
            search={search}
            setSearch={setSearch}
            darkMode={darkMode}
          />

          <CategoryFilter
            category={category}
            setCategory={setCategory}
            darkMode={darkMode}
          />

          <ExpenseList
            expenses={filteredExpenses}
            fetchExpenses={fetchExpenses}
            setEditExpense={setEditExpense}
            darkMode={darkMode}
          />

        </div>

      </div>
    </div>
  );

}