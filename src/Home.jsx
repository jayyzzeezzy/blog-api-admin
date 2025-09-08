import { useEffect } from "react";
import { useAuth } from "./AuthContext";
import * as AuthServices from "./AuthServices";

const Home = () => {
  const { logout } = useAuth();

  // check for valid expires
  useEffect(() => {
    const validExpires = (AuthServices.isLoggedIn()) ? true : false;
    if (!validExpires) {
      logout();
    }
  }, [logout]);

  return (
    <>
      <p>Hello world</p>
    </>
  );
};

export default Home;
