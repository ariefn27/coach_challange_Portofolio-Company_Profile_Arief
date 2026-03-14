import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchBlogs } from "../../services/blog.service";
import "../../styles/blog.css";

const BlogDetail = () => {
  const { id } = useParams();

  const [blog, setBlog] = useState<any>(null);

  useEffect(() => {
    const loadBlog = async () => {
      const blogs = await fetchBlogs();
      const found = blogs.find((b: any) => b.objectId === id);
      setBlog(found);
    };

    loadBlog();
  }, [id]);

  if (!blog) {
    return <p>Blog not found</p>;
  }

  return (
    <section className="blog-detail">
      <div className="blog-detail-container">
        <h1>{blog.title}</h1>
        <p>{blog.content}</p>
      </div>
    </section>
  );
};

export default BlogDetail;
