(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;

  function openConfirm(type, id, text) {
    state.pendingAction = { type, id };
    dom.deleteText.textContent = text || "Are you sure?";
    dom.deleteDialog.showModal();
  }

  function closeConfirm() {
    state.pendingAction = { type: null, id: null };
    dom.deleteDialog.close();
  }

  function openEdit(todoId, currentTitle) {
    state.editingId = todoId;
    dom.editInput.value = currentTitle || "";
    dom.editDialog.showModal();
  }

  function closeEdit() {
    state.editingId = null;
    dom.editDialog.close();
  }

  function initDialogs() {
    dom.cancelDelete.onclick = () => closeConfirm();

    dom.confirmDelete.onclick = () => {
      const action = state.pendingAction;
      window.app.trash.applyConfirmAction(action);
      closeConfirm();
      window.app.core.render();
    };

    dom.cancelEdit.onclick = () => closeEdit();

    dom.saveEdit.onclick = () => {
      const t = state.todos.find((x) => x.id === state.editingId);
      if (!t) return closeEdit();

      const newTitle = dom.editInput.value.trim();
      if (!newTitle) return alert("Title can't be empty");

      t.title = newTitle;
      t.updatedAt = Date.now();
      window.app.storage.saveTodos(state.todos);

      closeEdit();
      window.app.core.render();
    };
  }

  window.app.dialogs = { initDialogs, openConfirm, openEdit };
})();