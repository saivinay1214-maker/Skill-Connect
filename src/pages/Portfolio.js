import React, { useState, useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        if (auth.currentUser) {
          const q = query(
            collection(db, "achievements"),
            where("uid", "==", auth.currentUser.uid)
          );
          
          const querySnapshot = await getDocs(q);
          const data = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          
          // Sort data on client if index is missing
          data.sort((a, b) => new Date(b.date) - new Date(a.date));
          
          setAchievements(data);
        }
      } catch (error) {
        console.error("Error fetching achievements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  if (loading) {
    return <div className="loading">Loading portfolio...</div>;
  }

  const noImageFallback = { display: "flex", alignItems: "center", justifyContent: "center", background: "#f0f0f0", color: "#888" };

  return (
    <div>
      <div className="page-header">
        <h1>My Portfolio</h1>
        <p>Your showcased achievements and accomplishments</p>
      </div>

      {achievements.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", background: "white", borderRadius: "8px" }}>
          <h3>No achievements found</h3>
          <p style={{ margin: "1rem 0" }}>You haven't added any achievements to your portfolio yet.</p>
          <Link to="/add-achievement" className="btn-primary" style={{ display: "inline-block", width: "auto", padding: "0.5rem 1.5rem" }}>
            Add Your First Achievement
          </Link>
        </div>
      ) : (
        <div className="portfolio-grid">
          {achievements.map((item) => (
            <div key={item.id} className="achievement-card">
              {item.imageUrl ? (
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="achievement-img" 
                  onError={(e) => { e.target.style.display = "none"; }} 
                />
              ) : (
                <div className="achievement-img" style={noImageFallback}>
                  <span>No Image Provided</span>
                </div>
              )}
              <div className="achievement-content">
                <span className="achievement-category">{item.category}</span>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-date">{(new Date(item.date)).toLocaleDateString()}</p>
                <p className="achievement-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Portfolio;
