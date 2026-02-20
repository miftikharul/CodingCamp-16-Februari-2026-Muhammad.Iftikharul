const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const tableBody = document.getElementById('todo-table-body');
const noTaskMsg = document.getElementById('no-task-msg');
const deleteAllBtn = document.getElementById('delete-all-btn');

let todos = [];

// Fungsi Tambah & Validasi
addBtn.addEventListener('click', () => {
    if (todoInput.value.trim() === "" || dateInput.value === "") {
        alert("Wajib isi tugas dan tanggal!"); // Validasi (Instruksi 18)
        return;
    }

    const newTodo = {
        id: Date.now(),
        task: todoInput.value,
        date: dateInput.value,
        status: "In Progress"
    };

    todos.push(newTodo);
    renderTodos();
    todoInput.value = "";
    dateInput.value = "";
});

// Fungsi Render
function renderTodos() {
    tableBody.innerHTML = "";
    if (todos.length === 0) {
        noTaskMsg.style.display = "block";
    } else {
        noTaskMsg.style.display = "none";
        todos.forEach(todo => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${todo.task}</td>
                <td>${todo.date}</td>
                <td>${todo.status}</td>
                <td><button onclick="deleteTodo(${todo.id})">Delete</button></td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Fungsi Delete Satu
window.deleteTodo = (id) => {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
};

// Fungsi Delete Semua
deleteAllBtn.addEventListener('click', () => {
    todos = [];
    renderTodos();
});