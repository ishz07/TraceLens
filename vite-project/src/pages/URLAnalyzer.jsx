import React, {useState} from 'react'
import analyzeURL from '../../server/services/urlAnalyzer.js'
import { saveScan } from '../utils/history.js';



function URLAnalyzer() {
    const [url, setUrl] = useState("");
    const [analyzedUrl, setNewUrl] = useState("");
    const [result, setResult] = useState(null);
    const [googleResult, setGoogleResult] = useState(null);
    const [hasScanned, setHasScanned] = useState(false);
    let retobject = null;
    
    

    function handleInput(event){
        setUrl(event.target.value);
    }

    async function handleClick(){

      if(url.trim() === "") return;
      setHasScanned(true);

      const response = await fetch('http://localhost:5000/api/analyze-url', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        url: url
      })

      });

      if(!response.ok) setResult(null);
      else{

      const data= await response.json();
      const newResult = data.result;

      setResult(newResult);

      setGoogleResult(data.googleResult);

      saveScan({
        type: "URL",
        input: url,
        result: newResult,
        date: new Date().toLocaleString()
      });

      setNewUrl(url);
      setUrl("");
      console.log(data);
      }

    }

  return (

    <div className="page-content">
      <p className="eyebrow">THREAT INTELLIGENCE</p>
      <h1>URL Analyzer</h1>
      <p>Inspect suspicious URLs and identify potential threats.</p>

      <div className="url-box">
        <p>Enter URL</p>
        <input value={url} placeholder='Enter a link' onChange={handleInput}></input>
        <button onClick={handleClick}>Analyze URL</button>
        

        
        {!hasScanned ? <p>Enter a URL to begin analysis</p> :
         result === null ? //conditional rendering
            <p>Invalid URL. Please enter a valid url</p>
        : <>
            {<p>Analyzed URL : {analyzedUrl}</p>}

            {result?.domain ? 
              <p>Domain: {result.domain}</p>
             : 
              <p>No domain found</p>
            }

            {result?.protocol ? 
              <p>Protocol: {result.protocol}</p>
             : 
              <p>No protocol found</p>
            }

            {result?.port ? 
              <p>Port: {result.port}</p>
             : 
              <p>No port found</p>
            }
          </>
        }

    
        {result &&    
            result.findings.map((element,index) => {
                return(
                    <div key={index}>
                        <p>{element.name}</p>
                        <p>{element.severity} severity</p>
                        <p>{element.description}</p>
                    </div>
                )
                
            })
        }

        {googleResult && (
            <div className="main-results">
                <h3>Google Safe Browsing</h3>

                {(googleResult.threats ?? []).length === 0 ?
                    <p>No known threats detected by Google.</p>
                    :
                    
                      googleResult.threats.map((threat, index) => (
                      <div key={index}>
                          <h4>Threat detected!</h4>

                          <p>Matched URL: {threat.url}</p>

                          <p>Threat categories:</p>

                          {threat.threatTypes.map((type, i) => (
                              <p key={i}>{type}</p>
                          ))}
                      </div>
                  ))
                }   
            </div>
        )}



      </div>
    </div>
  );
}

export default URLAnalyzer
