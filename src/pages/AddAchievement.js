import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AddAchievement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Academics",
    imageUrl: "",
    date: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!auth.currentUser) {
        throw new Error("You must be logged in to add an achievement.");
      }

      await addDoc(collection(db, "achievements"), {
        uid: auth.currentUser.uid,
        title: formData.title,
        description: formData.description,
        category: formData.category,
        imageUrl: formData.imageUrl,
        date: formData.date,
        createdAt: new Date()
      });

      navigate("/portfolio");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Achievement</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Achievement Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required></textarea>
        </div>
        
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="Academics">Academics</option>
            <option value="Sports">Sports</option>
            <option value="Extracurricular">Extracurricular</option>
            <option value="Technical">Technical/Coding</option>
            <option value="Cultural">Cultural</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Certificate/Proof Image URL</label>
          <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" />
          <small style={{ color: "#666", marginTop: "0.25rem", display: "block" }}>
            Paste a public link to your certificate image (Firebase Storage is disabled).
          </small>
        </div>
        
        <div className="form-group">
          <label>Date of Achievement</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </div>
        
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Saving..." : "Save Achievement"}
        </button>
      </form>
    </div>
  );
};

export default AddAchievement;
