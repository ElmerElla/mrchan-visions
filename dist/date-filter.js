(() => {
  const form = document.querySelector('#date-filter');
  const input = document.querySelector('#publish-date');
  const empty = document.querySelector('#filter-result');
  const items = Array.from(document.querySelectorAll('#projects .entry'));
  form.hidden = false;
  function refresh() {
    const date = input.value;
    let count = 0;
    for (const item of items) {
      const match = !date || item.querySelector('time').dateTime === date;
      item.hidden = !match;
      if (match) count++;
    }
    empty.hidden = !date || count > 0;
  }
  input.addEventListener('input', refresh);
  input.addEventListener('change', refresh);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', event => {
    event.preventDefault();
    input.value = '';
    refresh();
  });
  refresh();
})();
