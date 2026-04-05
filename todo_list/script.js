const todoContainer = document.querySelector(".todo-container");
const todoAdd = document.querySelector(".add");
const todoBody = document.querySelector(".todo-body");
const todoName = document.querySelector(".name");
const todoTime = document.querySelector(".time");
todoBody.innerHTML = `<h1 class="default">Add Your Todos🔎</h1>`;
const todoList = JSON.parse(localStorage.getItem("list")) || [
  {
    name: "walk the dog",
    time: "12:30pm",
  },

  {
    name: "run",
    time: "9:30pm",
  },

  {
    name: "study",
    time: "10:30pm",
  },
];

todoAdd.addEventListener("click", () => {
  addTodo();
  todoName.value = "";
  todoTime.value = "";
  location.reload();
});

function loopTodo() {
  let html = ``;
  for (let index = 0; index <= todoList.length - 1; index++) {
    const { name, time } = todoList[index];
    html += `<div>${name}</div>
    <div>${time}</div>
    <button onclick="todoList.splice(0,1), loopTodo(), console.log(todoList), location.reload();">Delete</button>`;

    todoBody.innerHTML = html;
  }
  localStorage.setItem("list", JSON.stringify(todoList));
}
loopTodo();

function addTodo() {
  var name = todoName.value.trim();
  var time = todoTime.value.trim();

  todoList.push({ name, time });
  loopTodo();
  localStorage.setItem("list", JSON.stringify(todoList));
}
