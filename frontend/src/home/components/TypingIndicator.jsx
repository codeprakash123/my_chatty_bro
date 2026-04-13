import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="flex items-start px-[63px] mb-1 animate-fade-in">
      <div className="msg-bubble msg-in">
        <div className="typing-indicator">
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
