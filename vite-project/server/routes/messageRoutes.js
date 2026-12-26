import express from 'express'
import messageAnalyzer from '../services/messageAnalyzer.js';
import checkMessage from '../services/messageShield.js';   


const router = express.Router();

router.post('/analyze-message', async (req,resp) =>{
    let recievedMessage = req.body.message;

    const result = messageAnalyzer(recievedMessage);

    if(!result){
        return resp.status(400).json({
            message: "Error"
        })
    }
    let res;

    try{
        res = await checkMessage(recievedMessage);
    }

    catch(error){
        console.log(error)
        return resp.status(500).json({
            message: "OpenTextShield API check failed"
        });
    }

    resp.json({
        result: result,
        apiresult: res
    });
});

export default router;