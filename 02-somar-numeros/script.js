const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const botao = document.getElementById("somar");
const resultado = document.getElementById("resultado");

function somar() {
    const total = Number(numero1.value) + Number(numero2.value);
    resultado.textContent = total;
}

botao.addEventListener("click", somar);
/*
Este código captura dois números digitados pelo usuário.
Converte os valores para Number, realiza a soma
e exibe o resultado na página.
*/