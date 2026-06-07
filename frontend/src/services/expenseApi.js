import axios from "axios";

// const API = "http://localhost:5000/api/expenses";
const API = "https://expense-tracker-mern-98aa.onrender.com/api/expenses"

const getConfig = () => {

    const token = localStorage.getItem("token");

    return {

        headers: {

            Authorization: `Bearer ${token}`

        }

    };

};

export const getExpenses = () => {

    return axios.get(

        API,

        getConfig()

    );

};

export const addExpense = (expense) => {

    return axios.post(

        API,

        expense,

        getConfig()

    );

};

export const updateExpense = (id, expense) => {

    return axios.put(

        `${API}/${id}`,

        expense,

        getConfig()

    );

};

export const deleteExpense = (id) => {

    return axios.delete(

        `${API}/${id}`,

        getConfig()

    );

};