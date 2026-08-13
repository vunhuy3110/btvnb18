let input = document.querySelector("#input");
let addButton = document.querySelector("#add");
let todoList = document.querySelector("#todoList");

let todos = [
    {
        id: 1,
        title: "Xin việc ở Google",
        completed: true
    },
    {
        id: 2,
        title: "Mua biệt thự",
        completed: true
    },
    {
        id: 3,
        title: "Cưới vợ",
        completed: false
    },
    {
        id: 4,
        title: "Mua xe hơi",
        completed: false
    },
    {
        id: 5,
        title: "Sinh con",
        completed: false
    },
    {
        id: 6,
        title: "Đi du lịch vòng quanh thế giới",
        completed: false
    }
];


function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(function(todo) {

        let li = document.createElement("li");

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span onclick="toggleTodo(${todo.id})">
                ${todo.title}
            </span>

            <button onclick="editTodo(${todo.id})">
                Sửa
            </button>

            <button onclick="deleteTodo(${todo.id})">
                Xóa
            </button>
        `;

        todoList.appendChild(li);
    });
}

addButton.addEventListener("click", function() {

    let title = input.value.trim();

    if (title === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }

    let newTodo = {
        id: Date.now(),
        title: title,
        completed: false
    };

    todos.push(newTodo);

    input.value = "";

    renderTodos();
});


function toggleTodo(id) {

    let todo = todos.find(function(todo) {
        return todo.id === id;
    });

    if (todo) {
        todo.completed = !todo.completed;
    }

    renderTodos();
}


function editTodo(id) {

    let todo = todos.find(function(todo) {
        return todo.id === id;
    });

    if (todo) {

        let newTitle = prompt(
            "Nhập nội dung mới:",
            todo.title
        );

        if (newTitle !== null && newTitle.trim() !== "") {
            todo.title = newTitle.trim();
        }
    }

    renderTodos();
}


function deleteTodo(id) {

    let index = todos.findIndex(function(todo) {
        return todo.id === id;
    });

    if (index !== -1) {
        todos.splice(index, 1);
    }

    renderTodos();
};

renderTodos();