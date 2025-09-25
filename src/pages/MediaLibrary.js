import React, { useEffect, useState } from "react";
import API from "../services/axios";
import { jwtDecode } from "jwt-decode";
import { Trash2, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import "./MediaLibrary.css";

const MediaLibrary = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      setUserRole(decoded.role);
    }
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/media", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMedia(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch media");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/media/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMedia((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="media-library">
      <h2>📂 Media Library</h2>

      {loading ? (
        <p className="loading">Loading media...</p>
      ) : media.length === 0 ? (
        <p className="no-media">No media found.</p>
      ) : (
        <div className="media-grid">
          {media.map((file) => (
            <div key={file.id} className="media-card">
              <div className="media-preview">
                {file.fileType === "image" ? (
                  <img
                    src={file.filePath}
                    alt={file.fileName}
                    className="media-img"
                  />
                ) : (
                  <video
                    src={file.filePath}
                    controls
                    className="media-video"
                  />
                )}

                <span className="file-badge">
                  {file.fileType === "image" ? <ImageIcon size={14} /> : <VideoIcon size={14} />}
                  {file.fileType}
                </span>
              </div>

              <div className="media-info">
                <p className="file-name">{file.fileName}</p>

                {userRole === "Admin" && (
                  <button
                    onClick={() => handleDelete(file.id)}
                    className="delete-btn"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;
