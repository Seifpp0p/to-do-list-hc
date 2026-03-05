(function () {
  window.app = window.app || {};

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  function parseTaskInput(text) {
    const tagMatch = text.match(/#(\w+)/);
    const priorityMatch = text.match(/!(Low priority|Medium Priority|High Priority)/i);
    const dateMatch = text.match(/@(\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?)/);

    const tag = tagMatch ? tagMatch[1] : null;
    const priority = priorityMatch ? priorityMatch[1].toLowerCase() : null;
    const dueDate = dateMatch ? dateMatch[1] : "";

    const title = text
      .replace(/#\w+/g, "")
      .replace(/!(Low priority|Medium Priority|High Priority)/gi, "")
      .replace(/@\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?/g, "")
      .trim();

    return { title, tag, priority, dueDate };
  }

  function toLocalDateTimeInputValue(date) {
    const pad = (n) => String(n).padStart(2, "0");
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    const hh = pad(date.getHours());
    const mm = pad(date.getMinutes());
    return `${y}-${m}-${d}T${hh}:${mm}`;
  }

  window.app.utils = { uid, parseTaskInput, toLocalDateTimeInputValue };
})();