import { useState, useEffect } from 'react';
import { getHistory } from '../utils/history.js';


function History() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
    setHistory(getHistory());
    }, []);

  return (
    <div className="page-content">
      <p className="eyebrow">PAST ACTIVITY</p>
      <h1>Scan History</h1>
      <p>Review your previous security analyses.</p>

      {history.length === 0 ?
        <p>No scans yet.</p>
        :
        history.map((scan, index) => (
            <div className="url-box" key={index}>
                <h3>{scan.type} Scan</h3>
                <p>{scan.input}</p>
                <p>{scan.date}</p>
                {scan.result && <p>Findings: {scan.result.findings.length}</p> }
            </div>
        ))
    }
    </div>
  )
}

export default History
