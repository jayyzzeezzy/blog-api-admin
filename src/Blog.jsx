import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import CommentSection from "./CommentSection";

function Blog() {
    const token = localStorage.getItem('token');
    const navigate= useNavigate();
    const { blogId } = useParams();
    const [blog, setBlog] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getBlog = async () => {
            try {
                const response = await fetch(
                    `http://localhost:3000/admin/blogs/${blogId}`,
                    {
                        mode: "cors",
                        method: "GET",
                        headers: {
                            "Authorization": `${token}`,
                        },
                    },
                );

                if (response.status === 401) {
                    navigate('/login');
                }

                if (response.status >= 400) {
                    throw new Error("server error");
                }

                const data = await response.json();
                console.log(data);
                setBlog(data.blog);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        getBlog();
    }, [token, blogId, navigate]);

    const unpublish = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `http://localhost:3000/admin/blogs/${blog.id}`, 
                {
                mode: "cors",
                method: "PUT",
                headers: { 
                    "Authorization": `${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ title: blog.title, blogBody: blog.blogBody, isPublished: false }),
                },
            );

            if (!response.ok) {
                setError("Server error");
                throw new Error(`${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log(data);
            navigate("/");
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error.message}</p>;
    if (!blog) return <p>No blog content</p>;

    return (
    <>
        {blog && blog.isPublished && 
        <div>
            <button onClick={() => unpublish(blog)}>Unpublish</button>
            <h1>{blog.title}</h1>
            <p>{blog.createdAt}</p>
            <p>By: James</p>
            <p>{blog.body}</p>

            
        </div>}

        {blog && !blog.isPublished && 
        <Form blog={blog} token={token} />}

        <br />

        <CommentSection comments={blog.comments} blogId={blogId} />

    </>
    );
};

function Form({ blog, token }) {
    const navigate= useNavigate();
    const [title, setTitle] = useState(blog.title);
    const [blogBody, setBlogBody] = useState(blog.body);
    const [isChecked, setIsChecked] = useState(false);
    const [error, setError] = useState(null);
    const [updating, setUpdating] = useState(false);

    const toggleCheck = () => {
        setIsChecked(!isChecked)
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const blogBody = e.target.blogBody.value;
        const isPublished = e.target.isPublished.checked;

        setUpdating(true);
        try {
            const response = await fetch(
                `http://localhost:3000/admin/blogs/${blog.id}`, 
                {
                mode: "cors",
                method: "PUT",
                headers: { 
                    "Authorization": `${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ title, blogBody, isPublished }),
                },
            );

            if (!response.ok) {
                setError("Server error");
                throw new Error(`${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log(data);
            navigate("/");
        } catch (error) {
            console.log(error);
        } finally {
            setUpdating(false);
        }
    }

    if (updating) return <p>Updating...</p>;
    if (error) return <p>Server error</p>;

    return (
        <>
            <form method="POST" onSubmit={(e) => handleFormSubmit(e)} >
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} name="title" id="title" />
                <textarea value={blogBody} onChange={(e) => setBlogBody(e.target.value)} name="blogBody" id="blogBody"></textarea>
                <input type="checkbox" name="isPublished" id="isPublished" checked={isChecked} onChange={toggleCheck} />
                <label htmlFor="isPublished">Publish</label>
                <input type="submit" value="Save" />
            </form>
        </>
    );
};

export default Blog;