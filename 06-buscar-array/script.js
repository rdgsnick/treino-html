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

/*
FUNCIONALIDADE:
Procura um nome dentro de uma lista de nomes.

FUNÇÕES E MÉTODOS:

- find():
  Percorre um array e retorna o primeiro elemento
  que atende à condição estabelecida.

- toLowerCase():
  Transforma todas as letras em minúsculas.

- trim():
  Remove espaços do começo e do final do texto.

- return:
  Devolve o resultado de uma função.

- if / else:
  Verifica se o nome foi encontrado.

- textContent:
  Mostra o resultado na página.
*/