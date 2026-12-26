import express from 'express';
import analyzeURL from '../services/urlAnalyzer.js';
import checkURL from '../services/safeBrowsing.js';

const router = express.Router(); //crates a colletion of routes

router.post('/analyze-url',async (req, res) => {

    let receivedURL = req.body.url;
    const result = analyzeURL(receivedURL);

    if(!result){
        return res.status(400).json({
            message: "Invalid URL"
        })
    }
    let googleResult;

    try{
        googleResult = await checkURL(receivedURL);
    }
    catch(error){
        console.log(error)
        return res.status(500).json({
            message: "Google Safe Browsing check failed"
        });
    }

    res.json({
        message: "URL analysis endpoint is working!",
        result: result,
        googleResult: googleResult
    });
});



export default router;