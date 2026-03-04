import React from 'react';
import './Message.css';

function Message({ message }) {
  return (
    <div className={`message ${message.sender === 'me' ? 'message-sent' : 'message-received'}`}>
      <div className="message-bubble">
        <p className="message-text">{message.text}</p>
        <span className="message-time">{message.timestamp}</span>
        {message.sender === 'me' && (
          <span className="message-status">
            <svg viewBox="0 0 16 15" width="16" height="15">
              <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.175a.366.366 0 0 0-.063-.51z" fill="currentColor"/>
              <path d="M7.979 11.356l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l.358-.325a.319.319 0 0 0-.484-.032l-.378.483a.418.418 0 0 1-.036-.541l-1.32-1.266a.365.365 0 0 1 .484.033l.358.325a.319.319 0 0 0 .484-.032l.378-.483a.418.418 0 0 0-.036-.541l-1.32-1.266a.365.365 0 0 0-.484.033z" fill="currentColor"/>
            </svg>
          </span>
        )}
      </div>
    </div>
  );
}

export default Message;

