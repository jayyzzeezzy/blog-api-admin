import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import * as authServices from "./AuthServices.js";
import { useAuth } from "./AuthServices.js";

const Login = () => {
  const { login, logout, userIsLoggedIn } = useAuth();
  const [error, setError] = useState(null);
  const [verifying, setVerifying] = useState(false);
  
  // get error message after being redirected
  const location = useLocation();
  const message = location.state?.message; 
  const navigate = useNavigate();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    setVerifying(true);
    setError(null);
    try {
        const response = await fetch(
          'http://localhost:3000/login', 
          {
            mode: "cors",
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
          },
        );

        if (response.status === 401) {
          setError("Unauthorized");
          logout();
          throw new Error(`${response.status} ${response.statusText}`);
        }

        if (!response.ok) {
            setError("Incorrect username and/or password");
            logout();
            throw new Error(`${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        authServices.setLocalStorage(data); // update LocalStorage
        login(); // update the state in AuthContext
        navigate("/");
    } catch (error) {
        console.log(error);
    } finally {
        setVerifying(false);
    }
  }

  if (verifying) return <p>Verifying...</p>;
  if (userIsLoggedIn) return <p>You have already logged in</p>;

  return (
    <div>
        {message && <p>{message}</p>}
        {error && <p>{error}</p>}
        <form method="POST" onSubmit={(e) => handleFormSubmit(e)} >
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" required />

            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />

            <input type="submit" value="Submit" />
        </form>
    </div>
  );
};

export default Login;