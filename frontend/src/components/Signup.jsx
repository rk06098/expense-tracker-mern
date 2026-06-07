import { useState } from "react";
import { registerUser } from "../services/authApi";

export default function Signup({
    setIsLogin,
    darkMode
}) {

    const [name, setName] = useState("");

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

    const handleSignup = async () => {

        if (
            !name ||
            !email ||
            !password
        ) {

            alert(
                "Please fill all fields"
            );

            return;

        }

        try {

            await registerUser({

                name,

                email,

                password

            });

            alert(
                "Signup Successful"
            );

            setIsLogin(true);

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Signup Failed"

            );

        }

    };

    return (

        <div>

            <h2 style={{color: darkMode ? "#fff" : "#000"}}>Signup</h2>

            <input

                type="text"

                placeholder="Name"

                value={name}

                onChange={e =>
                    setName(
                        e.target.value
                    )
                }

                style={inputStyle}

            />

            <br /><br />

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

                onClick={handleSignup}

                style={inputStyle}

            >

                Signup

            </button>

            <br /><br />

            <p>

                Already have an account?

            </p>

            <button

                onClick={() =>
                    setIsLogin(true)
                }

                style={inputStyle}

            >

                Login

            </button>

        </div>

    );

}