import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BlogList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:3001/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div
      style={{
        backgroundImage: "linear-gradient(#00d5ff,#0095ff,rgba(93,0,255,.555))",
        overflowY: "auto",
      }}
      className="d-flex flex-column align-items-center text-center vh-100 p-3"
    >
      <h1 className="text-white mb-3">All Blog Posts</h1>

      <Link to="/create" className="btn btn-light mb-3">
        Create New Post
      </Link>

      <div style={{ width: "90%", maxWidth: "700px" }}>
        {posts.length === 0 && (
          <p className="text-white">No posts yet.</p>
        )}

        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-3 rounded shadow mb-3 text-start"
          >
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <small className="text-muted">
              By: {post.author} — {new Date(post.createdAt).toLocaleString()}
            </small>
          </div>
        ))}
      </div>

      <Link to="/home" className="btn btn-danger mt-2">
        Back Home
      </Link>
    </div>
  );
};

export default BlogList;
