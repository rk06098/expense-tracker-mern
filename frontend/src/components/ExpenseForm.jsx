import { useState, useEffect } from "react";

import {addExpense, updateExpense} from "../services/expenseApi";

export default function ExpenseForm({fetchExpenses,editExpense,setEditExpense, darkMode}) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  useEffect(() => {
    if(editExpense){
      setTitle(editExpense.title);
      setAmount(editExpense.amount);
      setCategory(editExpense.category);
      setDate(editExpense.date.split("T")[0]);
    }
  },[editExpense]);

  const handleSubmit = async () => {
    if(!title || !amount || !category ||!date){
      alert("Please fill all required fields");
      return;
    }

    const expense={
      title,
      amount:Number(amount),
      category,
      date
    };

    try{
      if(editExpense)
      {
        await updateExpense(editExpense._id,expense);
        setEditExpense(null);
      }
      else
      {
        await addExpense(expense);
      }
      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");

      fetchExpenses();
    }
    catch(error){
      console.log(error);
    }
  };

  return(
    <div style={{marginTop:"20px"}}>
      <h2  style={{
               
                color: darkMode ? "#fff" : "#000",
                
            }}>{ editExpense ?  "Edit Expense" : "Add Expense"}</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e=>setTitle(e.target.value)}
         style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                 border:  darkMode ? "1px solid white" : "1px solid grey",
            }}
      />

      <br/><br/>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e=>setAmount(e.target.value)}
 style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                 border:  darkMode ? "1px solid white" : "1px solid grey",
            }}
      />

      <br/><br/>

      <select
        value={category}
        onChange={e=>setCategory(e.target.value)}
         style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                 border:  darkMode ? "1px solid white" : "1px solid grey",
            }}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Entertainment</option>
        <option>Other</option>
      </select>

      <br/><br/>

      <input
        type="date"
        value={date}
        onChange={e=>setDate(e.target.value)}
         style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                 border:  darkMode ? "1px solid white" : "1px solid grey",
            }}
      />

      <br/><br/>

      <button onClick={handleSubmit}  style={{
                background: darkMode ? "#333" : "#fff",
                color: darkMode ? "#fff" : "#000",
                 border:  darkMode ? "1px solid white" : "1px solid grey",
                 borderRadius:"2px"
            }}>{editExpense?"Update Expense":"Add Expense"}</button>
      <br /><br/>

    </div>

  );

}