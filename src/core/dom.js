(function () {
  window.app = window.app || {};

  window.app.dom = {
    form: document.getElementById("todoForm"),
    input: document.getElementById("todoInput"),
    prioritySelect: document.getElementById("priority"),
    dueDateInput: document.getElementById("dueDate"),
    list: document.getElementById("todoList"),
    stats: document.getElementById("stats"),
    progress: document.getElementById("taskProgress"),
    searchInput: document.getElementById("searchInput"),
    clearCompletedBtn: document.getElementById("clearCompletedBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    restoreBtn: document.getElementById("restoreBtn"),

    deleteDialog: document.getElementById("deleteDialog"),
    deleteText: document.getElementById("deleteText"),
    confirmDelete: document.getElementById("confirmDelete"),
    cancelDelete: document.getElementById("cancelDelete"),

    editDialog: document.getElementById("editDialog"),
    editInput: document.getElementById("editInput"),
    saveEdit: document.getElementById("saveEdit"),
    cancelEdit: document.getElementById("cancelEdit"),

    reminderDialog: document.getElementById("reminderDialog"),
    reminderText: document.getElementById("reminderText"),
    reminderDone: document.getElementById("reminderDone"),
    reminderSnooze: document.getElementById("reminderSnooze"),
    reminderClose: document.getElementById("reminderClose"),

    summaryDialog: document.getElementById("summaryDialog"),
    todayTasksText: document.getElementById("todayTasks"),
    overdueTasksText: document.getElementById("overdueTasks"),
    closeSummary: document.getElementById("closeSummary")
  };
})();