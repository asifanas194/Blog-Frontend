import React, { useEffect, useState } from "react";
import API from "../services/axios";
import { useNavigate, useParams } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import "./EditPost.css";

const EditPost = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [videoPath, setVideoPath] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/posts/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTitle(res.data.title);
        setContent(res.data.content);
        setImagePath(res.data.imagePath || "");
        setVideoPath(res.data.videoPath || "");
      } catch (err) {
        console.error(err);
        alert("Failed to fetch post.");
        navigate("/dashboard");
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const payload = {
        title,
        content,
        imagePath: imagePath || null,
        videoPath: videoPath || null,
      };
      await API.put(`/posts/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Post updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Axios error:", err);
      if (err.response) {
        if (err.response.status === 403) {
          alert(
            "You are not allowed to update this post! Only Owner or Admin can update."
          );
        } else if (err.response.status === 400) {
          alert("Invalid data sent. Check your inputs!");
        } else {
          alert(`Failed to update post! (${err.response.status})`);
        }
      } else if (err.request) {
        alert("No response from server. Check your connection.");
      } else {
        alert("Error: " + err.message);
      }
    }
  };

  return (
    <div className="editpost-container">
      <h2>Edit Post</h2>
      <form onSubmit={handleUpdate}>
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
            <div className="image-preview">
              <p>Image Preview:</p>
              <img src={imagePath} alt="Preview" className="preview-img" />
            </div>
          )}
          {videoPath && (
            <div className="video-preview">
              <p>Video Preview:</p>
              <video src={videoPath} controls className="preview-video" />
            </div>
          )}
        </div>

        <button type="submit" className="btn-update">
          Update Post
        </button>
      </form>
    </div>
  );
};

export default EditPost;
