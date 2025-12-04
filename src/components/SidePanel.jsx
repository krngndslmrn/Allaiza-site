import React, { useState } from 'react';

const SidePanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userActivity, setUserActivity] = useState([
    {
      id: 1,
      action: 'Viewed Tesla Model S',
      timestamp: '2 minutes ago',
      icon: '👁️'
    },
    {
      id: 2,
      action: 'Added to Favorites',
      timestamp: '15 minutes ago',
      icon: '❤️'
    },
    {
      id: 3,
      action: 'Filled Contact Form',
      timestamp: '1 hour ago',
      icon: '✉️'
    },
    {
      id: 4,
      action: 'Viewed Listing Page',
      timestamp: '2 hours ago',
      icon: '🚗'
    },
    {
      id: 5,
      action: 'Visited Website',
      timestamp: '3 hours ago',
      icon: '🌐'
    }
  ]);

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  const clearActivity = () => {
    setUserActivity([]);
  };

  return (
    <>
      {/* Toggle Button */}
      <button className="side-panel-toggle" onClick={togglePanel} title="Activity Panel">
        📋
      </button>

      {/* Side Panel */}
      <div className={`side-panel ${isOpen ? 'open' : ''}`}>
        <div className="side-panel-header">
          <h2>Activity</h2>
          <button className="side-panel-close" onClick={togglePanel}>✕</button>
        </div>

        {/* User Info Section */}
        <div className="side-panel-user-info">
          <div className="user-avatar">👤</div>
          <div className="user-details">
            <h3>Guest User</h3>
            <p>Welcome to AutoDrive</p>
          </div>
        </div>

        {/* Activity List */}
        <div className="side-panel-content">
          <div className="activity-header">
            <h3>Recent Activity</h3>
            {userActivity.length > 0 && (
              <button className="clear-activity" onClick={clearActivity} title="Clear all">
                🗑️
              </button>
            )}
          </div>

          {userActivity.length > 0 ? (
            <div className="activity-list">
              {userActivity.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-info">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-time">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-activity">
              <p>No recent activity</p>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="side-panel-stats">
          <div className="stat">
            <span className="stat-number">12</span>
            <span className="stat-label">Cars Viewed</span>
          </div>
          <div className="stat">
            <span className="stat-number">3</span>
            <span className="stat-label">Favorites</span>
          </div>
          <div className="stat">
            <span className="stat-number">2</span>
            <span className="stat-label">Forms Filled</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="side-panel-links">
          <h3>Quick Links</h3>
          <a href="/" className="quick-link">🏠 Home</a>
          <a href="/listing" className="quick-link">🚗 Browse Cars</a>
          <a href="/order" className="quick-link">📋 Place Order</a>
          <a href="#contact" className="quick-link">📧 Contact Us</a>
        </div>

        {/* Settings */}
        <div className="side-panel-footer">
          <button className="footer-btn">⚙️ Settings</button>
          <button className="footer-btn">🔔 Notifications</button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && <div className="side-panel-overlay" onClick={togglePanel}></div>}
    </>
  );
};

export default SidePanel;
