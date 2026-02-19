import * as React from "react";

export function CTFRegistrationEmail({ 
  firstName, 
  username, 
  email,
  playerType,
  teamName,
  websiteUrl 
}) {
  const eventDate = "February 26, 2025";
  const eventTime = "9:00 AM IST";
  const eventDuration = "48 Hours";

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');
            
            body {
              margin: 0;
              padding: 0;
              font-family: 'JetBrains Mono', monospace;
              background-color: #020617;
            }
            
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #0a0a0a;
            }
            
            .header {
              background: linear-gradient(135deg, #022c22 0%, #0a0a0a 100%);
              border-bottom: 3px solid #22c55e;
              padding: 40px 20px;
              text-align: center;
              position: relative;
            }
            
            .logo {
              font-size: 48px;
              font-weight: bold;
              color: #22c55e;
              text-shadow: 2px 2px 0px #f97316, -1px -1px 0px #22c55e;
              margin-bottom: 10px;
              letter-spacing: 4px;
            }
            
            .tagline {
              color: #f97316;
              font-size: 14px;
              letter-spacing: 3px;
              margin-top: 10px;
            }
            
            .content {
              padding: 40px 30px;
              background-color: #0f0f0f;
            }
            
            .success-badge {
              background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
              color: #000;
              padding: 15px 30px;
              border-radius: 8px;
              text-align: center;
              font-weight: bold;
              font-size: 18px;
              margin-bottom: 30px;
              border: 2px solid #22c55e;
            }
            
            .greeting {
              color: #22c55e;
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 20px;
            }
            
            .text {
              color: #86efac;
              font-size: 14px;
              line-height: 1.8;
              margin-bottom: 20px;
            }
            
            .info-box {
              background-color: #022c22;
              border: 2px solid #22c55e;
              border-left: 5px solid #22c55e;
              padding: 20px;
              margin: 25px 0;
              border-radius: 4px;
            }
            
            .info-title {
              color: #f97316;
              font-size: 12px;
              font-weight: bold;
              letter-spacing: 2px;
              margin-bottom: 10px;
            }
            
            .info-value {
              color: #22c55e;
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 5px;
            }
            
            .detail-row {
              display: flex;
              justify-content: space-between;
              padding: 12px 0;
              border-bottom: 1px solid #22c55e33;
            }
            
            .detail-label {
              color: #86efac;
              font-size: 13px;
            }
            
            .detail-value {
              color: #22c55e;
              font-size: 13px;
              font-weight: bold;
            }
            
            .cta-button {
              display: inline-block;
              background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
              color: #000;
              padding: 15px 40px;
              text-decoration: none;
              border-radius: 6px;
              font-weight: bold;
              font-size: 14px;
              margin: 10px 5px;
              border: 2px solid #22c55e;
              text-align: center;
              letter-spacing: 1px;
            }
            
            .cta-button-secondary {
              background: transparent;
              border: 2px solid #f97316;
              color: #f97316;
            }
            
            .button-container {
              text-align: center;
              margin: 30px 0;
            }
            
            .event-details {
              background: linear-gradient(135deg, #14532d 0%, #0a0a0a 100%);
              border: 2px solid #22c55e;
              padding: 25px;
              margin: 25px 0;
              border-radius: 8px;
            }
            
            .event-title {
              color: #f97316;
              font-size: 18px;
              font-weight: bold;
              text-align: center;
              margin-bottom: 20px;
              letter-spacing: 2px;
            }
            
            .rules-box {
              background-color: #1a1a1a;
              border-left: 4px solid #f97316;
              padding: 20px;
              margin: 20px 0;
            }
            
            .rule-item {
              color: #86efac;
              font-size: 13px;
              margin: 10px 0;
              padding-left: 20px;
              position: relative;
            }
            
            .rule-item:before {
              content: "▸";
              color: #22c55e;
              position: absolute;
              left: 0;
            }
            
            .footer {
              background-color: #0a0a0a;
              border-top: 2px solid #22c55e;
              padding: 30px 20px;
              text-align: center;
            }
            
            .footer-text {
              color: #86efac;
              font-size: 12px;
              line-height: 1.6;
              margin: 5px 0;
            }
            
            .footer-link {
              color: #22c55e;
              text-decoration: none;
            }
            
            .divider {
              height: 2px;
              background: linear-gradient(90deg, transparent 0%, #22c55e 50%, transparent 100%);
              margin: 30px 0;
            }
            
            .terminal-box {
              background-color: #000;
              border: 2px solid #22c55e;
              padding: 15px;
              margin: 20px 0;
              font-size: 12px;
              border-radius: 4px;
            }
            
            .terminal-line {
              color: #22c55e;
              margin: 5px 0;
            }
            
            .highlight {
              color: #f97316;
              font-weight: bold;
            }
          `}
        </style>
      </head>
      <body>
        <div className="container">
          {/* Header */}
          <div className="header">
            <div className="logo">OSINT CTF</div>
            <div className="tagline">THE OSAMA BIN LADEN HUNT</div>
          </div>

          {/* Main Content */}
          <div className="content">
            {/* Success Badge */}
            <div className="success-badge">
              ✓ REGISTRATION SUCCESSFUL
            </div>

            {/* Greeting */}
            <div className="greeting">
              Welcome Aboard, {firstName}!
            </div>

            <p className="text">
              You&apos;ve successfully registered for the <strong className="highlight">OSINT CTF 2025</strong> challenge. 
              Your journey into the world of Open Source Intelligence begins soon!
            </p>

            {/* Registration Details */}
            <div className="info-box">
              <div className="info-title">YOUR REGISTRATION DETAILS</div>
              
              <div className="detail-row">
                <span className="detail-label">Full Name:</span>
                <span className="detail-value">{firstName}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Username:</span>
                <span className="detail-value">{username}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{email}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Player Type:</span>
                <span className="detail-value">
                  {playerType === 'team' ? '👥 Team' : '👤 Individual'}
                </span>
              </div>
              
              {teamName && (
                <div className="detail-row">
                  <span className="detail-label">Team Name:</span>
                  <span className="detail-value">{teamName}</span>
                </div>
              )}
            </div>

            {/* Event Details */}
            <div className="event-details">
              <div className="event-title">📅 EVENT DETAILS</div>
              
              <div className="detail-row">
                <span className="detail-label">Event Date:</span>
                <span className="detail-value">{eventDate}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Start Time:</span>
                <span className="detail-value">{eventTime}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{eventDuration}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Challenges:</span>
                <span className="detail-value">25+ OSINT Tasks</span>
              </div>
              
              <div className="detail-row" style={{ borderBottom: 'none' }}>
                <span className="detail-label">Organized By:</span>
                <span className="detail-value">HVPM Engineering</span>
              </div>
            </div>

            {/* Terminal-style confirmation */}
            <div className="terminal-box">
              <div className="terminal-line">&gt; User authentication... [OK]</div>
              <div className="terminal-line">&gt; Registration verified... [OK]</div>
              <div className="terminal-line">&gt; User: {username} [{playerType}]</div>
              <div className="terminal-line">&gt; Status: <span style={{ color: '#22c55e' }}>REGISTERED ✓</span></div>
              <div className="terminal-line">&gt; Event start: {eventDate} {eventTime}</div>
            </div>

            <div className="divider"></div>

            {/* Call to Action Buttons */}
            <div className="button-container">
              <a href={`${websiteUrl}/login`} className="cta-button">
                LOGIN TO PLATFORM
              </a>
              <a href={`${websiteUrl}/rules`} className="cta-button cta-button-secondary">
                READ THE RULES
              </a>
            </div>

            <div className="divider"></div>

            {/* Important Rules Preview */}
            <div className="rules-box">
              <div className="info-title">⚠️ IMPORTANT RULES</div>
              
              <div className="rule-item">
                All OSINT techniques must be <strong>legal and ethical</strong>
              </div>
              <div className="rule-item">
                No hacking, no unauthorized access, no illegal activities
              </div>
              <div className="rule-item">
                Use only <strong>publicly available</strong> information
              </div>
              <div className="rule-item">
                Submit flags in format: <strong>CTF{'{'}...{'}'}</strong>
              </div>
              <div className="rule-item">
                Event starts on {eventDate} at {eventTime}
              </div>
              <div className="rule-item">
                Platform access will be granted automatically at start time
              </div>
              
              <p className="text" style={{ marginTop: '15px', fontSize: '12px' }}>
                Read the complete rules at: <a href={`${websiteUrl}/rules`} className="footer-link">{websiteUrl}/rules</a>
              </p>
            </div>

            {/* Next Steps */}
            <div className="info-box">
              <div className="info-title">🎯 WHAT&apos;S NEXT?</div>
              
              <div className="rule-item">
                <strong>Step 1:</strong> Login to the platform using your credentials
              </div>
              <div className="rule-item">
                <strong>Step 2:</strong> Review the complete rules and guidelines
              </div>
              <div className="rule-item">
                <strong>Step 3:</strong> Wait for event start on {eventDate}
              </div>
              <div className="rule-item">
                <strong>Step 4:</strong> Access challenges and start hunting!
              </div>
            </div>

            <p className="text" style={{ textAlign: 'center', marginTop: '30px' }}>
              Good luck, and may your OSINT skills be sharp! 🎯
            </p>
          </div>

          {/* Footer */}
          <div className="footer">
            <p className="footer-text" style={{ fontSize: '14px', fontWeight: 'bold', color: '#22c55e' }}>
              H.V.P.M. COLLEGE OF ENGINEERING
            </p>
            <p className="footer-text">
              OSINT CTF 2025 • The Osama Bin Laden Hunt
            </p>
            <p className="footer-text">
              Amravati, Maharashtra, India
            </p>
            
            <div className="divider" style={{ margin: '20px auto', maxWidth: '200px' }}></div>
            
            <p className="footer-text">
              <a href={`${websiteUrl}`} className="footer-link">Visit Website</a> • 
              <a href={`${websiteUrl}/rules`} className="footer-link"> Rules</a> • 
              <a href={`${websiteUrl}/login`} className="footer-link"> Login</a>
            </p>
            
            <p className="footer-text" style={{ marginTop: '20px', fontSize: '11px', color: '#666' }}>
              Questions? Contact us at <a href="mailto:ctf@hvpm.edu.in" className="footer-link">ctf@hvpm.edu.in</a>
            </p>
            
            <p className="footer-text" style={{ marginTop: '15px', fontSize: '10px', color: '#555' }}>
              This email was sent to {email} because you registered for OSINT CTF 2025.
              <br />
              If you didn&apos;t register, please ignore this email.
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}