"use client";

import { useState, useEffect, useRef } from "react";

const CREDENTIALS = {
  Ibharim_admin: "password",
};

const FLAG = "CTF{yougottheaccess}";

const BOOT_LINES = [
  "AL-QAEDA SECURE NETWORK v2.1 — CLASSIFIED",
  "Initializing encrypted tunnel... [OK]",
  "Loading cell member registry... [OK]",
  "Connecting to Hamburg node... [OK]",
  "Bypassing NSA intercept filters... [OK]",
  "Loading mission assets — OPERATION BOJINKA II... [OK]",
  "WARNING: Unauthorized access will be traced.",
  "Authentication required. Proceed carefully.",
];

export default function LoginPage() {
  const [phase, setPhase] = useState("boot"); // boot | login | flag
  const [bootIndex, setBootIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [scanLine, setScanLine] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const inputRef = useRef(null);

  // Boot sequence
  useEffect(() => {
    if (phase !== "boot") return;
    if (bootIndex >= BOOT_LINES.length) {
      setTimeout(() => setPhase("login"), 600);
      return;
    }
    const timer = setTimeout(() => {
      setDisplayedLines((p) => [...p, BOOT_LINES[bootIndex]]);
      setBootIndex((i) => i + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [bootIndex, phase]);

  // Scanline animation
  useEffect(() => {
    const id = setInterval(() => setScanLine((s) => (s + 1) % 100), 20);
    return () => clearInterval(id);
  }, []);

  // Occasional glitch
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 120);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    const expected = CREDENTIALS[username.trim()];
    if (expected && password === expected) {
      setPhase("flag");
    } else {
      setError("ACCESS DENIED — INVALID CREDENTIALS");
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setError("");
      }, 1000);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #000; }

        .root {
          min-height: 100vh;
          background: #000;
          color: #00ff41;
          font-family: 'Share Tech Mono', monospace;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        /* CRT overlay */
        .root::before {
          content: '';
          position: fixed; inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.25) 2px,
            rgba(0,0,0,0.25) 4px
          );
          pointer-events: none;
          z-index: 50;
        }

        /* Moving scanline */
        .scanline {
          position: fixed;
          left: 0; right: 0;
          height: 3px;
          background: rgba(0,255,65,0.08);
          pointer-events: none;
          z-index: 51;
          transition: top 0s;
        }

        /* Vignette */
        .root::after {
          content: '';
          position: fixed; inset: 0;
          background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.85) 100%);
          pointer-events: none;
          z-index: 49;
        }

        .container {
          width: min(600px, 94vw);
          padding: 2rem;
          border: 1px solid #00ff41;
          box-shadow: 0 0 30px rgba(0,255,65,0.15), inset 0 0 30px rgba(0,255,65,0.03);
          position: relative;
          z-index: 10;
          background: rgba(0,10,0,0.95);
        }

        .glitch { animation: glitch 0.12s steps(2) forwards; }
        @keyframes glitch {
          0%   { transform: translate(-2px, 1px) skewX(-1deg); filter: hue-rotate(90deg); }
          33%  { transform: translate(2px, -1px) skewX(2deg); }
          66%  { transform: translate(-1px, 2px); filter: hue-rotate(-90deg); }
          100% { transform: none; filter: none; }
        }

        .header {
          text-align: center;
          margin-bottom: 2rem;
          border-bottom: 1px solid #00ff4133;
          padding-bottom: 1.2rem;
        }

        .logo {
          font-family: 'VT323', monospace;
          font-size: clamp(1.4rem, 4vw, 2rem);
          color: #ff3300;
          letter-spacing: 0.15em;
          text-shadow: 0 0 10px #ff3300, 0 0 20px #ff330066;
          margin-bottom: 0.3rem;
        }

        .subtitle {
          font-size: 0.65rem;
          color: #00ff4188;
          letter-spacing: 0.2em;
        }

        /* Boot */
        .boot-line {
          font-size: 0.78rem;
          line-height: 1.8;
          color: #00ff41cc;
        }
        .boot-line:last-child { color: #00ff41; }
        .cursor::after {
          content: '█';
          animation: blink 0.9s step-end infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }

        /* Form */
        .field { margin-bottom: 1.2rem; }
        .label {
          display: block;
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: #00ff4199;
          margin-bottom: 0.4rem;
        }
        .input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #00ff4155;
          color: #00ff41;
          font-family: 'Share Tech Mono', monospace;
          font-size: 1rem;
          padding: 0.3rem 0;
          outline: none;
          transition: border-color 0.2s;
          caret-color: #00ff41;
        }
        .input:focus { border-bottom-color: #00ff41; }

        .btn {
          width: 100%;
          margin-top: 0.5rem;
          padding: 0.7rem;
          background: transparent;
          border: 1px solid #00ff41;
          color: #00ff41;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.9rem;
          letter-spacing: 0.2em;
          cursor: pointer;
          transition: background 0.2s, box-shadow 0.2s;
        }
        .btn:hover {
          background: rgba(0,255,65,0.08);
          box-shadow: 0 0 10px rgba(0,255,65,0.3);
        }

        .error {
          color: #ff3300;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          margin-top: 0.8rem;
          text-align: center;
          text-shadow: 0 0 6px #ff3300;
        }

        .shake { animation: shake 0.5s; }
        @keyframes shake {
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-8px)}
          40%{transform:translateX(8px)}
          60%{transform:translateX(-6px)}
          80%{transform:translateX(6px)}
        }

        .footer {
          margin-top: 1.5rem;
          border-top: 1px solid #00ff4122;
          padding-top: 0.8rem;
          font-size: 0.6rem;
          color: #00ff4144;
          text-align: center;
          letter-spacing: 0.12em;
        }

        /* Flag */
        .flag-box {
          text-align: center;
          padding: 1rem 0;
        }
        .flag-title {
          font-family: 'VT323', monospace;
          font-size: 2rem;
          color: #00ff41;
          text-shadow: 0 0 15px #00ff41;
          margin-bottom: 1rem;
        }
        .flag-value {
          display: inline-block;
          background: rgba(0,255,65,0.07);
          border: 1px solid #00ff41;
          padding: 0.6rem 1rem;
          font-size: 1rem;
          color: #00ff41;
          letter-spacing: 0.08em;
          word-break: break-all;
          box-shadow: 0 0 20px rgba(0,255,65,0.2);
        }
        .flag-msg {
          margin-top: 1rem;
          font-size: 0.7rem;
          color: #00ff4199;
          letter-spacing: 0.15em;
        }
        .pulse { animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse {
          0%,100%{box-shadow:0 0 15px rgba(0,255,65,0.2);}
          50%{box-shadow:0 0 40px rgba(0,255,65,0.5);}
        }
      `}</style>

      <div className={`root${glitch ? " glitch" : ""}`}>
        {/* Moving scanline */}
        <div className="scanline" style={{ top: `${scanLine}%` }} />

        <div className={`container${shake ? " shake" : ""}`}>
          <div className="header">
            <div className="logo">☪ AL-QAEDA SECURE NODE ☪</div>
            <div className="subtitle">
              INTERNAL OPERATIONS TERMINAL — CLASSIFIED TS/SCI
            </div>
          </div>

          {phase === "boot" && (
            <div>
              {displayedLines.map((line, i) => (
                <div key={i} className="boot-line">
                  &gt; {line}
                </div>
              ))}
              <div className="boot-line cursor" />
            </div>
          )}

          {phase === "login" && (
            <form onSubmit={handleLogin} autoComplete="off">
              <div className="field">
                <label className="label">OPERATIVE ID</label>
                <input
                  className="input"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="enter operative codename"
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <label className="label">PASSPHRASE</label>
                <input
                  className="input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="enter decrypted passphrase"
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="btn">
                [ AUTHENTICATE ]
              </button>
              {error && <div className="error">{error}</div>}
              <div className="footer">
                ALL CONNECTIONS LOGGED · UNAUTHORIZED ACCESS PROSECUTED UNDER
                MILITARY LAW
                <br />
                NODE: 192.168.0.1 · ENCRYPTION: AES-256 · SESSION EXPIRES: 0300
                UTC
              </div>
            </form>
          )}

          {phase === "flag" && (
            <div className="flag-box pulse">
              <div className="flag-title">✓ ACCESS GRANTED</div>
              <div
                style={{
                  marginBottom: "1rem",
                  fontSize: "0.75rem",
                  color: "#00ff4199",
                  letterSpacing: "0.15em",
                }}
              >
                WELCOME, OPERATIVE. MISSION BRIEFING UNLOCKED.
              </div>
              <div className="flag-value">{FLAG}</div>
              <div className="flag-msg">
                SUBMIT THIS FLAG TO YOUR HANDLER. ALLAHU AKBAR.
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
