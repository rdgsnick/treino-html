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

/*
FUNCIONALIDADE:
Captura dois números, realiza a soma e mostra o resultado.

FUNÇÕES E MÉTODOS:

- getElementById():
  Busca um elemento HTML pelo ID.

- Number():
  Converte um valor para número.
  É importante porque o input normalmente retorna texto.

- .value:
  Pega o valor digitado pelo usuário.

- .textContent:
  Altera o texto que aparece dentro de um elemento.

- addEventListener():
  Executa uma função quando acontece um evento.
*/