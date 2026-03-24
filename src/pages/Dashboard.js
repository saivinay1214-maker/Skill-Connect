import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (auth.currentUser) {
          const docRef = doc(db, "users", auth.currentUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const adminStyle = { borderColor: "#d32f2f" };
  const adminTextStyle = { color: "#d32f2f" };

  return (
    <div>
      <div className="page-header">
        <h1>Welcome, {userData?.name || "Student"}!</h1>
        <p>Manage your academic and extracurricular achievements</p>
      </div>

      <div className="dashboard-grid">
        <Link to="/add-achievement" className="card">
          <h3>Add Achievement</h3>
          <p>Record a new academic, sports, or technical accomplishment.</p>
        </Link>
        
        <Link to="/portfolio" className="card">
          <h3>My Portfolio</h3>
          <p>View and manage all your verified achievements.</p>
        </Link>

        {userData?.role === "admin" && (
          <Link to="/admin" className="card" style={adminStyle}>
            <h3 style={adminTextStyle}>Admin Dashboard</h3>
            <p>View all registered students and platform statistics.</p>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
