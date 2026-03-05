(function () {
  window.app = window.app || {};

  const { loadTodos, loadTrash } = window.app.storage;

  window.app.state = {
    todos: loadTodos(),
    trash: loadTrash(),
    filter: "all",
    search: "",
    pendingAction: { type: null, id: null },
    editingId: null,
    currentReminderId: null,
    lastDeleted: null,
    undoBtn: null,
    undoTimer: null,
    didShowSummary: false
  };
})();