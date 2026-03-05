let todos = [];
let nextId = 1;

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;
    if (todo.completed) {
      span.classList.add('completed');
    }

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'todo-btn edit';
    editBtn.textContent = '수정';
    editBtn.addEventListener('click', () => editTodo(todo.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'todo-btn delete';
    deleteBtn.textContent = '삭제';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  if (text === '') {
    alert('할 일을 입력해 주세요.');
    return;
  }

  const newTodo = {
    id: nextId++,
    text,
    completed: false,
  };

  todos.push(newTodo);
  todoInput.value = '';
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

function editTodo(id) {
  const target = todos.find((todo) => todo.id === id);
  if (!target) return;

  const newText = prompt('새 할 일을 입력하세요:', target.text);
  if (newText === null) {
    return;
  }

  const trimmed = newText.trim();
  if (trimmed === '') {
    alert('빈 내용으로 수정할 수 없습니다.');
    return;
  }

  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
  renderTodos();
}

function deleteTodo(id) {
  if (!confirm('이 할 일을 삭제하시겠습니까?')) {
    return;
  }
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

renderTodos();
