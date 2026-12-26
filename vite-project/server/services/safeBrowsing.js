async function checkURL(url){
    const apiKey = process.env.SAFE_BROWSING_API_KEY;
    
    if (!apiKey) {
    throw new Error("Safe Browsing API key is missing");
    }

    const endpoint = new URL(
        "https://safebrowsing.googleapis.com/v5alpha1/urls:search"
    );

    endpoint.searchParams.set("key", apiKey);
    endpoint.searchParams.set("urls", url);
    endpoint.searchParams.set("alt", "json");

    //https://safebrowsing.googleapis.com/v5/urls:search
    //?key=YOUR_API_KEY
    //&urls=https%3A%2F%2Fexample.com
    //&alt=json

    const response = await fetch(endpoint);

    if(!response.ok){
        throw new Error("Safe browsing API request failed");
    }
    const data = await response.json();

    return data;

}

export default checkURL;