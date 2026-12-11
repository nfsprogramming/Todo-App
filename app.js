const KEY = 'tickoff.tasks';
const $ = id => document.getElementById(id);

// All UI comes from this state. Change the state, then save and render.
const state = { tasks: load(), filter: 'all', editing: null };

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

function update() {
  try { localStorage.setItem(KEY, JSON.stringify(state.tasks)); } catch {}
  render();
}

function element(tag, props) {
  return Object.assign(document.createElement(tag), props);
}

function button(action, text, label) {
  const b = element('button', { type: 'button', textContent: text, ariaLabel: label });
  b.dataset.action = action;
  return b;
}

function taskItem(task) {
  const li = element('li', { className: task.done ? 'done' : '' });
  li.dataset.id = task.id;
  if (state.editing === task.id) {
    const input = element('input', { className: 'edit', value: task.text, maxLength: 200, ariaLabel: 'Edit task' });
    li.append(input, button('save', 'Save'), button('cancel', 'Cancel'));
  } else {
    const box = element('input', { type: 'checkbox', checked: task.done, id: 'task-' + task.id });
    const label = element('label', { textContent: task.text, htmlFor: box.id });
    li.append(box, label, button('edit', 'Edit', `Edit ${task.text}`), button('delete', 'Delete', `Delete ${task.text}`));
  }
  return li;
}

function render() {
  const shown = state.tasks.filter(t =>
    state.filter === 'all' || t.done === (state.filter === 'completed'));
  $('list').replaceChildren(...shown.map(taskItem));
  $('empty').textContent = shown.length ? '' :
    state.tasks.length ? 'Nothing in this filter.' : 'No tasks yet. Add your first one.';
  const left = state.tasks.filter(t => !t.done).length;
  $('count').textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
  for (const b of $('filters').children) b.ariaPressed = String(b.dataset.filter === state.filter);
}

function saveEdit(li) {
  const text = li.querySelector('.edit').value.trim();
  if (!text) return; // keep editing until there is some text
  state.tasks.find(t => t.id === li.dataset.id).text = text;
  state.editing = null;
  update();
}

// Create
$('addForm').addEventListener('submit', e => {
  e.preventDefault();
  const text = $('newTask').value.trim();
  if (!text) return;
  state.tasks.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), text, done: false });
  if (state.filter === 'completed') state.filter = 'all';
  e.target.reset();
  update();
});

// Event delegation: one listener on the list handles every task, including new ones
$('list').addEventListener('click', e => {
  const action = e.target.dataset.action;
  if (!action) return;
  const li = e.target.closest('li');
  const id = li.dataset.id;
  if (action === 'save') return saveEdit(li);
  if (action === 'delete') state.tasks = state.tasks.filter(t => t.id !== id);
  state.editing = action === 'edit' ? id : null;
  update();
  if (action === 'edit') $('list').querySelector('.edit')?.focus();
});

$('list').addEventListener('change', e => {
  if (e.target.type !== 'checkbox') return;
  const id = e.target.closest('li').dataset.id;
  state.tasks.find(t => t.id === id).done = e.target.checked;
  update();
});

$('list').addEventListener('keydown', e => {
  if (!e.target.classList.contains('edit')) return;
  if (e.key === 'Enter') saveEdit(e.target.closest('li'));
  if (e.key === 'Escape') { state.editing = null; render(); }
});

$('filters').addEventListener('click', e => {
  if (!e.target.dataset.filter) return;
  state.filter = e.target.dataset.filter;
  render();
});

$('clear').addEventListener('click', () => {
  state.tasks = state.tasks.filter(t => !t.done);
  update();
});

render();
