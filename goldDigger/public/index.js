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

const randomNumInterval = setInterval(updatedPrice,20000)

async function investAmount(){
    try{
    const response = await fetch('/investAmount')
    const data = await response.json()
    }catch(err){
        console.log("Error")
    }
}

function calculateOunces (){investBtn.addEventListener('click',async function(e){
    e.preventDefault()
    const amount = investedMoney.value
    const response = await fetch('/investAmount',{
        method:'POST',
        headers:{'Content-Type' : 'application/json'},
        body : JSON.stringify({investedAmount : amount})
    })
    const data = response.json()
    console.log(data,"POST")
})}

closeOutputDialog.addEventListener('click',function(){
    outputDialog.style.display = 'none';
})

calculateOunces()
updatedPrice()

 const bounseounces = Number(investAmount.value) / Number(priceDisplay.textContent)
    const outputInvestment = document.getElementById('outputInvestment')
    ouncesRecived.textContent = bounseounces
    outputInvestment.textContent = Number(investAmount.value)
    outputDialog.style.display = "inline";
   

