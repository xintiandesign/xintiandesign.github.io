// Keep the original form fields and open a draft on static hosts.
document.addEventListener('submit', function (event) {
  const form = event.target;
  if (!form.closest('.w-form') || form.action.includes('/search')) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const lines = Array.from(new FormData(form), ([name, value]) => name + ': ' + value);
  window.location.href = 'mailto:xintiandesign@gmail.com?subject=Portfolio%20inquiry&body=' + encodeURIComponent(lines.join('\n'));
}, true);
