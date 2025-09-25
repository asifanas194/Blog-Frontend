import React, { useEffect, useState } from "react";
import API from "../services/axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { showSuccess, showError } from "../components/Toast";
import "./Dashboard.css";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [userRole, setUserRole] = useState("");
  const [userId, setUserId] = useState("");
  const postsPerPage = 6;

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      setUserRole(decoded.role);
      setUserId(decoded.nameid);
    }
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data);
    } catch (err) {
      console.error(err);
      showError("Failed to fetch posts. Login again.");
      navigate("/login");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this post?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      showSuccess("✅ Post deleted!");
      fetchPosts();
    } catch (err) {
      console.error(err);
      showError("❌ Only owner or Admin can delete!");
    }
  };

  const handleEdit = (id) => navigate(`/edit-post/${id}`);
  const handleView = (id) => navigate(`/post/${id}`);

  const categories = [...new Set(posts.map((p) => p.category))];

  const filteredPosts = posts.filter((post) => {
    const searchMatch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.category && post.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const categoryMatch = selectedCategory ? post.category === selectedCategory : true;
    return searchMatch && categoryMatch;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>📊 Dashboard</h2>
        <div className="dashboard-filters">
          <input
            type="text"
            placeholder="🔍 Search by title, content, category"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="posts-grid">
        {currentPosts.length === 0 ? (
          <p className="no-posts">No posts found.</p>
        ) : (
          currentPosts.map((post) => (
            <div key={post.id} className="post-card">
              <h3 onClick={() => handleView(post.id)}>{post.title}</h3>
              <p
                dangerouslySetInnerHTML={{
                  __html: post.content.substring(0, 120) + "...",
                }}
              ></p>
              {post.imagePath && <img src={post.imagePath} alt={post.title} />}
              {post.videoPath && <video src={post.videoPath} controls />}

              <p className="post-author">✍ By {post.user.userName}</p>

              <div className="post-actions">
                <button className="view-btn" onClick={() => handleView(post.id)}>
                  View
                </button>


                {(userRole === "Admin" || userId === post.userId) && (
                  <button className="edit-btn" onClick={() => handleEdit(post.id)}>
                    Edit
                  </button>
                )}


                {userRole === "Admin" && (
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={currentPage === i + 1 ? "active" : ""}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
