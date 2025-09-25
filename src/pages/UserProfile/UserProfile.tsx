import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import './UserProfile.css';

const UserProfile: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: state.userProfile.name,
    email: state.userProfile.email,
    avatar: state.userProfile.avatar
  });

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_USER_PROFILE',
      payload: formData
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: state.userProfile.name,
      email: state.userProfile.email,
      avatar: state.userProfile.avatar
    });
    setIsEditing(false);
  };

  return (
    <div className="container">
      <div className="profile-container">
        <h1>User Profile</h1>
        
        <div className="profile-card">
          {!isEditing ? (
            // View Mode
            <div className="profile-view">
              <div className="avatar-section">
                <div className="avatar">
                  {state.userProfile.avatar ? (
                    <img src={state.userProfile.avatar} alt="Avatar" />
                  ) : (
                    <span>{state.userProfile.name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
              </div>
              
              <div className="profile-info">
                <div className="info-item">
                  <label>Name:</label>
                  <span>{state.userProfile.name}</span>
                </div>
                <div className="info-item">
                  <label>Email:</label>
                  <span>{state.userProfile.email || 'Not set'}</span>
                </div>
              </div>
              
              <button 
                className="btn btn-primary"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            </div>
          ) : (
            // Edit Mode
            <div className="profile-edit">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="avatar">Avatar URL</label>
                <input
                  type="url"
                  id="avatar"
                  value={formData.avatar}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  placeholder="Paste image URL for avatar"
                />
              </div>
              
              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleSave}>
                  Save Changes
                </button>
                <button className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="profile-note">
          <p>💡 <strong>Note:</strong> Your name will be automatically used as the "Created By" field when you create new tasks.</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;