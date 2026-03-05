(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;
  const storage = window.app.storage;
  const { uid } = window.app.utils;

  function showUndo() {
    if (state.undoBtn) state.undoBtn.remove();
    if (state.undoTimer) clearTimeout(state.undoTimer);
    state.undoBtn = document.createElement("button");
    state.undoBtn.type = "button";
    state.undoBtn.textContent = "Undo delete (5s)";

    state.undoBtn.onclick = () => {
      if (!state.lastDeleted) return;
      state.todos.unshift({
        ...state.lastDeleted,
        id: uid(),
        reminded: false,
        updatedAt: Date.now()
      });

      state.lastDeleted = null;
      storage.saveTodos(state.todos);
      window.app.core.render();

      if (state.undoBtn) state.undoBtn.remove();
      state.undoBtn = null;
    };

    document.body.appendChild(state.undoBtn);

    state.undoTimer = setTimeout(() => {
      if (state.undoBtn) state.undoBtn.remove();
      state.undoBtn = null;
      state.lastDeleted = null;
    }, 5000);
  }

  function moveToTrash(todo) {
    state.trash.push({ ...todo, deletedAt: Date.now() });
    storage.saveTrash(state.trash);
  }

  function restoreLastDeleted() {
    if (!state.trash.length) return alert("Trash is empty");

    const last = state.trash.pop();
    storage.saveTrash(state.trash);

    state.todos.unshift({
      ...last,
      id: uid(),
      reminded: false,
      updatedAt: Date.now()
    });

    storage.saveTodos(state.todos);
    window.app.core.render();
  }

  function applyConfirmAction(action) {
    if (action.type === "todo" && action.id) {
      const t = state.todos.find((x) => x.id === action.id);
      if (!t) return;

      state.lastDeleted = { ...t };
      moveToTrash(t);
      state.todos = state.todos.filter((x) => x.id !== action.id);
      storage.saveTodos(state.todos);
      showUndo();
      return;
    }

    if (action.type === "completed") {
      const completed = state.todos.filter((t) => t.done);
      completed.forEach(moveToTrash);
      state.todos = state.todos.filter((t) => !t.done);
      storage.saveTodos(state.todos);
      return;
    }

    if (action.type === "all") {
      state.todos.forEach(moveToTrash);
      state.todos = [];
      storage.saveTodos(state.todos);
      return;
    }
  }

  function initTrash() {
    dom.restoreBtn.onclick = () => restoreLastDeleted();
  }

  window.app.trash = { initTrash, applyConfirmAction };
})();