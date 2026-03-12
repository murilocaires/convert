
const USD = 4.44
const EUR = 5.55
const GBP = 6.66



const amount = document.getElementById('amount');
const currency = document.getElementById('currency')
const form = document.querySelector('form')
const footer = document.querySelector('main footer')
const description = document.getElementById('description');
const result = document.getElementById('result');




amount.addEventListener("input", (event)=>{
    event.preventDefault();
    const hasCaracterRegex = /\D+/g
    amount.value = amount.value.replace(hasCaracterRegex, "");

})

form.addEventListener("submit", (event)=>{
        event.preventDefault();
        
        switch (currency.value) {
            case "USD" :
                convertCurrency(amount.value, USD, "US$")
                break;
            case "EUR" :
                convertCurrency(amount.value, EUR, "€")
                break  
            case "GBP" :
                convertCurrency(amount.value, GBP, "£")
                break  
        }

})


function convertCurrency(amount, price, simbol){
    try {
        description.textContent = `${simbol} 1 = ${formatCurrencyBRL(price)}`

        let total = amount * price

        if(isNaN(total)){
            return alert("Não foi possível converter a moeda. Tente um valor válido.")
        }

        total = formatCurrencyBRL(total).replace("R$", "")
        result.textContent = ` ${total} reais`

        
        footer.classList.add('show-result')

    } catch (error) {
        console.log(error)
        footer.classList.remove('show-result')
        alert("Não foi possível converter a moeda. Tente novamente.")
        
    }

    console.log(amount, price, simbol)
}

function formatCurrencyBRL(value){
    return Number(value).toLocaleString("pt-BR",{
        style: 'currency',
        currency: 'BRL'
    })    

}        

