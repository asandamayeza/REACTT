import React, { useState, useEffect } from "react";
import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    createUserWithEmailAndPassword //register function implemented
} from "firebase/auth";
import { auth } from "../firebase.js";
import { useNavigate } from "react-router-dom";
import "./welcome.css";
import TodoSVG from '../assets/todo-svg.svg'

export default function Welcome() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isRegistering, setIsRegistering] = useState(false); //creating account
    const [registerInformation, setRegisterInformation] = useState({
        email: "",
        confirmEmail: "",
        password: "",
        confirmPassword: ""
    });

    const navigate = useNavigate();

    useEffect(() => {
        auth.onAuthStateChanged((user) => {
            if (user) { //if users sign in , navigated to homepage automatically
                navigate("/homepage");
            }
        });
    }, []);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleSignIn = () => {
        signInWithEmailAndPassword(auth, email, password)
            .then(() => {//if the sign in is correct we will then be directed/navigated to homepage
                navigate("/homepage");
            })
            .catch((err) => alert(err.message)); //if the user gets an error it will alert the user
    };

    const handleRegister = () => {
        if (registerInformation.email !== registerInformation.confirmEmail) {
            alert("Please confirm that email are the same");
            return;
        } else if (
            registerInformation.password !== registerInformation.confirmPassword
        ) {
            alert("Please confirm that password are the same");
            return;
        }
        createUserWithEmailAndPassword( //final created account, if handle register is a success
            auth,
            registerInformation.email,
            registerInformation.password
        )
            .then(() => {
                navigate("/homepage");
            })
            .catch((err) => alert(err.message));
    };

    return (
        <div className="welcome">
            <img src={TodoSVG} className="todo-svg" />
            <h1>Todo-List</h1>
            <div className="login-register-container">
                {isRegistering ? (//if isRegistering is true then we are registiring 
                    <>
                        <input
                            type="email"
                            placeholder="Email"
                            value={registerInformation.email}
                            onChange={(e) =>
                                setRegisterInformation({
                                    ...registerInformation,
                                    email: e.target.value
                                })
                            }
                        />
                        <input
                            type="email"
                            placeholder="Confirm Email"
                            value={registerInformation.confirmEmail}
                            onChange={(e) =>
                                setRegisterInformation({
                                    ...registerInformation,
                                    confirmEmail: e.target.value
                                })
                            }
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={registerInformation.password}
                            onChange={(e) =>
                                setRegisterInformation({
                                    ...registerInformation,
                                    password: e.target.value
                                })
                            }
                        />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={registerInformation.confirmPassword}
                            onChange={(e) =>
                                setRegisterInformation({
                                    ...registerInformation,
                                    confirmPassword: e.target.value
                                })
                            }
                        />
                        <button className="sign-in-register-button" onClick={handleRegister}>Register</button>
                        <button className="create-account-button" onClick={() => setIsRegistering(false)}>Go back</button>
                    </>
                ) : (
                    <>
                        <input type="email" placeholder="Email" onChange={handleEmailChange} value={email} />
                        <input
                            type="password"
                            onChange={handlePasswordChange}
                            value={password}
                            placeholder="Password"
                        />
                        <button className="sign-in-register-button" onClick={handleSignIn}>
                            Sign In
                        </button>
                        <button
                            className="create-account-button"
                            onClick={() => setIsRegistering(true)}
                        >
                            Create an account
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}