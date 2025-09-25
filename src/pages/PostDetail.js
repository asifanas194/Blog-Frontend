import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/axios";
import "./PostDetail.css";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/posts/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPost(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load post");
        navigate("/dashboard");
      }
    };
    fetchPost();
  }, [id, navigate]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="postdetail-container">
      <h2 className="post-title">{post.title}</h2>
      <div
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      ></div>

      {post.imagePath && (
        <img src={post.imagePath} alt={post.title} className="post-image" />
      )}

      {post.videoPath && (
        <video src={post.videoPath} controls className="post-video"></video>
      )}

      <p className="post-author">By: {post.user?.userName}</p>
    </div>
  );
};

export default PostDetail;
