const usuarios = [];
const nome = document.getElementById("nome");
const botao = document.getElementById("cadastrar");
const lista = document.getElementById("lista");

function cadastrar() {
    const texto = nome.value.trim();

    if (texto === "") return;

    usuarios.push(texto);
    lista.innerHTML = "";

    usuarios.forEach(function(usuario) {
        const item = document.createElement("li");
        item.textContent = usuario;
        lista.appendChild(item);
    });

    nome.value = "";
}

botao.addEventListener("click", cadastrar);
/*
Este código permite cadastrar usuários utilizando um array.
Cada nome digitado é armazenado no array e exibido
em uma lista na página.
*/