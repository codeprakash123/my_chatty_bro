import React from 'react';
import { IoArrowBackSharp } from 'react-icons/io5';

const ProfileDrawer = ({ user, isOpen, onClose }) => {
  if (!isOpen || !user) return null;

  return (
    <div className="profile-drawer">
      {/* Header */}
      <div className="profile-drawer-header">
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--wa-text-primary)',
            cursor: 'pointer',
            fontSize: '22px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <IoArrowBackSharp />
        </button>
        <span style={{ fontSize: '19px', fontWeight: '500', color: 'var(--wa-text-primary)' }}>
          Profile
        </span>
      </div>

      {/* Avatar Section */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        padding: '28px 20px',
        background: 'var(--wa-bg-deep)'
      }}>
        <div style={{
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          overflow: 'hidden',
          marginBottom: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}>
          <img
            src={user.profilepic}
            alt={user.username}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <h2 style={{ 
          fontSize: '22px', 
          fontWeight: '600', 
          color: 'var(--wa-text-primary)',
          marginBottom: '4px'
        }}>
          {user.fullname || user.username}
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--wa-text-secondary)' }}>
          {user.email || ''}
        </p>
      </div>

      {/* Info Sections */}
      <div style={{ padding: '14px 30px', background: 'var(--wa-bg-panel)', marginTop: '10px' }}>
        <label style={{ 
          fontSize: '13px', 
          color: 'var(--wa-green)', 
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'block',
          marginBottom: '6px'
        }}>
          Username
        </label>
        <p style={{ fontSize: '16px', color: 'var(--wa-text-primary)' }}>
          @{user.username}
        </p>
      </div>

      <div style={{ padding: '14px 30px', background: 'var(--wa-bg-panel)', marginTop: '10px' }}>
        <label style={{ 
          fontSize: '13px', 
          color: 'var(--wa-green)', 
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'block',
          marginBottom: '6px'
        }}>
          About
        </label>
        <p style={{ fontSize: '16px', color: 'var(--wa-text-primary)' }}>
          Hey there! I am using Chattrix 💬
        </p>
      </div>

      <div style={{ padding: '14px 30px', background: 'var(--wa-bg-panel)', marginTop: '10px' }}>
        <label style={{ 
          fontSize: '13px', 
          color: 'var(--wa-green)', 
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'block',
          marginBottom: '6px'
        }}>
          Email
        </label>
        <p style={{ fontSize: '16px', color: 'var(--wa-text-primary)' }}>
          {user.email || 'Not available'}
        </p>
      </div>

      {/* Encryption notice */}
      <div style={{ 
        padding: '20px 30px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px',
        marginTop: '10px',
        background: 'var(--wa-bg-panel)'
      }}>
        <span style={{ fontSize: '20px' }}>🔒</span>
        <div>
          <p style={{ fontSize: '14px', color: 'var(--wa-text-primary)' }}>Encryption</p>
          <p style={{ fontSize: '13px', color: 'var(--wa-text-secondary)', marginTop: '2px' }}>
            Messages are end-to-end encrypted. No one outside of this chat can read them.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileDrawer;
