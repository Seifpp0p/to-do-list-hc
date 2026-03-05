(function () {
  window.app = window.app || {};

  const state = window.app.state;
  const dom = window.app.dom;

  function showDailySummary() {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const endOfToday = startOfToday + 24 * 60 * 60 * 1000;

    const dueToday = state.todos.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate).getTime();
      return Number.isFinite(d) && d >= startOfToday && d < endOfToday;
    });

    const overdue = state.todos.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate).getTime();
      return Number.isFinite(d) && d < startOfToday && !t.done;
    });

    dom.todayTasksText.textContent = `Tasks due today: ${dueToday.length}`;
    dom.overdueTasksText.textContent = `Overdue tasks: ${overdue.length}`;
    dom.summaryDialog.showModal();
  }

  function initSummary() {
    dom.closeSummary.onclick = () => dom.summaryDialog.close();
  }

  window.app.summary = { initSummary, showDailySummary };
})();