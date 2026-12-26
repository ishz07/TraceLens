import isIPv4 from '../services/isIPv4.js';

function analyzeURL(url) {
    try {
        const myURL = new URL(url);

        const protocol = myURL.protocol;
        const domain = myURL.hostname;
        const port = myURL.port;

        const isIP = isIPv4(domain);
        const findings = [];
        const count = domain.split(".").length;
        const encodedContent = myURL.pathname + myURL.search;
        const shorteners = ["bit.ly", "tinyurl.com", "t.co", "is.gd"];

        if(isIP){
            findings.push(
                {
                    name: "IP Adress Detected",
                    severity: "medium",
                    description: "The URL uses an IP adress instead of a domain name"

                }
            );
        }


        if(protocol === "http:"){
            findings.push(
                {
                    name: "Unencrypted Connection",
                    severity: "low",
                    description: "This URL uses HTTP instead of HTTPS"                }
            )
        }

        if(count >= 4){
            findings.push(
                {
                    name: "Deep Subdomain Structure",
                    severity: "low",
                    description: "This URL contains an unusual number of dot-seperated-sections"                
                }
            )
        }

        if(encodedContent.includes("%")){
            findings.push({
                name: "URL Encoding detected",
                severity: "low",
                description: "The URL contains percent-encoded characters. These may obscure parts of the URL, so inspect them carefully."
            })
        }

        if(myURL.username || myURL.password){
            findings.push({
                name: "Embedded Credentials Detected",
                severity: "medium",
                description: "The URL contains embedded username or password information. This can be used to disguise the actual destination domain."
        });
        }

        if(shorteners.includes(domain)){
            findings.push({
                name: "URL Shortener Detected",
                severity: "low",
                description: "This URL uses a URL-shortening service that hides the original destination. Verify the destination before trusting the link."
        });
        }
        

        return {
            protocol,
            domain,
            port,
            findings
        };  //result

    } catch (error) {
        return null;
    }
}

export default analyzeURL;