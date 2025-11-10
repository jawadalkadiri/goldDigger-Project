const priceDisplay = document.getElementById('price-display')
const investedMoney = document.getElementById('investment-amount')
const investBtn = document.getElementById('invest-btn')
let ouncesRecived = document.getElementById('ounces')
const outputDialog = document.getElementById('outputs')
const closeOutputDialog = document.getElementById('close-dialog')

const min = 2300.23
const max = 4002.89



 async function updatedPrice(){
    const response = await fetch('/price')
    const data = await response.json()
    priceDisplay.textContent = data.price
    
}

const randomNumInterval = setInterval(updatedPrice,2000)



function calculateOunces (){investBtn.addEventListener('click',async function(e){
    e.preventDefault()
    const amount = investedMoney.value
    const response = await fetch('/investAmount',{
        method:'POST',
        headers:{'Content-Type' : 'application/json'},
        body : JSON.stringify({investedAmount : amount})
    })
    const data = await response.json()
    console.log(data)
})}

closeOutputDialog.addEventListener('click',function(){
    outputDialog.style.display = 'none';
})

calculateOunces()
updatedPrice()



