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