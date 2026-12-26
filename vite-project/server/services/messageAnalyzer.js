

function messageAnalyzer(message){
try{

        const extractedURLs = message.match(/https?:\/\/[^\s]+/g) || [];
        const extractedEmails = message.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
        const urgencyKeywords = [
        "immediately",
        "urgent",
        "act now",
        "account suspended",
        "within 24 hours"
    ];

    const credentialKeywords = [
        "password",
        "otp",
        "one-time password",
        "verification code",
        "login credentials",
        "pin"
    ];

    const findings = [];

    const lowerMessage = message.toLowerCase();

    const matchedUrgency = urgencyKeywords.filter(
        keyword => lowerMessage.includes(keyword)
    ); //find the keywords in message

    if (extractedURLs.length > 0) {
        findings.push({
            name: "Links Found in Message",
            severity: "medium",
            description: `The message contains ${extractedURLs.length} link(s). Inspect their destinations before opening them.`
        });
    }

    if (matchedUrgency.length > 0) {
        findings.push({
            name: "Urgency Language Detected",
            severity: "medium",
            description: `The message contains urgency-related phrases: ${matchedUrgency.join(", ")}.`
        });
    }

    const matchedCredentials =  credentialKeywords.filter(
        keyword => lowerMessage.includes(keyword)
    ); //find the keywords in messa


    if (matchedCredentials.length > 0) {
        findings.push({
            name: "Credential Request Detected",
            severity: "high",
            description: `The message contains credential-related phrases: ${matchedCredentials.join(", ")}.`
        });
    }

    return {
            extractedURLs,
            extractedEmails,
            findings
        };
}

catch(error){
    return null;
}

}
export default messageAnalyzer;