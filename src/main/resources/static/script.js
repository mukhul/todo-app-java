const API_URL = "http://localhost:8080/api/todos";
const todoList = document.getElementById("todoList");
const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");

// Fetch all todos
async function loadTodos() {
    const res = await fetch(API_URL);
    const todos = await res.json();
    todoList.innerHTML = "";
    todos.forEach(todo => {
        const li = document.createElement("li");
        li.textContent = todo.title;
        if (todo.completed) li.classList.add("completed");

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete");
        delBtn.onclick = () => deleteTodo(todo.id);

        li.appendChild(delBtn);
        li.onclick = () => toggleTodo(todo);
        todoList.appendChild(li);
    });
}

// Add new todo
addBtn.onclick = async () => {
    const title = todoInput.value.trim();
    if (title === "") return;
    await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ title, completed: false })
    });
    todoInput.value = "";
    loadTodos();
};

// Delete a todo
async function deleteTodo(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadTodos();
}

// Toggle completion
async function toggleTodo(todo) {
    await fetch(`${API_URL}/${todo.id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ ...todo, completed: !todo.completed })
    });
    loadTodos();
}

// Load all todos on startup
loadTodos();
