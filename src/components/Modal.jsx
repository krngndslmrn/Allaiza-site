import React, { useState } from 'react';

const Modal = ({ isOpen, onClose, title, content, icon, actions = null, size = 'medium' }) => {
  const [isSharing, setIsSharing] = useState(false);

  if (!isOpen) return null;

  const handleShare = () => {
    setIsSharing(true);
    setTimeout(() => setIsSharing(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content modal-${size}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-icon">{icon}</span>
          <h2>{title}</h2>
          <div className="modal-header-actions">
            <button className="modal-share" onClick={handleShare} title="Share">
              {isSharing ? '✓ Shared!' : '📤'}
            </button>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
        </div>
        <div className="modal-body">
          {content}
        </div>
        <div className="modal-footer">
          {actions ? (
            <>
              {actions.map((action, idx) => (
                <button 
                  key={idx} 
                  className={`btn btn-${action.type || 'secondary'}`}
                  onClick={() => {
                    action.onClick();
                    onClose();
                  }}
                >
                  {action.label}
                </button>
              ))}
              <button className="btn btn-outline" onClick={onClose}>Close</button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
