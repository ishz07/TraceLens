function isIPv4(domain){
        const arr = domain.split(".");

        if(arr.length !== 4) return false;
        
        const check = arr.every((element) => {
            return Number.isInteger(Number(element)) && element>=0 && element<=255
        });

        return check;
    }

export default isIPv4