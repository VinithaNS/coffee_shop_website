import "./BlogCard.css";

function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <img src={blog.image} alt={blog.title} />

      <div className="blog-content">
        <span>
          {blog.date} • {blog.author}
        </span>

        <h3>{blog.title}</h3>

        <p>{blog.description}</p>

        <button>Read More</button>
      </div>
    </div>
  );
}

export default BlogCard;
