import App from "./App";
import ErrorPage from "./ErrorPage";
import Home from "./Home";
import Login from "./Login";
import Blog from "./Blog";
import PrivateRoute from "./PrivateRoute";
import NewBlog from "./NewBlog";
import UnpublishedBlogs from "./UnpublishedBlogs";
import Logout from "./Logout";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "login", element: <Login /> },
      { path: "logout", element: <Logout /> },
      { index: true, element: <PrivateRoute><Home /></PrivateRoute> },
      { path: "admin/blogs/unpublished", element: <PrivateRoute><UnpublishedBlogs /></PrivateRoute> },
      { path: "admin/blogs", element: <PrivateRoute><NewBlog /></PrivateRoute> },
      { path: "admin/blogs/:blogId", element: <PrivateRoute><Blog /></PrivateRoute> },
    ],
  },
];

export default routes;
