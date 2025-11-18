import React, { useState } from "react";
import { Link } from "react-router-dom";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const create = () => {
    fetch("http://127.0.0.1:3001/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, author }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Post created!");
        setTitle("");
        setContent("");
        setAuthor("");
      });
  };

  return (
    <div
      style={{
        backgroundImage: "linear-gradient(#00d5ff,#0095ff,rgba(93,0,255,.555))",
      }}
      className="d-flex flex-column justify-content-center align-items-center text-center vh-100"
    >
      <div className="p-4 bg-white rounded shadow" style={{ width: "80%", maxWidth: "500px" }}>
        <h2 className="mb-3">Create Blog Post</h2>

        <input
          className="form-control my-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control my-2"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button className="btn btn-primary w-100 my-2" onClick={create}>
          Publish
        </button>

        <Link to="/blogs" className="btn btn-light w-100">
          Back to Blogs
        </Link>
      </div>
    </div>
  );
};

export default CreatePost;
