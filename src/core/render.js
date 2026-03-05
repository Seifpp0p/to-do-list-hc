(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;
  const storage = window.app.storage;

  function getVisibleTodos() {
    let visible = [...state.todos];

    if (state.filter === "active") visible = visible.filter((t) => !t.done);
    if (state.filter === "done") visible = visible.filter((t) => t.done);

    if (state.search) {
      visible = visible.filter((t) => (t.title || "").toLowerCase().includes(state.search));
    }

    visible.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
    return visible;
  }

  function updateStats() {
    const total = state.todos.length;
    const done = state.todos.filter((t) => t.done).length;
    const active = total - done;

    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const endOfToday = startOfToday + 24 * 60 * 60 * 1000;

    let dueToday = 0;
    let overdue = 0;

    for (const t of state.todos) {
      if (!t.dueDate) continue;
      const due = new Date(t.dueDate).getTime();
      if (!Number.isFinite(due)) continue;

      if (due >= startOfToday && due < endOfToday) dueToday++;
      if (due < startOfToday && !t.done) overdue++;
    }

    dom.stats.textContent =
      `Tasks: ${total} | Active: ${active} | Done: ${done} | Due Today: ${dueToday} | Overdue: ${overdue} | Trash: ${state.trash.length}`;
  }

  function updateProgress() {
    const total = state.todos.length;
    const done = state.todos.filter((t) => t.done).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    dom.progress.max = 100;
    dom.progress.value = percent;
  }

  function render() {
    dom.list.innerHTML = "";

    const visible = getVisibleTodos();

    if (!visible.length) {
      dom.list.innerHTML = "<li>No tasks</li>";
    } else {
      visible.forEach((todo) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = !!todo.done;
        checkbox.onchange = () => {
          todo.done = !todo.done;
          todo.updatedAt = Date.now();
          storage.saveTodos(state.todos);
          render();
        };

        const span = document.createElement("span");
        const tagText = todo.tag ? ` #${todo.tag}` : "";
        const priText = todo.priority ? ` !${todo.priority}` : " !low";
        const dateText = todo.dueDate ? ` @${todo.dueDate}` : " @No date";
        const pinText = todo.pinned ? " [PINNED]" : "";
        span.textContent = `${todo.title}${tagText}${pinText} | ${priText} | ${dateText}`;

        const pinBtn = document.createElement("button");
        pinBtn.type = "button";
        pinBtn.textContent = todo.pinned ? "Unpin" : "Pin";
        pinBtn.onclick = () => window.app.pin.togglePin(todo);

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => window.app.dialogs.openEdit(todo.id, todo.title);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.textContent = "Delete";
        delBtn.onclick = () =>
          window.app.dialogs.openConfirm("todo", todo.id, `Delete: "${todo.title}" ?`);

        li.append(checkbox, span, pinBtn, editBtn, delBtn);
        dom.list.appendChild(li);
      });
    }

    updateStats();
    updateProgress();
  }

  window.app.core = window.app.core || {};
  window.app.core.render = render;
})();