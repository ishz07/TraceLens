import React, { useState } from 'react';
import { saveScan } from '../utils/history.js';

function MessageAnalyzer() {
    const [message, setMessage] = useState("");
    const [result, setResult] = useState(null);
    const [analyzedMessage, setAnalyzedMessage] = useState("");
    const[apiResult, setApiResult]= useState(null);

    async function handleAnalyze(){
        if(message === "") return;

        setAnalyzedMessage(message);

        const response  = await fetch('http://localhost:5000/api/analyze-message',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        setResult(data.result);
        setApiResult(data.apiresult);

        saveScan({
            type: "Message",
            input: message,
            result: result,
            date: new Date().toLocaleString()
        });

        setMessage("");
    }

  return (
    <>
    <div className="page-content">
      <p className="eyebrow">MESSAGE INTELLIGENCE</p>
      <h1>Message Analyzer</h1>
      <p>Investigate suspicious messages and phishing indicators.</p>
    </div>

    <div className="url-box">
        <p>Enter Message</p>

        <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste a suspicious message here..."
            rows={6}
        />

        <button onClick={handleAnalyze}>Analyze Message</button>
    </div>

    {result && (
    <div className="url-box">
        <h2>Analysis Results</h2>

        <p>Analyzed Message: {analyzedMessage}</p>

        <h3>Extracted URLs</h3>
        {result.extractedURLs.length > 0 ?
            result.extractedURLs.map((url, index) => (
                <p key={index}>{url}</p>
            ))
            : <p>No URLs found</p>
        }

        <h3>Extracted Emails</h3>
        {result.extractedEmails.length > 0 ?
            result.extractedEmails.map((email, index) => (
                <p key={index}>{email}</p>
            ))
            : <p>No emails found</p>
        }

        <h3>Findings</h3>
        {result.findings.length > 0 ?
            result.findings.map((finding, index) => (
                <div key={index}>
                    <p>{finding.name}</p>
                    <p>{finding.severity} severity</p>
                    <p>{finding.description}</p>
                </div>
            ))
            : <p>No suspicious indicators detected.</p>
        }
    </div>
)}

    {apiResult && (
    <div className='main-results-msg'>
        <h4>Threats detected from OpenTextShield</h4>
        <p>{apiResult.label.toUpperCase()}predicted with {apiResult.probability} probability</p>
    </div>
    )

    }
    </>
  )
}

export default MessageAnalyzer
