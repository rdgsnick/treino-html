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


/*
FUNCIONALIDADE:
Armazena nomes em um array e mostra os usuários cadastrados.

FUNÇÕES E MÉTODOS:

- Array []:
  Cria uma lista para armazenar vários valores.

- push():
  Adiciona um novo elemento ao final do array.

- forEach():
  Percorre todos os elementos de um array,
  executando uma função para cada um.

- innerHTML:
  Permite alterar ou inserir conteúdo HTML.

- createElement():
  Cria um elemento HTML.

- textContent:
  Insere texto dentro de um elemento.

- appendChild():
  Adiciona um elemento dentro de outro.

- .value:
  Captura o valor digitado no input.
*/