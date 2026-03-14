import { useState } from "react";
import "../../styles/blog.css";
import { createBlog } from "../../services/blog.service";
import { isLoggedIn } from "../../services/auth.service";

const CreateBlogForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("TOKEN:", localStorage.getItem("user-token"));

    if (!isLoggedIn()) {
      alert("You must login first");
      return;
    }

    try {
      await createBlog({
        title,
        content,
      });

      alert("Blog published!");

      setTitle("");
      setContent("");
    } catch (error) {
      alert("Failed to publish blog");
    }
  };

  return (
    <section className="create-blog-section">
      <div className="create-blog-container">
        <h1>Create Blog</h1>

        <form onSubmit={handleSubmit} className="create-blog-form">
          <div className="form-group">
            <label>Blog Title</label>
            <input
              type="text"
              placeholder="Enter blog title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Blog Content</label>
            <textarea
              placeholder="Write your article here..."
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <button type="submit" className="publish-btn">
            Publish Blog
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreateBlogForm;
