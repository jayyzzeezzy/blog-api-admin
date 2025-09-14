import { useAuth } from "./AuthServices.js";
import * as AuthServices from "./AuthServices.js";

const Logout = () => {
    const { userIsLoggedIn, logout } = useAuth();

    const handleLogout = () => {
        AuthServices.logout();
        logout();
        console.log(userIsLoggedIn);
    };

    return (
        <>
            <button onClick={handleLogout}>Logout</button>
            { !userIsLoggedIn && <p>You have logged out</p>}
        </>
    )
};

export default Logout;