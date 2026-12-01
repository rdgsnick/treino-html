const tarefa = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("listaTarefas");


function adicionarTarefa(){
    let texto =document.getElementById("tarefa").value;


        lista.innerHTML+=`
        <li> ${texto} 
        <button class="btnremover">remover</button></li>
        
        `
    ;
    document.getElementById("tarefa").value = ""
    const botaoRemover = document.querySelectorAll(".btnremover")
    botaoRemover.forEach(function(botao) {
        botao.addEventListener("click", function(){
            botao.parentElement.remove()
        })
    })
}


botao.addEventListener("click", adicionarTarefa); 
