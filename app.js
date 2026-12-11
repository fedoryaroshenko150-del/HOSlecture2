(function () {
  const KEY = 'chem_course_done_v1';
  function getDone() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  function setDone(map) {
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
  }
  function refreshBadges() {
    const done = getDone();
    document.querySelectorAll('[data-page-id]').forEach(el => {
      const id = el.getAttribute('data-page-id');
      const mark = el.querySelector('.done-mark');
      if (mark) mark.textContent = done[id] ? '✓' : '';
    });
    const toggleBtn = document.getElementById('btn-mark-done');
    if (toggleBtn) {
      const id = toggleBtn.getAttribute('data-current-id');
      toggleBtn.textContent = done[id] ? '✓ Изучено (снять отметку)' : 'Отметить как изученное';
    }
    const progEl = document.getElementById('course-progress-text');
    if (progEl) {
      const count = Object.values(done).filter(Boolean).length;
      progEl.textContent = `Изучено тем: ${count} из 26`;
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    refreshBadges();
    const toggleBtn = document.getElementById('btn-mark-done');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const id = toggleBtn.getAttribute('data-current-id');
        const done = getDone();
        done[id] = !done[id];
        setDone(done);
        refreshBadges();
      });
    }
    const search = document.getElementById('course-search');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        document.querySelectorAll('.searchable-item').forEach(item => {
          const txt = item.textContent.toLowerCase();
          item.style.display = (!q || txt.includes(q)) ? '' : 'none';
        });
      });
    }
  });
})();
