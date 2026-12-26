import { useState, useEffect } from 'react';
import { getHistory } from '../utils/history.js';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getHistory());
  }, [])

  const urlCount = history.filter(
    scan => scan.type === "URL"
    ).length;
  
    const messageCount = history.filter(
    scan => scan.type === "Message"
    ).length;

    const recentScans = history.slice(0, 5);
  return (
  <>
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h2>Security Overview</h2>
          </div>
          <div className="status">
            <span className="status-dot"></span>
            Analysis Engine Ready
          </div>
        </header>

        <section className="welcome">
          <p className="eyebrow">THREAT INTELLIGENCE PLATFORM</p>
          <h1>See beyond the <span>surface.</span></h1>
          <p>
            Analyse suspicious URLs and messages.
            Understand threats before they become risks.
          </p>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Scans</p>
            <h2>{history.length}</h2>
            <span>All-time analyses</span>
          </div>

          <div className="stat-card">
            <p>High Risk</p>
            <h2>0</h2>
            <span>High-risk findings</span>
          </div>

          <div className="stat-card">
            <p>URLs Analysed</p>
            <h2>{urlCount}</h2>
            <span>URL inspections</span>
          </div>

          <div className="stat-card">
            <p>Messages Analysed</p>
            <h2>{messageCount}</h2>
            <span>Message inspections</span>
          </div>
        </section>

        <section className="analyzer-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">QUICK ANALYSIS</p>
              <h2>Start an investigation</h2>
            </div>
            <span className="live-tag">● LIVE ENGINE</span>
          </div>

          <div className="analyzer-grid">
            <div onClick={() => navigate('url-analyzer')} className="analyzer-card">
              <div className="card-icon">↗</div>
              <h3>URL Analysis</h3>
              <p>Inspect suspicious links and identify potentially dangerous URL patterns.</p>
              <button>Analyse a URL →</button>
            </div>

            <div onClick={() => navigate('message-analyzer')} className="analyzer-card">
              <div className="card-icon">✉</div>
              <h3>Message Analysis</h3>
              <p>Examine suspicious messages for phishing and social engineering indicators.</p>
              <button>Analyse a Message →</button>
            </div>
          </div>
        </section>

        <section className="recent-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ACTIVITY</p>
              <h2>Recent scans</h2>
            </div>
            <span className="muted-text">View all →</span>
          </div>

          {recentScans.length === 0 ? (
          <div className="empty-state">
              <div className="empty-icon">⌕</div>
              <h3>No scans yet</h3>
              <p>Your analysis history will appear here.</p>
          </div>
      ) : (
          <div className="recent-scans">
              {recentScans.map((scan, index) => (
                  <div className="recent-scan" key={index}>
                      <div>
                          <h3>{scan.type} Analysis</h3>
                          <p>{scan.input}</p>
                          <span>{scan.date}</span>
                      </div>
                  </div>
              ))}
          </div>
        )}
          
        </section>
  </>
  )
}

export default Dashboard

