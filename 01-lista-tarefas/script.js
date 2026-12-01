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