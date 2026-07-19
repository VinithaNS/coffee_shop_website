import BlogCard from "../components/Blog/BlogCard";
import blogData from "../components/Blog/blogData";

import "./Blog.css";

function Blog() {
  return (
    <section className="blog-page">
      <div className="blog-header">
        <h5>OUR BLOG</h5>

        <h1>Coffee Stories & News</h1>

        <p>
          Discover coffee recipes, brewing tips, café culture, and the latest
          news from Coffee House.
        </p>
      </div>

      <div className="blog-grid">
        {blogData.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}

export default Blog;
