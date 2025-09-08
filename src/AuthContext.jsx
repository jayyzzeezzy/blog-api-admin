import { createContext, useContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext({
    userIsLoggedIn: null,
    login: () => {},
    logout: () => {},
});

export const AuthProvider = ({ children }) => {
    const [userIsLoggedIn, setUserIsLoggedIn] = useState(false);
    const login = () => setUserIsLoggedIn(true);
    const logout = () => setUserIsLoggedIn(false);

    return (
        <AuthContext.Provider value={{ userIsLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);