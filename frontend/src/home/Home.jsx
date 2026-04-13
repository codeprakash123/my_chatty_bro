import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MessageContainer from './components/MessageContainer';

const Home = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const handelUserSelect = (user) => {
    setSelectedUser(user);
    setIsSidebarVisible(false);
  };

  const handelShowSidebar = () => {
    setIsSidebarVisible(true);
    setSelectedUser(null);
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      backgroundColor: 'var(--wa-bg-deep)',
    }}>
      {/* WhatsApp-style top green bar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '127px',
        background: 'var(--wa-green)',
        zIndex: 0,
      }} />

      {/* Main container */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        width: '100%',
        maxWidth: '1600px',
        height: '100vh',
        margin: '0 auto',
        boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
      }}>
        {/* Sidebar */}
        <div
          className={`${isSidebarVisible ? 'flex' : 'hidden'} md:flex`}
          style={{
            width: 'var(--wa-sidebar-width)',
            minWidth: '320px',
            maxWidth: '440px',
            flexDirection: 'column',
            backgroundColor: 'var(--wa-bg-panel)',
            borderRight: '1px solid var(--wa-border)',
            height: '100%',
            flexShrink: 0,
          }}
        >
          <Sidebar onSelectUser={handelUserSelect} />
        </div>

        {/* Message Area */}
        <div
          className={`${selectedUser || !isSidebarVisible ? 'flex' : 'hidden'} md:flex`}
          style={{
            flex: 1,
            flexDirection: 'column',
            height: '100%',
            minWidth: 0,
          }}
        >
          <MessageContainer onBackUser={handelShowSidebar} />
        </div>
      </div>
    </div>
  );
};

export default Home;
