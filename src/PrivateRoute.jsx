import { Navigate } from "react-router";
import { useAuth } from "./AuthContext";

const error = "Unauthorized, please login as admin.";

const PrivateRoute = ({ children }) => {
    const { userIsLoggedIn } = useAuth();
    return userIsLoggedIn ? children : <Navigate to="/login" state={{ message: error }}/>;
}

export default PrivateRoute;