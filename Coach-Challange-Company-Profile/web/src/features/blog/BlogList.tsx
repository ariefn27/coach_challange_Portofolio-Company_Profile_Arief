import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import { fetchBlogs } from "../../services/blog.service";
import "../../styles/blog.css";

type Blog = {
  objectId: string;
  title: string;
  content: string;
};

const BlogList = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const data = await fetchBlogs();
        setBlogs(data);
      } catch (error) {
        console.error("Failed to load blogs", error);
      }
    };

    loadBlogs();
  }, []);

  return (
    <section className="blog-section">
      <div className="blog-container">
        <div className="blog-header">
          <h1>Latest Articles</h1>

          <Link to="/create-blog" className="create-blog-btn">
            Create Blog
          </Link>
        </div>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <BlogCard key={blog.objectId} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
