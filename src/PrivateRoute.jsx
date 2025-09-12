import { Navigate } from "react-router";
import { useAuth } from "./AuthServices.js";

const error = "Unauthorized, please login as admin.";

const PrivateRoute = ({ children }) => {
    const { userIsLoggedIn, loading } = useAuth();
    console.log("userIsLoggedIn: ", userIsLoggedIn);

    // This will give time for AuthProvider to check localStorage
    if (loading) return <div>Loading...</div>

    return userIsLoggedIn ? children : <Navigate to="/login" state={{ message: error }} replace />;
}

export default PrivateRoute;