import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    branch: '',
    skills: '',
    category: 'Academics',
    role: 'student'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create user auth
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Save additional profile details
      await setDoc(doc(db, "users", user.uid), {
        name: formData.name,
        email: formData.email,
        college: formData.college,
        branch: formData.branch,
        skills: formData.skills,
        category: formData.category,
        role: formData.role,
        createdAt: new Date()
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Register for SkillConnect</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6" />
        </div>
        
        <div className="form-group">
          <label>College/University</label>
          <input type="text" name="college" value={formData.college} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Branch/Department</label>
          <input type="text" name="branch" value={formData.branch} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Skills (comma separated)</label>
          <input type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Node.js, Python" required />
        </div>
        
        <div className="form-group">
          <label>Primary Category</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="Academics">Academics</option>
            <option value="Sports">Sports</option>
            <option value="Extracurricular">Extracurricular</option>
            <option value="Technical">Technical/Coding</option>
            <option value="Cultural">Cultural</option>
          </select>
        </div>

        <div className="form-group">
          <label>Role</label>
          <select name="role" value={formData.role} onChange={handleChange} required>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default Register;
