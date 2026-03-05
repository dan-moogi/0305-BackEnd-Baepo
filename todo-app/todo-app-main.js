const API_BASE_URL = 'http://localhost:5000/api/todos';

// DOM 요소
const todoForm = document.getElementById('todo-form');
const titleInput = document.getElementById('todo-title');
const descriptionInput = document.getElementById('todo-description');
const dueDateInput = document.getElementById('todo-dueDate');
const todoListEl = document.getElementById('todo-list');

let todos = [];

async function fetchTodos() {
  try {
    const res = await fetch(API_BASE_URL);
    if (!res.ok) {
      throw new Error('할 일 목록 조회 실패');
    }
    todos = await res.json();
    renderTodos();
  } catch (error) {
    console.error(error);
    alert('할 일 목록을 가져오는 중 오류가 발생했습니다.');
  }
}

function renderTodos() {
  if (!todoListEl) return;
  todoListEl.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo._id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleCompleted(todo));

    const content = document.createElement('div');
    content.className = 'todo-content';

    const title = document.createElement('div');
    title.className = 'todo-title';
    title.textContent = todo.title;
    if (todo.completed) {
      title.classList.add('completed');
    }

    const meta = document.createElement('div');
    meta.className = 'todo-meta';
    const descText = todo.description ? todo.description : '';
    const dueText = todo.dueDate
      ? new Date(todo.dueDate).toLocaleString()
      : '';
    meta.textContent = [descText, dueText].filter(Boolean).join(' | ');

    content.appendChild(title);
    content.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = '수정';
    editBtn.className = 'todo-btn edit';
    editBtn.addEventListener('click', () => startEdit(todo));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '삭제';
    deleteBtn.className = 'todo-btn delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo._id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(content);
    li.appendChild(actions);

    todoListEl.appendChild(li);
  });
}

async function createTodo(payload) {
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = (await res.json().catch(() => null))?.message;
    throw new Error(msg || '할 일 생성 실패');
  }

  return res.json();
}

async function updateTodo(id, payload, method = 'PUT') {
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = (await res.json().catch(() => null))?.message;
    throw new Error(msg || '할 일 수정 실패');
  }

  return res.json();
}

async function deleteTodo(id) {
  if (!confirm('이 할 일을 삭제하시겠습니까?')) return;

  try {
    const res = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok && res.status !== 204) {
      throw new Error('할 일 삭제 실패');
    }
    todos = todos.filter((t) => t._id !== id);
    renderTodos();
  } catch (error) {
    console.error(error);
    alert('할 일 삭제 중 오류가 발생했습니다.');
  }
}

async function toggleCompleted(todo) {
  try {
    const updated = await updateTodo(
      todo._id,
      { completed: !todo.completed },
      'PATCH'
    );
    todos = todos.map((t) => (t._id === updated._id ? updated : t));
    renderTodos();
  } catch (error) {
    console.error(error);
    alert('완료 상태 변경 중 오류가 발생했습니다.');
  }
}

function startEdit(todo) {
  const newTitle = prompt('새 할 일 제목을 입력하세요:', todo.title);
  if (newTitle === null) return;

  const trimmed = newTitle.trim();
  if (!trimmed) {
    alert('빈 제목으로 수정할 수 없습니다.');
    return;
  }

  const newDescription = prompt(
    '새 설명을 입력하세요 (비워 두면 기존 유지):',
    todo.description || ''
  );

  const newDueDate = prompt(
    '새 마감일(YYYY-MM-DD 형식, 비워 두면 기존 유지):',
    todo.dueDate ? todo.dueDate.substring(0, 10) : ''
  );

  const payload = {
    title: trimmed,
    description:
      newDescription === null || newDescription === '' ? todo.description : newDescription,
    dueDate:
      newDueDate === null || newDueDate === ''
        ? todo.dueDate
        : new Date(newDueDate).toISOString(),
    completed: todo.completed,
  };

  updateTodo(todo._id, payload)
    .then((updated) => {
      todos = todos.map((t) => (t._id === updated._id ? updated : t));
      renderTodos();
    })
    .catch((error) => {
      console.error(error);
      alert('할 일 수정 중 오류가 발생했습니다.');
    });
}

if (todoForm) {
  todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = titleInput?.value.trim();
    const description = descriptionInput?.value.trim() || undefined;
    const dueDateValue = dueDateInput?.value;

    if (!title) {
      alert('할 일 제목을 입력해 주세요.');
      return;
    }

    const payload = {
      title,
      description,
      dueDate: dueDateValue ? new Date(dueDateValue).toISOString() : undefined,
    };

    try {
      const created = await createTodo(payload);
      todos.unshift(created);
      if (titleInput) titleInput.value = '';
      if (descriptionInput) descriptionInput.value = '';
      if (dueDateInput) dueDateInput.value = '';
      renderTodos();
    } catch (error) {
      console.error(error);
      alert(error.message || '할 일 생성 중 오류가 발생했습니다.');
    }
  });
}

// 초기 데이터 로딩
fetchTodos();

