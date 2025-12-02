const tarefas = [];

function adicionarTarefa() {
    const input = document.getElementById("novaTarefa");
    const texto = input.value.trim();

    if (texto === "") return;

    tarefas.push(texto);
    atualizarLista();

    input.value = "";
}

function atualizarLista() {
    const lista = document.getElementById("lista");

    lista.innerHTML = tarefas
        .map(tarefa => `<li>${tarefa}</li>`)
        .join("");
}
