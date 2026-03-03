

function addition() {
    const resultContainer = document.querySelector('#result')
    const firstNumber = parseFloat(document.querySelector("#nmbOne").value)
    const secondNumber = parseFloat(document.querySelector("#nmbTwo").value)
    resultContainer.textContent = "resultat : " + (firstNumber + secondNumber)
}

