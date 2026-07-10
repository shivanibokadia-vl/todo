
var data = (localStorage.getItem('todoList')) ? JSON.parse(localStorage.getItem('todoList')):{
  todo: [],
  completed: []
};

// Remove, complete, and edit icons in SVG format
var removeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><g><g><path class="fill" d="M16.1,3.6h-1.9V3.3c0-1.3-1-2.3-2.3-2.3h-1.7C8.9,1,7.8,2,7.8,3.3v0.2H5.9c-1.3,0-2.3,1-2.3,2.3v1.3c0,0.5,0.4,0.9,0.9,1v10.5c0,1.3,1,2.3,2.3,2.3h8.5c1.3,0,2.3-1,2.3-2.3V8.2c0.5-0.1,0.9-0.5,0.9-1V5.9C18.4,4.6,17.4,3.6,16.1,3.6z M9.1,3.3c0-0.6,0.5-1.1,1.1-1.1h1.7c0.6,0,1.1,0.5,1.1,1.1v0.2H9.1V3.3z M16.3,18.7c0,0.6-0.5,1.1-1.1,1.1H6.7c-0.6,0-1.1-0.5-1.1-1.1V8.2h10.6V18.7z M17.2,7H4.8V5.9c0-0.6,0.5-1.1,1.1-1.1h10.2c0.6,0,1.1,0.5,1.1,1.1V7z"/></g><g><g><path class="fill" d="M11,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6s0.6,0.3,0.6,0.6v6.8C11.6,17.7,11.4,18,11,18z"/></g><g><path class="fill" d="M8,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C8.7,17.7,8.4,18,8,18z"/></g><g><path class="fill" d="M14,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C14.6,17.7,14.3,18,14,18z"/></g></g></g></svg>';
var completeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect y="0" class="noFill" width="22" height="22"/><g><path class="fill" d="M9.7,14.4L9.7,14.4c-0.2,0-0.4-0.1-0.5-0.2l-2.7-2.7c-0.3-0.3-0.3-0.8,0-1.1s0.8-0.3,1.1,0l2.1,2.1l4.8-4.8c0.3-0.3,0.8-0.3,1.1,0s0.3,0.8,0,1.1l-5.3,5.3C10.1,14.3,9.9,14.4,9.7,14.4z"/></g></svg>';
var editSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><g><path class="fill" d="M19.1,3.9c-1.1-1.1-2.8-1.1-3.9,0l-9.9,9.9c-0.1,0.1-0.2,0.2-0.2,0.4l-1.1,4.1c-0.1,0.3,0,0.6,0.2,0.8C4.4,19,4.6,19.1,4.8,19.1c0.1,0,0.1,0,0.2,0l4.1-1.1c0.1,0,0.3-0.1,0.4-0.2l9.9-9.9C20.2,6.8,20.2,5,19.1,3.9z M8.5,16.8l-2.7,0.7l0.7-2.7l7.5-7.5l2,2L8.5,16.8z M18,7.8l-1.8,1.8l-2-2l1.8-1.8c0.5-0.5,1.3-0.5,1.8,0l0.2,0.2C18.5,6.5,18.5,7.3,18,7.8z"/></g></svg>';

renderTodoList();

// User clicked on the add button
// If there is any text inside the item field, add that text to the todo list
document.getElementById('add').addEventListener('click', function() {
  var value = document.getElementById('item').value;
  if (value) {
    addItem(value);
  }
});

document.getElementById('item').addEventListener('keydown', function (e) {
  var value = this.value;
  if ((e.code === 'Enter' || e.code === 'NumpadEnter') && value) {
    addItem(value);
  }
});

function addItem (value) {
  addItemToDOM(value);
  document.getElementById('item').value = '';

  data.todo.push(value);
  dataObjectUpdated();
}

function renderTodoList() {
  if (!data.todo.length && !data.completed.length) return;

  for (var i = 0; i < data.todo.length; i++) {
    var value = data.todo[i];
    addItemToDOM(value);
  }

  for (var j = 0; j < data.completed.length; j++) {
    var value = data.completed[j];
    addItemToDOM(value, true);
  }
}

function dataObjectUpdated() {
  localStorage.setItem('todoList', JSON.stringify(data));
}

function removeItem() {
  var item = this.parentNode.parentNode;
  var parent = item.parentNode;
  var id = parent.id;
  var value = item.querySelector('.item-text').innerText;

  if (id === 'todo') {
    data.todo.splice(data.todo.indexOf(value), 1);
  } else {
    data.completed.splice(data.completed.indexOf(value), 1);
  }
  dataObjectUpdated();

  parent.removeChild(item);
}

function completeItem() {
  var item = this.parentNode.parentNode;
  var parent = item.parentNode;
  var id = parent.id;
  var value = item.querySelector('.item-text').innerText;

  if (id === 'todo') {
    data.todo.splice(data.todo.indexOf(value), 1);
    data.completed.push(value);
  } else {
    data.completed.splice(data.completed.indexOf(value), 1);
    data.todo.push(value);
  }
  dataObjectUpdated();

  // Check if the item should be added to the completed list or to re-added to the todo list
  var target = (id === 'todo') ? document.getElementById('completed'):document.getElementById('todo');

  parent.removeChild(item);
  target.insertBefore(item, target.childNodes[0]);
}

// Adds a new item to the todo list
function addItemToDOM(text, completed) {
  var list = (completed) ? document.getElementById('completed'):document.getElementById('todo');

  var item = document.createElement('li');

  var span = document.createElement('span');
  span.classList.add('item-text');
  span.innerText = text;

  // Double-click on text to edit
  span.addEventListener('dblclick', function() {
    startEdit(item);
  });

  item.appendChild(span);

  var buttons = document.createElement('div');
  buttons.classList.add('buttons');

  var edit = document.createElement('button');
  edit.classList.add('edit');
  edit.innerHTML = editSVG;

  // Add click event for editing the item
  edit.addEventListener('click', function() {
    startEdit(item);
  });

  var remove = document.createElement('button');
  remove.classList.add('remove');
  remove.innerHTML = removeSVG;

  // Add click event for removing the item
  remove.addEventListener('click', removeItem);

  var complete = document.createElement('button');
  complete.classList.add('complete');
  complete.innerHTML = completeSVG;

  // Add click event for completing the item
  complete.addEventListener('click', completeItem);

  buttons.appendChild(edit);
  buttons.appendChild(remove);
  buttons.appendChild(complete);
  item.appendChild(buttons);

  list.insertBefore(item, list.childNodes[0]);
}

function startEdit(item) {
  var span = item.querySelector('.item-text');
  var buttons = item.querySelector('.buttons');
  var originalText = span.innerText;

  span.style.display = 'none';
  buttons.style.display = 'none';

  var input = document.createElement('input');
  input.classList.add('edit-input');
  input.value = originalText;
  item.appendChild(input);

  input.focus();
  input.select();

  input.addEventListener('keydown', function(e) {
    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      saveEdit(item, input, originalText);
    } else if (e.code === 'Escape') {
      cancelEdit(item, input);
    }
  });

  input.addEventListener('blur', function() {
    saveEdit(item, input, originalText);
  });
}

function saveEdit(item, input, originalText) {
  // Guard: if input is no longer in the DOM (already saved/cancelled), do nothing
  if (!input.parentNode) return;

  var newText = input.value.trim();

  if (!newText) {
    cancelEdit(item, input);
    return;
  }

  var parent = item.parentNode;
  var id = parent.id;

  if (id === 'todo') {
    var idx = data.todo.indexOf(originalText);
    if (idx !== -1) {
      data.todo[idx] = newText;
    }
  } else {
    var idx = data.completed.indexOf(originalText);
    if (idx !== -1) {
      data.completed[idx] = newText;
    }
  }

  var span = item.querySelector('.item-text');
  var buttons = item.querySelector('.buttons');

  span.innerText = newText;
  span.style.display = '';
  buttons.style.display = '';
  item.removeChild(input);

  dataObjectUpdated();
}

function cancelEdit(item, input) {
  // Guard: if input is no longer in the DOM, do nothing
  if (!input.parentNode) return;

  var span = item.querySelector('.item-text');
  var buttons = item.querySelector('.buttons');

  item.removeChild(input);
  span.style.display = '';
  buttons.style.display = '';
}
