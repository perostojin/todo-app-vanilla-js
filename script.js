const input = document.getElementById('input');
const addButton = document.getElementById('add-button');
const todos = document.getElementById('todos');
const counter = document.getElementById('todo-counter');

const updateCounter = () => {
  const notCompleted = document.querySelectorAll(
    '#todos span:not(.completed)',
  ).length;
  console.log(`Antal uppgifter kvar: ${notCompleted}`);
  counter.textContent = `Antal uppgifter kvar: ${notCompleted}`;
};

let todoLista = JSON.parse(localStorage.getItem('todos') || '[]');
console.log(todoLista);

const renderTodo = (todoData) => {
  const todoItem = document.createElement('li');
  const todo = document.createElement('span');
  todo.textContent = todoData.text;
  if (todoData.completed) {
    todo.classList.add('completed');
  }
  const removeButton = document.createElement('button');
  removeButton.textContent = 'Ta bort';
  removeButton.className = 'remove-button';
  updateCounter();

  const completeButton = document.createElement('button');
  completeButton.textContent = 'Klar';
  completeButton.className = 'complete-button';

  completeButton.addEventListener('click', () => {
    todo.classList.toggle('completed');
    todoData.completed = !todoData.completed;
    updateCounter();
    localStorage.setItem('todos', JSON.stringify(todoLista));
  });

  removeButton.addEventListener('click', () => {
    todos.removeChild(todoItem);
    todoLista = todoLista.filter((todo) => todo.id !== todoData.id);
    localStorage.setItem('todos', JSON.stringify(todoLista));
    updateCounter();
  });
  todoItem.appendChild(completeButton);
  todoItem.appendChild(todo);
  todoItem.appendChild(removeButton);
  todos.appendChild(todoItem);
};

todoLista.forEach((todo) => renderTodo(todo));
updateCounter();

addButton.addEventListener('click', () => {
  const todoText = input.value.trim();
  if (todoText === '') return;
  const newTodo = {
    id: Date.now(),
    text: todoText,
    completed: false,
  };
  todoLista.push(newTodo);
  renderTodo(newTodo);
  localStorage.setItem('todos', JSON.stringify(todoLista));

  updateCounter();
  input.value = '';
});
