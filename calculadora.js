function calcularimc (peso,altura) {
    const imc = peso / (altura * altura)
    return imc.toFixed(2)
}

function classificarIMC (imc){
    if (imc < 18.5){
        return "Abaixo do peso"
    }else if (imc < 24.9){
        return "Peso normal"
    }else if (imc < 29.9){
        return "Sobrepeso"
    }else if (imc <34.9){
        return "Obesidade Grau I"
    }else if (imc < 39.9){
        return "Obesidade Grau II"
    }else if (imc < 40){
        return "Obesidade Grau III"
    }
}

const peso = 50
const altura = 1.75

const imc = calcularimc (peso,altura);
const classificacao = classificarIMC(imc);

console.log("Seu imc é: ", imc);
console.log("classificação: ", classificacao)