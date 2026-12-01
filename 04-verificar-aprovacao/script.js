const nota = document.getElementById("nota");
const botao = document.getElementById("verificar");
const resultado = document.getElementById("resultado");

function verificar() {
    const valor = Number(nota.value);

    if (nota.value === "" || valor < 0 || valor > 10) {
        resultado.textContent = "Digite uma nota entre 0 e 10.";
    } else if (valor >= 7) {
        resultado.textContent = "Aprovado!";
    } else {
        resultado.textContent = "Reprovado!";
    }
}

botao.addEventListener("click", verificar);
/*
Este código verifica a nota de um aluno.
Se a nota for maior ou igual a 7, o aluno é aprovado.
Caso contrário, é reprovado.
Também verifica se a nota está entre 0 e 10.
*/

/*
FUNCIONALIDADE:
Verifica se um aluno foi aprovado ou reprovado.

FUNÇÕES E MÉTODOS:

- Number():
  Converte a nota digitada para número.

- if:
  Executa um código caso uma condição seja verdadeira.

- else if:
  Verifica outra condição caso a primeira não seja verdadeira.

- else:
  Executa um código quando nenhuma condição anterior
  foi atendida.

- .textContent:
  Altera o texto exibido na página.

- addEventListener():
  Aguarda o clique no botão para executar a função.
*/