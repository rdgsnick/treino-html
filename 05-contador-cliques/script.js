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


/*
FUNCIONALIDADE:
Conta quantas vezes o usuário clicou em um botão.

FUNÇÕES E MÉTODOS:

- let:
  Cria uma variável que pode ter seu valor alterado.

- ++:
  Aumenta o valor de uma variável em 1.

- addEventListener():
  Aguarda o usuário clicar no botão.

- textContent:
  Atualiza o número exibido na página.
*/