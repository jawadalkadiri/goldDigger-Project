let currentPrice = 0;
    const min = 2300.23
    const max = 4002.89

    setInterval(()=>{
    currentPrice = Math.random() * (max - min) + min;
                },3000)
    
    export function getCurrentPrice(){
        return currentPrice;
    }