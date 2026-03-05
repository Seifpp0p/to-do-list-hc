(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;
  const storage = window.app.storage;
  const { toLocalDateTimeInputValue } = window.app.utils;

  function showReminder(todo) {
    state.currentReminderId = todo.id;
    dom.reminderText.textContent = `Task "${todo.title}" is due now.`;
    dom.reminderDialog.showModal();

    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("Task Reminder", { body: todo.title });
      } catch {}
    }
  }

  function checkReminders() {
    const now = Date.now();

    for (const todo of state.todos) {
      if (todo.done) continue;
      if (!todo.dueDate) continue;

      const due = new Date(todo.dueDate).getTime();
      if (!Number.isFinite(due)) continue;

      if (due <= now && !todo.reminded) {
        todo.reminded = true;
        todo.updatedAt = Date.now();
        storage.saveTodos(state.todos);
        showReminder(todo);
        break;
      }
    }
  }

  function initReminders() {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }

    dom.reminderClose.onclick = () => {
      state.currentReminderId = null;
      dom.reminderDialog.close();
    };

    dom.reminderDone.onclick = () => {
      if (!state.currentReminderId) return;
      const t = state.todos.find((x) => x.id === state.currentReminderId);
      if (t) {
        t.done = true;
        t.updatedAt = Date.now();
        storage.saveTodos(state.todos);
        window.app.core.render();
      }
      state.currentReminderId = null;
      dom.reminderDialog.close();
    };

    dom.reminderSnooze.onclick = () => {
      if (!state.currentReminderId) return;
      const t = state.todos.find((x) => x.id === state.currentReminderId);
      if (t) {
        const newTime = new Date(Date.now() + 10 * 60 * 1000);
        t.dueDate = toLocalDateTimeInputValue(newTime);
        t.reminded = false;
        t.updatedAt = Date.now();
        storage.saveTodos(state.todos);
        window.app.core.render();
      }
      state.currentReminderId = null;
      dom.reminderDialog.close();
    };
  }

  window.app.reminders = { initReminders, checkReminders };
})();