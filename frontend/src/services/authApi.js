import axios from "axios";

// const API = "http://localhost:5000/api/auth";
const API= "https://expense-tracker-mern-98aa.onrender.com/api/auth"

export const registerUser=(user)=>{
    return axios.post(`${API}/register`,user);  //Axios puts user into the HTTP request body.
};

export const loginUser=(user)=>{
    return axios.post(`${API}/login`, user);
};