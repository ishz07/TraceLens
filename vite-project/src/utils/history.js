
function saveScan(scan) {
    const history = getHistory();

    history.unshift(scan);

    localStorage.setItem("scanHistory", JSON.stringify(history));
}

function getHistory() {
    try {
        const history = JSON.parse(localStorage.getItem("scanHistory"));
        return Array.isArray(history) ? history : [];
    } catch (error) {
        console.error("Could not retrieve scan history:", error);
        return [];
    }
}

export { saveScan, getHistory };
