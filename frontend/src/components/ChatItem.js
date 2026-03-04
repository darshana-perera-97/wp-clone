import React from 'react';
import './ChatItem.css';

function ChatItem({ chat, isSelected, onClick }) {
  return (
    <div
      className={`chat-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="chat-item-avatar">
        <img src={chat.avatar} alt={chat.name} />
        {chat.isOnline && <span className="online-indicator"></span>}
      </div>
      <div className="chat-item-content">
        <div className="chat-item-header">
          <span className="chat-item-name">{chat.name}</span>
          <span className="chat-item-time">{chat.timestamp}</span>
        </div>
        <div className="chat-item-footer">
          <span className="chat-item-message">{chat.lastMessage}</span>
          {chat.unreadCount > 0 && (
            <span className="chat-item-unread">{chat.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatItem;

