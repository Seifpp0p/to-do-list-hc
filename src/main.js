(function () {
  window.app = window.app || {};

  window.app.trash.initTrash();
  window.app.dialogs.initDialogs();
  window.app.reminders.initReminders();
  window.app.summary.initSummary();
  window.app.handlers.initHandlers();

  window.app.core.render();
  window.app.reminders.checkReminders();

  setInterval(window.app.reminders.checkReminders, 30000);

  setTimeout(() => {
    window.app.summary.showDailySummary().catch(() => null);
  }, 500);
})();