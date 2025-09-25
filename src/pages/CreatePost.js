import React, { useState } from "react";
import API from "../services/axios";
import { useNavigate } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import "./CreatePost.css";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [videoPath, setVideoPath] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.post(
        "/posts",
        { title, content, imagePath, videoPath },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Post created successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to create post");
    }
  };

  return (
    <div className="createpost-container">
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Content (HTML allowed):</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Image URL:</label>
          <input
            type="text"
            value={imagePath}
            onChange={(e) => setImagePath(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Upload Image:</label>
          <FileUpload onUpload={(url) => setImagePath(url)} />
        </div>

        <div className="form-group">
          <label>Video URL:</label>
          <input
            type="text"
            value={videoPath}
            onChange={(e) => setVideoPath(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Upload Video:</label>
          <FileUpload onUpload={(url) => setVideoPath(url)} isVideo />
        </div>

        {/* 🔹 Previews */}
        <div className="preview-container">
          {imagePath && (
            <div style={{ marginTop: "15px" }}>
              <p>Image Preview:</p>
              <img
                src={imagePath}
                alt="Preview"
                style={{
                  width: "120px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}
          {videoPath && (
            <div style={{ marginTop: "15px" }}>
              <p>Video Preview:</p>
              <video
                src={videoPath}
                controls
                style={{
                  width: "200px",
                  height: "120px",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}
        </div>

        <button type="submit" style={{ marginTop: "20px" }}>
          Create Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
