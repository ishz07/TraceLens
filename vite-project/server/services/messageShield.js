async function checkMessage(message){
    const response = await fetch('https://ots.telecomsxchange.com/predict',
    {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            text: message,
            model: 'ots-mbert'
        })
    }
    );

    if(!response.ok){
        throw new Error("Message Shield API request failed");
    }

    const data = await response.json();

    return data;
}

export default checkMessage;