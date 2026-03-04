import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './QRCodeLink.css';

function QRCodeLink({ onLinked, userEmail }) {
  const [qrValue, setQrValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLinked, setIsLinked] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    // Generate a unique QR code value (simulating session token)
    const generateQRValue = () => {
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(2, 15);
      return `whatsapp-web-${timestamp}-${random}-${userEmail}`;
    };

    setQrValue(generateQRValue());
    setIsLoading(false);

    // Simulate QR code scanning and linking
    // In real app, this would poll the backend to check if QR was scanned
    const checkLinkStatus = () => {
      // Simulate linking after 3-5 seconds (for demo)
      const linkDelay = Math.random() * 2000 + 3000;
      setTimeout(() => {
        setIsLinked(true);
        setTimeout(() => {
          onLinked();
        }, 1500);
      }, linkDelay);
    };

    checkLinkStatus();
  }, [refreshCount, userEmail, onLinked]);

  const handleRefresh = () => {
    setIsLoading(true);
    setIsLinked(false);
    setRefreshCount(prev => prev + 1);
  };

  return (
    <div className="qr-link-container">
      <div className="qr-link-box">
        <div className="qr-link-header">
          <h2>Link your phone</h2>
          <p>Scan this QR code with your phone to link your account</p>
        </div>

        <div className="qr-code-wrapper">
          {isLoading ? (
            <div className="qr-loading">
              <div className="spinner"></div>
              <p>Generating QR code...</p>
            </div>
          ) : isLinked ? (
            <div className="qr-linked">
              <div className="success-icon">✓</div>
              <p>Account linked successfully!</p>
            </div>
          ) : (
            <>
              <div className="qr-code-container">
                <QRCodeSVG
                  value={qrValue}
                  size={264}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#000000"
                />
              </div>
              <div className="qr-instructions">
                <ol>
                  <li>Open WhatsApp on your phone</li>
                  <li>Tap <strong>Menu</strong> or <strong>Settings</strong> and select <strong>Linked Devices</strong></li>
                  <li>Tap <strong>Link a Device</strong></li>
                  <li>Point your phone at this screen to capture the QR code</li>
                </ol>
              </div>
            </>
          )}
        </div>

        {!isLinked && (
          <div className="qr-link-footer">
            <button onClick={handleRefresh} className="refresh-button">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.48L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
              </svg>
              Refresh QR code
            </button>
          </div>
        )}

        <div className="qr-link-info">
          <p>Keep your phone connected to use WhatsApp on multiple devices.</p>
        </div>
      </div>
    </div>
  );
}

export default QRCodeLink;

