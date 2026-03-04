import React from 'react';
import './Settings.css';
import { useTheme } from '../contexts/ThemeContext';

function Settings({ isOpen, onClose, userEmail }) {
  const { theme, toggleTheme } = useTheme();

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="settings-overlay" onClick={handleBackdropClick}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <button className="settings-back-button" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2>Settings</h2>
        </div>

        <div className="settings-content">
          <div className="settings-profile">
            <div className="settings-avatar">
              <img
                src="https://ui-avatars.com/api/?name=Me&background=128C7E&color=fff"
                alt="Profile"
              />
            </div>
            <div className="settings-profile-info">
              <h3>Your Name</h3>
              <p>{userEmail || 'user@example.com'}</p>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Profile</span>
                <span className="settings-item-subtitle">Name, phone number, photo</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Privacy</span>
                <span className="settings-item-subtitle">Block contacts, disappearing messages</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Security</span>
                <span className="settings-item-subtitle">Two-step verification, security notifications</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Chats</span>
                <span className="settings-item-subtitle">Theme, wallpapers, chat history</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">User Interface</span>
                <span className="settings-item-subtitle">Theme appearance</span>
              </div>
              <div className="theme-toggle-container">
                <button
                  className={`theme-toggle ${theme === 'dark' ? 'active' : ''}`}
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                >
                  <div className="theme-toggle-slider"></div>
                </button>
                <span className="theme-label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
              </div>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Notifications</span>
                <span className="settings-item-subtitle">Message, group & call tones</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Storage and Data</span>
                <span className="settings-item-subtitle">Network usage, auto-download</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>

            <div className="settings-item">
              <div className="settings-item-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <div className="settings-item-content">
                <span className="settings-item-title">Help</span>
                <span className="settings-item-subtitle">Help center, contact us, privacy policy</span>
              </div>
              <svg className="settings-item-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;

