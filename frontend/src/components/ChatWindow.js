import React, { useRef, useEffect } from 'react';
import './ChatWindow.css';
import Message from './Message';

function ChatWindow({ chat, messages }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-window">
      <div className="chat-window-header">
        <div className="chat-window-header-content">
          <div className="chat-window-avatar">
            <img src={chat.avatar} alt={chat.name} />
            {chat.isOnline && <span className="online-indicator"></span>}
          </div>
          <div className="chat-window-info">
            <h3>{chat.name}</h3>
            <span className="chat-status">
              {chat.isOnline ? 'online' : 'offline'}
            </span>
          </div>
        </div>
        <div className="chat-window-actions">
          <button className="icon-button" title="Search">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="icon-button" title="Menu">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="5" r="1"/>
              <circle cx="12" cy="12" r="1"/>
              <circle cx="12" cy="19" r="1"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="chat-window-messages">
        {messages.length === 0 ? (
          <div className="no-messages">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map(message => (
            <Message key={message.id} message={message} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default ChatWindow;

