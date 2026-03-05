(function () {
  window.app = window.app || {};

  const sKey = "todos_v4";
  const tKey = "todos_trash_v4";

  function loadTodos() {
    try {
      const raw = localStorage.getItem(sKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTodos(todos) {
    localStorage.setItem(sKey, JSON.stringify(todos));
  }

  function loadTrash() {
    try {
      const raw = localStorage.getItem(tKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTrash(trash) {
    localStorage.setItem(tKey, JSON.stringify(trash));
  }

  window.app.storage = { loadTodos, saveTodos, loadTrash, saveTrash };
})();