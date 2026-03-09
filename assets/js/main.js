const sizeContainer = document.querySelector('#size')
const weightContainer = document.querySelector("#weight")
const resultContainer = document.querySelector("#resultat")
const obsContainer = document.querySelector("#observation")

function imc() {

    obsContainer.textContent = ""
    resultContainer.textContent = ""
    const parares = document.createElement("p")
    resultContainer.appendChild(parares)
    const size = parseFloat(sizeContainer.value)
    const weight = parseFloat(weightContainer.value)
    const result = weight / (size * size)
    if (isNaN(result) || weight < 0 || size < 0) {
        parares.textContent = "Veuillez entrer des donnée valide"
        return
    }

    parares.textContent = result.toFixed(2)


    calculObs(result)

}

function calculObs(result) {
    const paraObs = document.createElement('p')
    obsContainer.appendChild(paraObs)
    if (result < 18.5) {
        paraObs.textContent = "Vous etes en etat de maigreur"
    } else if (result > 18.5 && result <= 25) {
        paraObs.textContent = "vous avez un poid normal"
    } else if (result > 25 && result <= 30) {
        paraObs.textContent = "Vous etes en surpoid"
    } else {
        paraObs.textContent = "Vous etes en etat d'obesité"
    }
}


