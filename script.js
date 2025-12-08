let tarefas = [];

function adicionarTarefa() {
    const input = document.getElementById("novaTarefa");
    const texto = input.value.trim();

    if (texto === "") return;

    tarefas.push({
        id: Date.now(),
        descricao: texto
    });

    atualizarLista();
    input.value = "";
}

function atualizarLista() {
    const lista = document.getElementById("lista");

    lista.innerHTML = tarefas
        .map(tarefa => `
            <li data-id="${tarefa.id}">
                ${tarefa.descricao}
                <button class="btn-delete" onclick="removerTarefa(${tarefa.id})">X</button>
            </li>
        `)
        .join("");
}

function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    atualizarLista();
}
