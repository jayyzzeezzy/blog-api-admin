import { useState, useEffect } from "react";
import { AuthContext } from "./AuthServices.js"; 

const AuthProvider = ({ children }) => {
    const [userIsLoggedIn, setUserIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load login state from localStorage on first render
    useEffect(() => {
        const token = localStorage.getItem('token');

        if (token) setUserIsLoggedIn(true);

        setLoading(false);
    }, []);

    const login = () => setUserIsLoggedIn(true);
    const logout = () => setUserIsLoggedIn(false);

    return (
        <AuthContext.Provider value={{ userIsLoggedIn, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;