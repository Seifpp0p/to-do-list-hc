(function () {
  window.app = window.app || {};

  const storage = window.app.storage;

  function togglePin(todo) {
    todo.pinned = !todo.pinned;
    todo.updatedAt = Date.now();
    storage.saveTodos(window.app.state.todos);
    window.app.core.render();
  }

  window.app.pin = { togglePin };
})();