
var data = (localStorage.getItem('todoList')) ? JSON.parse(localStorage.getItem('todoList')):{
  todo: [],
  completed: []
};

// Remove, complete, edit, and save icons in SVG format
var removeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><g><g><path class="fill" d="M16.1,3.6h-1.9V3.3c0-1.3-1-2.3-2.3-2.3h-1.7C8.9,1,7.8,2,7.8,3.3v0.2H5.9c-1.3,0-2.3,1-2.3,2.3v1.3c0,0.5,0.4,0.9,0.9,1v10.5c0,1.3,1,2.3,2.3,2.3h8.5c1.3,0,2.3-1,2.3-2.3V8.2c0.5-0.1,0.9-0.5,0.9-1V5.9C18.4,4.6,17.4,3.6,16.1,3.6z M9.1,3.3c0-0.6,0.5-1.1,1.1-1.1h1.7c0.6,0,1.1,0.5,1.1,1.1v0.2H9.1V3.3z M16.3,18.7c0,0.6-0.5,1.1-1.1,1.1H6.7c-0.6,0-1.1-0.5-1.1-1.1V8.2h10.6V18.7z M17.2,7H4.8V5.9c0-0.6,0.5-1.1,1.1-1.1h10.2c0.6,0,1.1,0.5,1.1,1.1V7z"/></g><g><g><path class="fill" d="M11,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6s0.6,0.3,0.6,0.6v6.8C11.6,17.7,11.4,18,11,18z"/></g><g><path class="fill" d="M8,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C8.7,17.7,8.4,18,8,18z"/></g><g><path class="fill" d="M14,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C14.6,17.7,14.3,18,14,18z"/></g></g></g></svg>';
var completeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect y="0" class="noFill" width="22" height="22"/><g><path class="fill" d="M9.7,14.4L9.7,14.4c-0.2,0-0.4-0.1-0.5-0.2l-2.7-2.7c-0.3-0.3-0.3-0.8,0-1.1s0.8-0.3,1.1,0l2.1,2.1l4.8-4.8c0.3-0.3,0.8-0.3,1.1,0s0.3,0.8,0,1.1l-5.3,5.3C10.1,14.3,9.9,14.4,9.7,14.4z"/></g></svg>';
var editSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><g><path class="fill" d="M17.7,4.3c-0.9-0.9-2.3-0.9-3.2,0l-9,9C5.2,13.6,5,14,5,14.4V17c0,0.6,0.4,1,1,1h2.6c0.4,0,0.8-0.2,1.1-0.4l9-9C19.6,7.6,19.6,5.2,17.7,4.3z M8.6,16.6L8.6,16.6C8.6,16.6,8.6,16.6,8.6,16.6L6,17l0.4-2.6l7-7l2.2,2.2L8.6,16.6z M16.6,10.4l-2.2-2.2l1.4-1.4l2.2,2.2L16.6,10.4z"/></g></svg>';
var saveSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect y="0" class="noFill" width="22" height="22"/><g><path class="fill" d="M9.7,14.4L9.7,14.4c-0.2,0-0.4-0.1-0.5-0.2l-2.7-2.7c-0.3-0.3-0.3-0.8,0-1.1s0.8-0.3,1.1,0l2.1,2.1l4.8-4.8c0.3-0.3,0.8-0.3,1.1,0s0.3,0.8,0,1.1l-5.3,5.3C10.1,14.3,9.9,14.4,9.7,14.4z"/></g></svg>';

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

// After a splice, re-sync data-index attributes for all sibling items in the same list
function reindexList(listEl) {
  var items = listEl.children;
  for (var i = 0; i < items.length; i++) {
    items[i].setAttribute('data-index', String(items.length - 1 - i));
  }
}

function removeItem() {
  var item = this.parentNode.parentNode;
  var parent = item.parentNode;
  var id = parent.id;
  var idx = parseInt(item.getAttribute('data-index'), 10);

  if (id === 'todo') {
    data.todo.splice(idx, 1);
  } else {
    data.completed.splice(idx, 1);
  }
  dataObjectUpdated();

  parent.removeChild(item);
  reindexList(parent);
}

function completeItem() {
  var item = this.parentNode.parentNode;
  var parent = item.parentNode;
  var id = parent.id;
  var idx = parseInt(item.getAttribute('data-index'), 10);
  var value = item.getAttribute('data-value');

  if (id === 'todo') {
    data.todo.splice(idx, 1);
    data.completed.push(value);
  } else {
    data.completed.splice(idx, 1);
    data.todo.push(value);
  }
  dataObjectUpdated();

  // Move item to the other list and re-sync indices in both lists
  var target = (id === 'todo') ? document.getElementById('completed'):document.getElementById('todo');

  parent.removeChild(item);
  reindexList(parent);

  target.insertBefore(item, target.childNodes[0]);
  reindexList(target);
}

function editItem() {
  var item = this.parentNode.parentNode;
  var originalText = item.getAttribute('data-value');
  var buttons = this.parentNode;
  var editBtn = this;
  var removeBtn = buttons.querySelector('button.remove');
  var completeBtn = buttons.querySelector('button.complete');

  // Replace text node with an input
  var input = document.createElement('input');
  input.type = 'text';
  input.classList.add('edit-input');
  input.value = originalText;

  // Remove the existing text node (first child)
  item.removeChild(item.firstChild);
  item.insertBefore(input, item.firstChild);
  input.focus();

  // Swap edit button to save button
  editBtn.innerHTML = saveSVG;
  editBtn.classList.remove('edit');
  editBtn.classList.add('save');
  editBtn.removeEventListener('click', editItem);
  editBtn.addEventListener('click', saveItem);

  // Disable remove and complete while editing
  removeBtn.disabled = true;
  completeBtn.disabled = true;

  // Keyboard shortcuts
  input.addEventListener('keydown', function (e) {
    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      saveItem.call(editBtn);
    } else if (e.code === 'Escape') {
      cancelEdit(item, input, originalText, editBtn, removeBtn, completeBtn);
    }
  });
}

function saveItem() {
  var item = this.parentNode.parentNode;
  var buttons = this.parentNode;
  var saveBtn = this;
  var removeBtn = buttons.querySelector('button.remove');
  var completeBtn = buttons.querySelector('button.complete');
  var input = item.querySelector('input.edit-input');
  var newText = input.value.trim();

  if (!newText) {
    var originalText = item.getAttribute('data-value');
    cancelEdit(item, input, originalText, saveBtn, removeBtn, completeBtn);
    return;
  }

  // Update data array using the stored index
  var parent = item.parentNode;
  var id = parent.id;
  var idx = parseInt(item.getAttribute('data-index'), 10);

  if (id === 'todo') {
    data.todo[idx] = newText;
  } else {
    data.completed[idx] = newText;
  }
  dataObjectUpdated();

  // Update data-value attribute
  item.setAttribute('data-value', newText);

  // Replace input with text node
  item.removeChild(input);
  item.insertBefore(document.createTextNode(newText), item.firstChild);

  // Swap save button back to edit button
  saveBtn.innerHTML = editSVG;
  saveBtn.classList.remove('save');
  saveBtn.classList.add('edit');
  saveBtn.removeEventListener('click', saveItem);
  saveBtn.addEventListener('click', editItem);

  // Re-enable remove and complete
  removeBtn.disabled = false;
  completeBtn.disabled = false;
}

function cancelEdit(item, input, originalText, saveBtn, removeBtn, completeBtn) {
  // Replace input with the original text node
  item.removeChild(input);
  item.insertBefore(document.createTextNode(originalText), item.firstChild);

  // Swap save button back to edit button
  saveBtn.innerHTML = editSVG;
  saveBtn.classList.remove('save');
  saveBtn.classList.add('edit');
  saveBtn.removeEventListener('click', saveItem);
  saveBtn.addEventListener('click', editItem);

  // Re-enable remove and complete
  removeBtn.disabled = false;
  completeBtn.disabled = false;
}

// Adds a new item to the todo list
function addItemToDOM(text, completed) {
  var list = (completed) ? document.getElementById('completed'):document.getElementById('todo');

  var item = document.createElement('li');
  item.appendChild(document.createTextNode(text));
  item.setAttribute('data-value', text);
  // New items are inserted at the front of the DOM but pushed to the end of the array,
  // so their index equals the current array length before this push.
  // After insertion, reindexList will assign correct indices to all items.
  item.setAttribute('data-index', '0');

  var buttons = document.createElement('div');
  buttons.classList.add('buttons');

  var remove = document.createElement('button');
  remove.classList.add('remove');
  remove.innerHTML = removeSVG;

  // Add click event for removing the item
  remove.addEventListener('click', removeItem);

  var edit = document.createElement('button');
  edit.classList.add('edit');
  edit.innerHTML = editSVG;

  // Add click event for editing the item
  edit.addEventListener('click', editItem);

  var complete = document.createElement('button');
  complete.classList.add('complete');
  complete.innerHTML = completeSVG;

  // Add click event for completing the item
  complete.addEventListener('click', completeItem);

  buttons.appendChild(remove);
  buttons.appendChild(edit);
  buttons.appendChild(complete);
  item.appendChild(buttons);

  list.insertBefore(item, list.childNodes[0]);

  // Re-sync indices for all items in this list after insertion
  reindexList(list);
}
