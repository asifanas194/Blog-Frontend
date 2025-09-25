import React from "react";
import API from "../services/axios";

const FileUpload = ({ onUpload }) => {
  const handleChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = localStorage.getItem("token");
      const res = await API.post("/media/upload", formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}` 
        },
      });

      onUpload(res.data.filePath);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload file");
    }
  };

  return (
    <input
      type="file"
      accept="image/*,video/*" 
      onChange={handleChange}
      style={{ padding: "8px 0" }}
    />
  );
};

export default FileUpload;
