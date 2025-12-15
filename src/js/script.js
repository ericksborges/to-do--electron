const lista = document.getElementById("ul__tarefa");
const botaoAdd = document.querySelector(".card__tarefa_btn_add");
const input = document.getElementById("inputTarefa");



// Função para salvar dados
function salvarNoLocalStorage() {
    const itens = [];

    document.querySelectorAll("#ul__tarefa li").forEach(li => {
        itens.push({
            texto: li.childNodes[0].textContent,
            feito: li.classList.contains("checked")
        });
    });

    localStorage.setItem("tarefas", JSON.stringify(itens));
}




// função para criar o elemento <li>
function criarItem(texto, feito = false) {
    const li = document.createElement("li");

    li.textContent = texto;

    if (feito) {
        li.classList.add("checked");
    }

    const btn = document.createElement("span");
    btn.textContent = "Deletar";
    btn.className = "close";

    li.appendChild(btn);

    return li;
}

// Carregar tarefas

function carregarTarefas(){
    const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));

    if (!tarefasSalvas) return;

    tarefasSalvas.forEach(item => {
        lista.appendChild(criarItem(item.texto, item.feito));
    })
}

carregarTarefas()





botaoAdd.addEventListener("click", () => {
    const texto = input.value.trim();

    if (!texto) {
        alert("Digite uma tarefa!");
        return;
    }

    lista.appendChild(criarItem(texto));

    salvarNoLocalStorage();

    input.value = "";
})

lista.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        salvarNoLocalStorage();
    }

    if (e.target.classList.contains("close")) {
        e.target.parentElement.remove();
        salvarNoLocalStorage();
    }
});