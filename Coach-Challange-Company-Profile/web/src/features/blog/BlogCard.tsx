import { Link } from "react-router-dom";

type Blog = {
  objectId: string;
  title: string;
  content: string;
};

type Props = {
  blog: Blog;
};

const BlogCard = ({ blog }: Props) => {
  const excerpt = blog.content.slice(0, 80) + "...";

  return (
    <div className="blog-card">
      <div className="blog-info">
        <h3>{blog.title}</h3>

        <p>{excerpt}</p>

        <Link to={`/blog/${blog.objectId}`} className="blog-btn">
          Read More
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
