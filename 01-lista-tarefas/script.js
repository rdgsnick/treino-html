const tarefa = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("listaTarefas");

function adicionarTarefa() {
    const texto = tarefa.value.trim();

    if (texto === "") return;

    const item = document.createElement("li");
    const textoItem = document.createTextNode(texto);
    const botaoRemover = document.createElement("button");

    botaoRemover.textContent = "Remover";
    botaoRemover.addEventListener("click", function() {
        item.remove();
    });

    item.append(textoItem, " ", botaoRemover);
    lista.appendChild(item);
    tarefa.value = "";
}

botao.addEventListener("click", adicionarTarefa);
/*
Este código cria uma lista de tarefas.
O usuário digita uma tarefa e clica no botão para adicioná-la.
Cada tarefa recebe um botão de remover, que exclui
individualmente o item da lista.
*/

/*
FUNCIONALIDADE:
Adiciona tarefas em uma lista e permite removê-las.

FUNÇÕES E MÉTODOS:

- getElementById():
  Procura um elemento HTML pelo seu ID.

- .value:
  Pega o conteúdo digitado no input.

- .trim():
  Remove espaços vazios do começo e do final do texto.

- createElement():
  Cria um novo elemento HTML pelo JavaScript.

- createTextNode():
  Cria um texto que pode ser inserido dentro de um elemento.

- addEventListener():
  Aguarda um evento acontecer, como um clique.

- append():
  Adiciona elementos ou textos dentro de outro elemento.

- appendChild():
  Adiciona um elemento HTML dentro de outro.

- remove():
  Remove um elemento da página.

- return:
  Encerra a função e pode devolver um resultado.
*/