const nomes = ["Nicolas", "João", "Pedro"];

const pesquisa = document.getElementById("pesquisa");
const botao = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

function buscar() {
    const encontrado = nomes.find(function(nome) {
        return nome.toLowerCase() === pesquisa.value.trim().toLowerCase();
    });

    if (encontrado) {
        resultado.textContent = "Nome encontrado!";
    } else {
        resultado.textContent = "Nome não encontrado!";
    }
}

botao.addEventListener("click", buscar);
/*
Este código procura um nome dentro de um array.
Utiliza o método find() para verificar se o nome digitado
existe na lista e informa o resultado ao usuário.
*/