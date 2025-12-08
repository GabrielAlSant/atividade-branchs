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
                <span class="texto">${tarefa.descricao}</span>

                <button class="btn-edit" onclick="editarTarefa(${tarefa.id})">Editar</button>
                <button class="btn-delete" onclick="removerTarefa(${tarefa.id})">X</button>
            </li>
        `)
        .join("");
}

function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    atualizarLista();
}

function editarTarefa(id) {
    const li = document.querySelector(`li[data-id='${id}']`);
    const tarefa = tarefas.find(t => t.id === id);

    li.innerHTML = `
        <input id="edit-${id}" value="${tarefa.descricao}" class="input-edit">
        <button class="btn-save" onclick="salvarEdicao(${id})">Salvar</button>
        <button class="btn-cancel" onclick="atualizarLista()">Cancelar</button>
    `;
}

function salvarEdicao(id) {
    const novoTexto = document.getElementById(`edit-${id}`).value.trim();

    if (novoTexto === "") return;

    const tarefa = tarefas.find(t => t.id === id);
    tarefa.descricao = novoTexto;

    atualizarLista();
}
