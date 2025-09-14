import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./AuthServices.js";
import * as AuthServices from "./AuthServices.js";

const UnpublishedBlogs = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  // check for valid expires
  useEffect(() => {
    const validExpires = (AuthServices.isLoggedIn()) ? true : false;
    if (!validExpires) {
      logout();
    }
  }, [logout]);

  useEffect(() => {
    const getBlogs = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/admin/blogs/unpublished', 
          {
            mode: "cors",
            method: "GET",
            headers: {
              "Authorization": `${token}`,
            },
          },
        );

        if (response.status === 401) {
          navigate("/login", { state: { message: "Unauthorized. Please log in again" } });
        }
        
        if (response.status >= 400) {
          throw new Error("server error");
        }

        const data = await response.json();
        console.log(data);
        setBlogs(data.unpublished);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    getBlogs();
  }, [token, navigate]);

  const deleteBlog = async (blogId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/admin/blogs/${blogId}`, 
        {
          mode: "cors",
          method: "DELETE",
          headers: { 
              "Authorization": `${token}`,
          },
        },
      );

      if (!response.ok) {
        setError("Server error");
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log(data);
      navigate(0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Server error</p>;
  if (!blogs || blogs.length === 0) return <p>No unpublished blogs</p>;

  return (
    <>
      <h3>Unfinished business</h3>
      <div>
        <ul>
        {blogs && blogs.length > 0 && blogs.map((blog) => {
          return (
            <li key={blog.id} id={blog.id}>
              <button onClick={() => deleteBlog(blog.id)}>Delete</button>
              <Link to={`/admin/blogs/${blog.id}`}>{blog.title}</Link>
              <span>{blog.isPublished ? 'Published' : 'Unpublished'}</span>
            </li>
          )
        })}
        </ul>
      </div>
    </>
  );
};

export default UnpublishedBlogs;
