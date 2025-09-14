import { Link } from "react-router";

const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
            <Link to="/">
                Home
            </Link>
        </li>
        <li>
            <Link to="/admin/blogs">
                Create
            </Link>
        </li>
        <li>
            <Link to="/admin/blogs/unpublished">
                Unpublished
            </Link>
        </li>
        <li>
            <Link to="/login">
                Login
            </Link>
        </li>
        <li>
            <Link to="/logout">
                Logout
            </Link>
        </li>
      </ul>

    </nav>
  );
};

export default NavBar;
