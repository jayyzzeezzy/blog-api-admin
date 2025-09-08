import App from "./App";
import ErrorPage from "./ErrorPage";
import Home from "./Home";
import Login from "./Login";
import PrivateRoute from "./PrivateRoute";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "login", element: <Login /> },
      { index: true, element: <PrivateRoute><Home /></PrivateRoute> },
    ],
  },
];

export default routes;
