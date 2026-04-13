import React from 'react';

const LogoutModal = ({ isOpen, onClose, onConfirm, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--wa-text-primary)', marginBottom: '12px' }}>
          Log out?
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--wa-text-secondary)', lineHeight: '1.5', marginBottom: '24px' }}>
          Are you sure you want to log out from Chattrix? You will need to sign in again to access your messages.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              border: 'none',
              background: 'transparent',
              color: 'var(--wa-text-secondary)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              fontFamily: 'var(--wa-font)',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--wa-text-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--wa-text-secondary)'}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              border: 'none',
              background: '#ea4335',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--wa-font)',
              opacity: loading ? 0.7 : 1,
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {loading && <div className="wa-spinner-sm" style={{ borderTopColor: 'white', borderColor: 'rgba(255,255,255,0.3)' }}></div>}
            {loading ? 'Logging out...' : 'Log out'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
