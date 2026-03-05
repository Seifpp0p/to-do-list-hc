(function () {
  window.app = window.app || {};

  const { parseTaskInput, uid } = window.app.utils;

  function buildTodoFromInput(raw, prioritySelectValue, dueDateInputValue) {
    const parsed = parseTaskInput(raw);

    const title = parsed.title || raw;
    if (!title) return null;

    const priority = parsed.priority || prioritySelectValue || "low";
    const dueDate = parsed.dueDate || dueDateInputValue || "";
    const tag = parsed.tag || null;

    return {
      id: uid(),
      title,
      tag,
      priority,
      dueDate,
      done: false,
      pinned: false,
      reminded: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  }

  window.app.smartInput = { buildTodoFromInput };
})();