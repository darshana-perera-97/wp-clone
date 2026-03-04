import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import QRCodeLink from './components/QRCodeLink';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';

// Mock data for chats
const initialChats = [
  {
    id: 1,
    name: 'John Doe',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=128C7E&color=fff',
    lastMessage: 'Hey, how are you?',
    timestamp: '10:30 AM',
    unreadCount: 2,
    isOnline: true
  },
  {
    id: 2,
    name: 'Jane Smith',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=25D366&color=fff',
    lastMessage: 'See you tomorrow!',
    timestamp: '9:15 AM',
    unreadCount: 0,
    isOnline: true
  },
  {
    id: 3,
    name: 'Alice Johnson',
    avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=34B7F1&color=fff',
    lastMessage: 'Thanks for the help!',
    timestamp: 'Yesterday',
    unreadCount: 1,
    isOnline: false
  },
  {
    id: 4,
    name: 'Bob Williams',
    avatar: 'https://ui-avatars.com/api/?name=Bob+Williams&background=FF6B6B&color=fff',
    lastMessage: 'Can we meet today?',
    timestamp: 'Yesterday',
    unreadCount: 0,
    isOnline: true
  },
  {
    id: 5,
    name: 'Charlie Brown',
    avatar: 'https://ui-avatars.com/api/?name=Charlie+Brown&background=4ECDC4&color=fff',
    lastMessage: 'Great work on the project!',
    timestamp: '2 days ago',
    unreadCount: 0,
    isOnline: false
  }
];

// Mock messages for each chat
const initialMessages = {
  1: [
    { id: 1, text: 'Hey, how are you?', sender: 'other', timestamp: '10:30 AM' },
    { id: 2, text: 'I\'m doing great, thanks!', sender: 'me', timestamp: '10:32 AM' },
    { id: 3, text: 'That\'s awesome!', sender: 'other', timestamp: '10:33 AM' }
  ],
  2: [
    { id: 1, text: 'See you tomorrow!', sender: 'other', timestamp: '9:15 AM' }
  ],
  3: [
    { id: 1, text: 'Thanks for the help!', sender: 'other', timestamp: 'Yesterday' }
  ],
  4: [
    { id: 1, text: 'Can we meet today?', sender: 'other', timestamp: 'Yesterday' }
  ],
  5: [
    { id: 1, text: 'Great work on the project!', sender: 'other', timestamp: '2 days ago' }
  ]
};

function App() {
  const [authState, setAuthState] = useState('login'); // 'login', 'qr-link', 'authenticated'
  const [userEmail, setUserEmail] = useState('');
  const [chats, setChats] = useState(initialChats);
  const [selectedChat, setSelectedChat] = useState(chats[0]);
  const [messages, setMessages] = useState(initialMessages);

  const handleLogin = (credentials) => {
    setUserEmail(credentials.email);
    setAuthState('qr-link');
  };

  const handleQRLinked = () => {
    setAuthState('authenticated');
  };

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
    // Mark as read when selected
    setChats(prevChats =>
      prevChats.map(c => c.id === chat.id ? { ...c, unreadCount: 0 } : c)
    );
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: text.trim(),
      sender: 'me',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    };

    setMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
    }));

    // Update last message in chat list
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === selectedChat.id
          ? { ...chat, lastMessage: text.trim(), timestamp: newMessage.timestamp }
          : chat
      )
    );
  };

  // Show login screen
  if (authState === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  // Show QR code linking screen
  if (authState === 'qr-link') {
    return <QRCodeLink onLinked={handleQRLinked} userEmail={userEmail} />;
  }

  // Show main WhatsApp app
  return (
    <div className="whatsapp-app">
      <Sidebar
        chats={chats}
        selectedChat={selectedChat}
        onChatSelect={handleChatSelect}
        userEmail={userEmail}
      />
      <div className="chat-container">
        {selectedChat ? (
          <>
            <ChatWindow
              chat={selectedChat}
              messages={messages[selectedChat.id] || []}
            />
            <MessageInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="no-chat-content">
              <div className="whatsapp-icon">💬</div>
              <h2>WhatsApp Web</h2>
              <p>Select a chat to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
