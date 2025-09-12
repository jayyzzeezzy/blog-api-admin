import { Outlet } from "react-router";
import NavBar from "./NavBar";
import './App.css'


function App() {

  return (
    <>
      <NavBar />
      <h1>Welcome back, Mr. Admin</h1>
      <hr />
      <Outlet />
    </>
  );
};

export default App
