let tarefas = [];

const filtroInput = document.getElementById("filtro");

function renderizarComFiltro(listaFiltrada) {
    const ul = document.getElementById("lista");
    ul.innerHTML = "";

    listaFiltrada.forEach((tarefa, index) => {
        const li = document.createElement("li");
        li.textContent = tarefa.texto;

        const editarBtn = document.createElement("button");
        editarBtn.textContent = "Editar";
        editarBtn.onclick = () => editarTarefa(index);

        const deletarBtn = document.createElement("button");
        deletarBtn.textContent = "Excluir";
        deletarBtn.onclick = () => deletarTarefa(index);

        li.appendChild(editarBtn);
        li.appendChild(deletarBtn);

        ul.appendChild(li);
    });
}


filtroInput.addEventListener("input", function () {
    const texto = filtroInput.value.toLowerCase();

    const filtradas = tarefas.filter(tarefa =>
        tarefa.texto.toLowerCase().includes(texto)
    );

    renderizarComFiltro(filtradas);
});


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


const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "Light Mode";
    } else {
        darkBtn.textContent = "Dark Mode";
    }
});
