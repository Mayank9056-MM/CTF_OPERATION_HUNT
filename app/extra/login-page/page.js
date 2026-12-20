"use client";

import { useState, useEffect } from "react";

const BOOT_LINES = [
  "[INIT]  PHANTOM NETWORK INTERFACE v3.7",
  "[INIT]  Loading encrypted comms layer... OK",
  "[INIT]  Verifying cell operative registry... OK",
  "[INIT]  Establishing secure relay — Hamburg node... OK",
  "[INIT]  Bypassing perimeter intercepts... OK",
  "[WARN]  All access attempts are monitored and logged.",
  "[WARN]  Unauthorized entry will trigger immediate lockdown.",
  "[SYS]   Identity verification required to continue.",
];

export default function LoginPage() {
  const [phase, setPhase] = useState("boot");
  const [bootIndex, setBootIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [flag, setFlag] = useState("");

  useEffect(() => {
    if (phase !== "boot") return;
    if (bootIndex >= BOOT_LINES.length) {
      setTimeout(() => setPhase("login"), 700);
      return;
    }
    const t = setTimeout(() => {
      setDisplayedLines((p) => [...p, BOOT_LINES[bootIndex]]);
      setBootIndex((i) => i + 1);
    }, 380);
    return () => clearTimeout(t);
  }, [bootIndex, phase]);

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/extra-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setPhase("flag");
        setFlag(data.flag);
      } else {
        setError(data.message || "// ACCESS DENIED — CREDENTIALS INVALID");
        setShake(true);
        setTimeout(() => { setShake(false); setError(""); }, 1200);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0a0000;
          font-family: 'Share Tech Mono', monospace;
        }

        .page {
          min-height: 100vh;
          background: #0a0000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          color: #cc2200;
        }

        /* ── top bar ── */
        .topbar {
          width: min(640px, 100%);
          display: flex;
          justify-content: space-between;
          font-size: 0.62rem;
          color: #661100;
          letter-spacing: 0.12em;
          margin-bottom: 0.5rem;
          padding: 0 2px;
        }

        /* ── main panel ── */
        .panel {
          width: min(640px, 100%);
          border: 1px solid #440000;
          background: #0f0000;
        }

        /* header strip */
        .panel-header {
          background: #1a0000;
          border-bottom: 1px solid #440000;
          padding: 0.9rem 1.4rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }
        .panel-header-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #cc2200;
          box-shadow: 0 0 6px #cc2200;
          flex-shrink: 0;
        }
        .panel-title {
          font-size: 0.72rem;
          letter-spacing: 0.25em;
          color: #cc2200;
        }
        .panel-classify {
          margin-left: auto;
          font-size: 0.6rem;
          color: #661100;
          letter-spacing: 0.15em;
        }

        /* body */
        .panel-body {
          padding: 1.6rem 1.4rem;
        }

        /* ── boot ── */
        .boot-line {
          font-size: 0.76rem;
          line-height: 2;
          color: #aa1100;
        }
        .boot-line.warn { color: #ff4400; }
        .boot-line.sys  { color: #882200; }
        .cursor {
          display: inline-block;
          width: 9px; height: 15px;
          background: #cc2200;
          vertical-align: middle;
          animation: blink 1s step-end infinite;
          margin-left: 3px;
        }
        @keyframes blink { 50% { opacity: 0; } }

        /* ── divider ── */
        .divider {
          border: none;
          border-top: 1px solid #2a0000;
          margin: 1.2rem 0;
        }

        /* ── form ── */
        .section-label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: #661100;
          margin-bottom: 1.2rem;
        }

        .field { margin-bottom: 1.1rem; }
        .field-label {
          display: block;
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: #882200;
          margin-bottom: 0.35rem;
        }
        .field-row {
          display: flex;
          align-items: center;
          border: 1px solid #330000;
          background: #0a0000;
          padding: 0 0.6rem;
        }
        .field-row:focus-within {
          border-color: #cc2200;
        }
        .field-prefix {
          font-size: 0.85rem;
          color: #551100;
          margin-right: 0.4rem;
          user-select: none;
          flex-shrink: 0;
        }
        .field-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #ff4422;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.9rem;
          padding: 0.5rem 0;
          caret-color: #cc2200;
        }
        .field-input::placeholder { color: #441100; }

        .btn {
          width: 100%;
          margin-top: 0.4rem;
          padding: 0.65rem 1rem;
          background: #1a0000;
          border: 1px solid #cc2200;
          color: #cc2200;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          letter-spacing: 0.3em;
          cursor: pointer;
          transition: background 0.15s;
          text-align: center;
        }
        .btn:hover { background: #2a0000; }
        .btn:active { background: #330000; }

        .error-line {
          margin-top: 0.9rem;
          font-size: 0.7rem;
          color: #ff2200;
          letter-spacing: 0.1em;
        }

        .shake { animation: shake 0.45s; }
        @keyframes shake {
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-7px)}
          40%{transform:translateX(7px)}
          60%{transform:translateX(-5px)}
          80%{transform:translateX(5px)}
        }

        /* ── footer strip ── */
        .panel-footer {
          border-top: 1px solid #220000;
          background: #0c0000;
          padding: 0.5rem 1.4rem;
          display: flex;
          justify-content: space-between;
          font-size: 0.58rem;
          color: #440000;
          letter-spacing: 0.1em;
        }

        /* ── flag ── */
        .flag-section { padding: 0.5rem 0 1rem; }
        .flag-status {
          font-size: 0.7rem;
          color: #882200;
          letter-spacing: 0.15em;
          margin-bottom: 1.2rem;
        }
        .flag-label {
          font-size: 0.6rem;
          color: #661100;
          letter-spacing: 0.2em;
          margin-bottom: 0.4rem;
        }
        .flag-value {
          display: block;
          padding: 0.7rem 0.8rem;
          background: #0a0000;
          border: 1px solid #cc2200;
          color: #ff4422;
          font-size: 1rem;
          letter-spacing: 0.06em;
          word-break: break-all;
        }
        .flag-note {
          margin-top: 1rem;
          font-size: 0.62rem;
          color: #551100;
          letter-spacing: 0.12em;
        }
      `}</style>

      <div className="page">

        <div className="topbar">
          <span>NODE: 192.168.0.1</span>
          <span>ENC: AES-256-GCM</span>
          <span>SESSION: ACTIVE</span>
          <span>UTC 03:17:44</span>
        </div>

        <div className={`panel${shake ? " shake" : ""}`}>

          {/* Header */}
          <div className="panel-header">
            <div className="panel-header-dot" />
            <span className="panel-title">PHANTOM CELL — SECURE TERMINAL</span>
            <span className="panel-classify">TS/SCI // NOFORN</span>
          </div>

          {/* Body */}
          <div className="panel-body">

            {phase === "boot" && (
              <div>
                {displayedLines.map((line, i) => {
                  const cls = line.startsWith("[WARN]") ? "warn" : line.startsWith("[SYS]") ? "sys" : "";
                  return (
                    <div key={i} className={`boot-line ${cls}`}>{line}</div>
                  );
                })}
                {bootIndex < BOOT_LINES.length && (
                  <div className="boot-line">
                    {BOOT_LINES[bootIndex]?.slice(0, 6)}<span className="cursor" />
                  </div>
                )}
              </div>
            )}

            {phase === "login" && (
              <form onSubmit={handleLogin} autoComplete="off">
                <div className="section-label">{"// IDENTITY VERIFICATION REQUIRED"}</div>

                <div className="field">
                  <label className="field-label">OPERATIVE ID</label>
                  <div className="field-row">
                    <span className="field-prefix">&gt;</span>
                    <input
                      className="field-input"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="codename"
                      spellCheck={false}
                      autoComplete="off"
                    />
                  </div>
                </div>

                <div className="field">
                  <label className="field-label">PASSPHRASE</label>
                  <div className="field-row">
                    <span className="field-prefix">&gt;</span>
                    <input
                      className="field-input"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="decrypted key"
                      autoComplete="off"
                    />
                  </div>
                </div>

                <button type="submit" className="btn">AUTHENTICATE</button>

                {error && <div className="error-line">{error}</div>}
              </form>
            )}

            {phase === "flag" && (
              <div className="flag-section">
                <div className="flag-status">{"// ACCESS GRANTED — IDENTITY CONFIRMED"}</div>
                <hr className="divider" />
                <div className="flag-label">MISSION FLAG — SUBMIT TO HANDLER</div>
                <span className="flag-value">{flag}</span>
                <div className="flag-note">
                  &gt; Debrief scheduled. Destroy credentials after use.
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="panel-footer">
            <span>ALL ACTIVITY LOGGED</span>
            <span>UNAUTHORIZED ACCESS IS A FEDERAL OFFENSE</span>
          </div>

        </div>

        <div className="topbar" style={{ marginTop: "0.5rem", marginBottom: 0 }}>
          <span>PHANTOM NETWORK INTERFACE v3.7</span>
          <span>© CLASSIFIED</span>
        </div>

      </div>
    </>
  );
}