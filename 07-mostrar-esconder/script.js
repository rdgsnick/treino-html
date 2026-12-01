const botao = document.getElementById("botao");
const conteudo = document.getElementById("conteudo");

botao.addEventListener("click", function() {
    if (conteudo.style.display === "none") {
        conteudo.style.display = "block";
    } else {
        conteudo.style.display = "none";
    }
});
/*
Este código permite mostrar ou esconder um elemento HTML.
Ao clicar no botão, verifica se o conteúdo está visível.
Se estiver escondido, mostra novamente.
Se estiver visível, esconde.
*/

/*
FUNCIONALIDADE:
Permite esconder e mostrar um elemento HTML através de um botão.

FUNÇÕES E MÉTODOS:

- style:
  Permite acessar e modificar estilos CSS pelo JavaScript.

- display:
  Controla como um elemento aparece na página.

- "none":
  Esconde o elemento.

- "block":
  Faz o elemento aparecer novamente.

- addEventListener():
  Aguarda o clique do usuário.

- if / else:
  Verifica se o elemento está escondido ou visível.
*/