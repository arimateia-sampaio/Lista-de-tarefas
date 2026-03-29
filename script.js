
// Recupera as tarefas do localStorage.Se não existir nada salvo, inicia com um array vazio.
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

// Define o filtro atual (Todas, Pendente, Concluída)
let currentStatus = "Todas"

// Salva o array de tarefas no navegador (localStorage)
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

// Captura os dados digitados pelo usuário no formulário
function getFormData() {
    return {
        title: document.getElementById("title").value.trim(), // remove espaços
        description: document.getElementById("description").value.trim(),
        priority: document.getElementById("priority").value
    }
}

// Valida se todos os campos foram preenchidos
function validateTask(task) {
    if (!task.title || !task.description || !task.priority) {
        alert("Preencha todos os campos!")
        return false
    }
    return true
}

// Limpa o formulário após adicionar tarefa
function clearForm() {
    document.getElementById("taskForm").reset()
}

// Cria uma nova tarefa
function createTask(task) {

    // Define status inicial
    task.status = "Pendente"

    // Registra data de criação
    task.date = new Date().toLocaleDateString()

    // Adiciona no array
    tasks.push(task)

    // Salva no localStorage
    saveTasks()
}

// Remove uma tarefa pelo índice
function deleteTask(index) {
    if (confirm("Deseja excluir essa tarefa?")) {

        // Remove do array
        tasks.splice(index, 1)

        saveTasks()
        renderTasks()
    }
}

// Edita título e descrição da tarefa
function editTask(index) {

    let newTitle = prompt("Novo título:", tasks[index].title)
    let newDesc = prompt("Nova descrição:", tasks[index].description)

    
    if (newTitle && newDesc) {
        tasks[index].title = newTitle
        tasks[index].description = newDesc

        saveTasks()
        renderTasks()
    }
}

// Alterna entre "Pendente" e "Concluída"
function toggleStatus(index) {
    tasks[index].status =
        tasks[index].status === "Pendente"
            ? "Concluída"
            : "Pendente"

    saveTasks()
    renderTasks()
}


// Filtra tarefas por texto e status
function filterTasks(filter) {
    return tasks.filter(task => {

        // Verifica se o título contém o texto digitado
        let matchTitle =
            task.title.toLowerCase().includes(filter.toLowerCase())

        // Verifica se corresponde ao filtro de status
        let matchStatus =
            currentStatus === "Todas" || task.status === currentStatus

        return matchTitle && matchStatus
    })
}


// Atualiza contador de tarefas pendentes
function updateTaskCounter() {

    let pending =
        tasks.filter(t => t.status === "Pendente").length

    document.getElementById("taskCounter").innerText =
        "Tarefas pendentes: " + pending
}


// Cria o elemento HTML de uma tarefa
function createTaskElement(task) {

    
    let index = tasks.indexOf(task)

    let div = document.createElement("div")
    div.className = "task"

    // Aplica estilo se estiver concluída
    if (task.status === "Concluída") {
        div.classList.add("completed")
    }

    // Estrutura HTML da tarefa
    div.innerHTML = `
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p><strong>Prioridade:</strong> ${task.priority}</p>
        <p><strong>Status:</strong> ${task.status}</p>
        <p><strong>Criada em:</strong> ${task.date}</p>

        <div class="task-buttons">
            <button data-action="toggle">Concluir</button>
            <button data-action="edit">Editar</button>
            <button data-action="delete">Excluir</button>
        </div>
    `

    // Alternar status
    div.querySelector('[data-action="toggle"]')
        .addEventListener("click", () => toggleStatus(index))

    // Editar tarefa
    div.querySelector('[data-action="edit"]')
        .addEventListener("click", () => editTask(index))

    // Excluir tarefa
    div.querySelector('[data-action="delete"]')
        .addEventListener("click", () => deleteTask(index))

    return div
}


// Renderiza todas as tarefas na tela
function renderTasks(filter = "") {

    let taskList = document.getElementById("taskList")

    // Limpa lista antes de renderizar novamente
    taskList.innerHTML = ""

    updateTaskCounter()

    let filteredTasks = filterTasks(filter)

    // Caso não haja tarefas
    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>Nenhuma tarefa encontrada</p>"
        return
    }

    // Cria e adiciona cada tarefa no DOM
    filteredTasks.forEach(task => {
        let element = createTaskElement(task)
        taskList.appendChild(element)
    })
}


// Evento de adicionar tarefa
function addTaskEvent(event) {

    // Impede recarregar a página
    event.preventDefault()

    let task = getFormData()

    // Validação
    if (!validateTask(task)) return

    createTask(task)
    clearForm()
    renderTasks()
}

// Evento de busca (digitação)
function searchEvent(event) {
    renderTasks(event.target.value)
}

// Evento de clique nos filtros
function filterEvent(event) {

    // Verifica se clicou em botão com data-filter
    if (event.target.dataset.filter) {

        currentStatus = event.target.dataset.filter

        renderTasks(document.getElementById("search").value)
    }
}


// Registra todos os eventos do sistema
function initEvents() {

    document.getElementById("taskForm")
        .addEventListener("submit", addTaskEvent)

    document.getElementById("search")
        .addEventListener("input", searchEvent)

    document.querySelector(".filters")
        .addEventListener("click", filterEvent)
}



// Inicia o sistema
function init() {
    initEvents()     
    renderTasks()    
}


init()