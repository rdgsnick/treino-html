let contador = 0;

const botao = document.getElementById("botao");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", function() {
    contador++;
    resultado.textContent = contador;
});
/*
Este código cria um contador de cliques.
Cada vez que o usuário aperta o botão,
uma variável aumenta em 1 e atualiza o número na tela.
*/