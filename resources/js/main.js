
var data = (localStorage.getItem('todoList')) ? JSON.parse(localStorage.getItem('todoList')) : {
  todo: [],
  completed: []
};

// Migrate legacy string items to object format
function migrateItem(item) {
  if (typeof item === 'string') {
    return { text: item, elapsed: 0, running: false, startedAt: null };
  }
  // Timers never auto-resume on load
  return { text: item.text, elapsed: item.elapsed || 0, running: false, startedAt: null };
}

data.todo = data.todo.map(migrateItem);
data.completed = data.completed.map(migrateItem);

// Remove and complete icons in SVG format
var removeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><g><g><path class="fill" d="M16.1,3.6h-1.9V3.3c0-1.3-1-2.3-2.3-2.3h-1.7C8.9,1,7.8,2,7.8,3.3v0.2H5.9c-1.3,0-2.3,1-2.3,2.3v1.3c0,0.5,0.4,0.9,0.9,1v10.5c0,1.3,1,2.3,2.3,2.3h8.5c1.3,0,2.3-1,2.3-2.3V8.2c0.5-0.1,0.9-0.5,0.9-1V5.9C18.4,4.6,17.4,3.6,16.1,3.6z M9.1,3.3c0-0.6,0.5-1.1,1.1-1.1h1.7c0.6,0,1.1,0.5,1.1,1.1v0.2H9.1V3.3z M16.3,18.7c0,0.6-0.5,1.1-1.1,1.1H6.7c-0.6,0-1.1-0.5-1.1-1.1V8.2h10.6V18.7z M17.2,7H4.8V5.9c0-0.6,0.5-1.1,1.1-1.1h10.2c0.6,0,1.1,0.5,1.1,1.1V7z"/></g><g><g><path class="fill" d="M11,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6s0.6,0.3,0.6,0.6v6.8C11.6,17.7,11.4,18,11,18z"/></g><g><path class="fill" d="M8,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C8.7,17.7,8.4,18,8,18z"/></g><g><path class="fill" d="M14,18c-0.4,0-0.6-0.3-0.6-0.6v-6.8c0-0.4,0.3-0.6,0.6-0.6c0.4,0,0.6,0.3,0.6,0.6v6.8C14.6,17.7,14.3,18,14,18z"/></g></g></g></svg>';
var completeSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect y="0" class="noFill" width="22" height="22"/><g><path class="fill" d="M9.7,14.4L9.7,14.4c-0.2,0-0.4-0.1-0.5-0.2l-2.7-2.7c-0.3-0.3-0.3-0.8,0-1.1s0.8-0.3,1.1,0l2.1,2.1l4.8-4.8c0.3-0.3,0.8-0.3,1.1,0s0.3,0.8,0,1.1l-5.3,5.3C10.1,14.3,9.9,14.4,9.7,14.4z"/></g></svg>';

// Timer play icon (teal)
var playSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><path class="fill" d="M8,16.5V5.5l9,5.5L8,16.5z"/></svg>';

// Timer pause icon (teal)
var pauseSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><rect class="fill" x="6" y="5" width="3.5" height="12"/><rect class="fill" x="12.5" y="5" width="3.5" height="12"/></svg>';

// Timer stop icon (grey square)
var stopSVG = '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 22 22" style="enable-background:new 0 0 22 22;" xml:space="preserve"><rect class="noFill" width="22" height="22"/><rect class="fill" x="5" y="5" width="12" height="12"/></svg>';

// Format milliseconds as HH:MM:SS
function formatTime(ms) {
  var totalSeconds = Math.floor(ms / 1000);
  var hours = Math.floor(totalSeconds / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;
  return (
    (hours < 10 ? '0' : '') + hours + ':' +
    (minutes < 10 ? '0' : '') + minutes + ':' +
    (seconds < 10 ? '0' : '') + seconds
  );
}

// Find the data item object associated with a DOM <li> element
function getItemData(liElement) {
  return liElement._timerItem;
}

// Global tick: update all running timer displays every second
setInterval(function tickAllTimers() {
  var lists = [document.getElementById('todo'), document.getElementById('completed')];
  for (var l = 0; l < lists.length; l++) {
    if (!lists[l]) continue;
    var items = lists[l].querySelectorAll('li');
    for (var i = 0; i < items.length; i++) {
      var item = getItemData(items[i]);
      if (item && item.running && item.startedAt) {
        var liveElapsed = item.elapsed + (Date.now() - item.startedAt);
        var display = items[i].querySelector('.timer-display');
        if (display) {
          display.textContent = formatTime(liveElapsed);
        }
      }
    }
  }
}, 1000);

renderTodoList();

// User clicked on the add button
// If there is any text inside the item field, add that text to the todo list
document.getElementById('add').addEventListener('click', function() {
  var value = document.getElementById('item').value;
  if (value) {
    addItem(value);
  }
});

document.getElementById('item').addEventListener('keydown', function(e) {
  var value = this.value;
  if ((e.code === 'Enter' || e.code === 'NumpadEnter') && value) {
    addItem(value);
  }
});

function addItem(value) {
  var item = { text: value, elapsed: 0, running: false, startedAt: null };
  addItemToDOM(item);
  document.getElementById('item').value = '';

  data.todo.push(item);
  dataObjectUpdated();
}

function renderTodoList() {
  if (!data.todo.length && !data.completed.length) return;

  // Iterate in reverse so that prepend-insert preserves original order
  for (var i = data.todo.length - 1; i >= 0; i--) {
    var value = data.todo[i];
    addItemToDOM(value);
  }

  for (var j = data.completed.length - 1; j >= 0; j--) {
    var value = data.completed[j];
    addItemToDOM(value, true);
  }
}

function dataObjectUpdated() {
  // Snapshot live elapsed for running timers when persisting,
  // without modifying in-memory item.elapsed so the display keeps counting.
  var now = Date.now();
  var serialized = {
    todo: data.todo.map(function(item) {
      var elapsed = (item.running && item.startedAt) ? item.elapsed + (now - item.startedAt) : item.elapsed;
      return { text: item.text, elapsed: elapsed, running: false, startedAt: null };
    }),
    completed: data.completed.map(function(item) {
      var elapsed = (item.running && item.startedAt) ? item.elapsed + (now - item.startedAt) : item.elapsed;
      return { text: item.text, elapsed: elapsed, running: false, startedAt: null };
    })
  };
  localStorage.setItem('todoList', JSON.stringify(serialized));
}

function startTimer() {
  var li = this.parentNode.parentNode;
  var item = getItemData(li);
  if (!item) return;

  var display = li.querySelector('.timer-display');

  if (item.running) {
    // Pause: accumulate elapsed
    item.elapsed += Date.now() - item.startedAt;
    item.running = false;
    item.startedAt = null;
    this.innerHTML = playSVG;
    if (display) display.textContent = formatTime(item.elapsed);
  } else {
    // Start
    item.startedAt = Date.now();
    item.running = true;
    this.innerHTML = pauseSVG;
  }
  dataObjectUpdated();
}

function stopTimer() {
  var li = this.parentNode.parentNode;
  var item = getItemData(li);
  if (!item) return;

  item.elapsed = 0;
  item.running = false;
  item.startedAt = null;

  var display = li.querySelector('.timer-display');
  if (display) display.textContent = formatTime(0);

  var startBtn = li.querySelector('.timer-start');
  if (startBtn) startBtn.innerHTML = playSVG;

  dataObjectUpdated();
}

function removeItem() {
  var item = this.parentNode.parentNode;
  var timerItem = getItemData(item);
  var parent = item.parentNode;
  var id = parent.id;

  // Stop running timer
  if (timerItem) {
    timerItem.running = false;
    timerItem.startedAt = null;
  }

  if (id === 'todo') {
    var idx = data.todo.indexOf(timerItem);
    if (idx !== -1) data.todo.splice(idx, 1);
  } else {
    var idx = data.completed.indexOf(timerItem);
    if (idx !== -1) data.completed.splice(idx, 1);
  }
  dataObjectUpdated();

  parent.removeChild(item);
}

function completeItem() {
  var item = this.parentNode.parentNode;
  var timerItem = getItemData(item);
  var parent = item.parentNode;
  var id = parent.id;

  if (id === 'todo') {
    // Pause timer if running before moving to completed
    if (timerItem && timerItem.running && timerItem.startedAt) {
      timerItem.elapsed += Date.now() - timerItem.startedAt;
      timerItem.running = false;
      timerItem.startedAt = null;
    }
    var idx = data.todo.indexOf(timerItem);
    if (idx !== -1) data.todo.splice(idx, 1);
    data.completed.push(timerItem);
  } else {
    var idx = data.completed.indexOf(timerItem);
    if (idx !== -1) data.completed.splice(idx, 1);
    data.todo.push(timerItem);
  }
  dataObjectUpdated();

  // Check if the item should be added to the completed list or re-added to the todo list
  var target = (id === 'todo') ? document.getElementById('completed') : document.getElementById('todo');

  // Rebuild the li so timer buttons appear/disappear correctly
  parent.removeChild(item);
  addItemToDOM(timerItem, id === 'todo');
}

// Adds a new item to the todo or completed list
function addItemToDOM(item, completed) {
  var list = (completed) ? document.getElementById('completed') : document.getElementById('todo');

  var li = document.createElement('li');

  // Store item reference on the DOM node
  li._timerItem = item;

  // Task text node
  var textNode = document.createTextNode(item.text);
  li.appendChild(textNode);

  // Timer display
  var timerDisplay = document.createElement('span');
  timerDisplay.classList.add('timer-display');
  timerDisplay.textContent = formatTime(item.elapsed || 0);
  li.appendChild(timerDisplay);

  var buttons = document.createElement('div');
  buttons.classList.add('buttons');

  // Only show timer controls on todo items (not completed)
  if (!completed) {
    var timerStart = document.createElement('button');
    timerStart.classList.add('timer-start');
    timerStart.innerHTML = item.running ? pauseSVG : playSVG;
    timerStart.addEventListener('click', startTimer);

    var timerStop = document.createElement('button');
    timerStop.classList.add('timer-stop');
    timerStop.innerHTML = stopSVG;
    timerStop.addEventListener('click', stopTimer);

    buttons.appendChild(timerStart);
    buttons.appendChild(timerStop);
  }

  var complete = document.createElement('button');
  complete.classList.add('complete');
  complete.innerHTML = completeSVG;
  complete.addEventListener('click', completeItem);

  var remove = document.createElement('button');
  remove.classList.add('remove');
  remove.innerHTML = removeSVG;
  remove.addEventListener('click', removeItem);

  buttons.appendChild(complete);
  buttons.appendChild(remove);
  li.appendChild(buttons);

  list.insertBefore(li, list.childNodes[0]);
}
