(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;
  const storage = window.app.storage;

  function initHandlers() {
    document.querySelectorAll("button[data-filter]").forEach((btn) => {
      btn.onclick = () => {
        state.filter = btn.dataset.filter;
        window.app.core.render();
      };
    });

    dom.searchInput.oninput = () => {
      state.search = dom.searchInput.value.trim().toLowerCase();
      window.app.core.render();
    };

    dom.form.onsubmit = (e) => {
      e.preventDefault();

      const raw = dom.input.value.trim();
      if (!raw) return;

      const todo = window.app.smartInput.buildTodoFromInput(
        raw,
        dom.prioritySelect.value,
        dom.dueDateInput.value
      );

      if (!todo) return;

      state.todos.unshift(todo);
      storage.saveTodos(state.todos);

      dom.input.value = "";
      window.app.core.render();
    };

    dom.clearCompletedBtn.onclick = () => {
      const completedCount = state.todos.filter((t) => t.done).length;
      if (!completedCount) return alert("No completed tasks");
      window.app.dialogs.openConfirm("completed", null, `Delete ${completedCount} completed task(s)?`);
    };

    dom.clearAllBtn.onclick = () => {
      if (!state.todos.length) return alert("No tasks to delete");
      window.app.dialogs.openConfirm("all", null, "Delete ALL tasks?");
    };
  }

  window.app.handlers = { initHandlers };
})();