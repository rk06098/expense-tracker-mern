import { useState } from "react";
import { loginUser } from "../services/authApi";

export default function Login({
    setToken,
    setIsLogin,
    darkMode
}) {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const inputStyle = {

        background:
            darkMode
                ? "#333"
                : "#fff",

        color:
            darkMode
                ? "#fff"
                : "#000",

        border:
            darkMode
                ? "1px solid white"
                : "1px solid grey"

    };

    const handleLogin = async () => {

        try {

            const response =
                await loginUser({

                    email,

                    password

                });

            localStorage.setItem(

                "token",

                response.data.token

            );

            setToken(

                response.data.token

            );

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

    };

    return (

        <div>

            <h2 style={{color: darkMode ? "#fff" : "#000"}}>Login</h2>

            <input

                type="email"

                placeholder="Email"

                value={email}

                onChange={e =>
                    setEmail(
                        e.target.value
                    )
                }

                style={inputStyle}

            />

            <br /><br />

            <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={e =>
                    setPassword(
                        e.target.value
                    )
                }

                style={inputStyle}

            />

            <br /><br />

            <button

                onClick={handleLogin}

                style={inputStyle}

            >

                Login

            </button>

            <br /><br />

            <p>

                Don't have an account?

            </p>

            <button

                onClick={() =>
                    setIsLogin(false)
                }

                style={inputStyle}

            >

                Signup

            </button>

        </div>

    );

}