import { useState } from "react";
import { useNavigate } from "react-router";

const NewBlog = () => {
    const token = localStorage.getItem('token');
    const navigate= useNavigate();
    const [title, setTitle] = useState("");
    const [blogBody, setBlogBody] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const toggleCheck = () => {
        setIsChecked(!isChecked);
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const blogBody = e.target.blogBody.value;
        const isPublished = e.target.isPublished.checked;

        setLoading(true);
        try {
            const response = await fetch(
                `http://localhost:3000/admin/blogs`, 
                {
                    mode: "cors",
                    method: "POST",
                    headers: { 
                        "Authorization": `${token}`,
                        'Content-Type': 'application/json', 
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
            setLoading(false);
        }
    }

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Server error</p>;

    return (
        <>
            <h3>Write a new blog</h3>
            <form method="POST" onSubmit={(e) => handleFormSubmit(e)} >
                <label htmlFor="title">Title</label>
                <input 
                    onChange={(e) => setTitle(e.target.value)} 
                    value={title}
                    name="title" 
                    id="title"
                    type="text" 
                    required 
                />

                <label htmlFor="blogBody">Body</label>
                <textarea 
                    onChange={(e) => setBlogBody(e.target.value)} 
                    value={blogBody}
                    name="blogBody" 
                    id="blogBody" 
                    required 
                ></textarea>

                <input 
                    type="checkbox" 
                    name="isPublished" 
                    id="isPublished" 
                    checked={isChecked} 
                    onChange={toggleCheck} 
                />
                <label htmlFor="isPublished">Publish</label>

                <input type="submit" value="Save" />

            </form>
        </>
    );
};

export default NewBlog;