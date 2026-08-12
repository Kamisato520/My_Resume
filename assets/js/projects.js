(() => {
  'use strict';
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;
  const filters = [...document.querySelectorAll('[data-project-filter]')];
  let projects = [];
  let activeFilter = 'all';
  const escapeHtml = (value = '') => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  const slugType = (type) => type.toLowerCase().replaceAll(' ','-');

  const render = () => {
    const visible = projects.filter((project) => activeFilter === 'all' || slugType(project.type) === activeFilter);
    grid.innerHTML = visible.map((project) => {
      const title = window.i18n ? window.i18n.t(project, 'title') : project.title_en || project.title;
      const eyebrow = window.i18n ? window.i18n.t(project, 'eyebrow') : project.eyebrow_en || project.eyebrow;
      const description = window.i18n ? window.i18n.t(project, 'description') : project.description_en || project.description;
      return `<article class="project-tile reveal visible"><a href="${escapeHtml(project.href)}" aria-label="Open ${escapeHtml(title)}"><img src="${escapeHtml(project.image)}" alt="" loading="lazy"><span class="project-tile-arrow">↗</span><div class="project-tile-copy"><div class="project-tile-meta"><span>${escapeHtml(eyebrow)}</span><span>${project.year}</span></div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><div class="project-tile-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div></div></a></article>`;
    }).join('');
  };

  if (window.i18n) window.i18n.onLangChange(render);


  filters.forEach((filter) => filter.addEventListener('click', () => {
    activeFilter = filter.dataset.projectFilter;
    filters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  }));

  fetch('/assets/data/research.json')
    .then((response) => response.ok ? response.json() : Promise.reject(new Error(`Unable to load projects (${response.status})`)))
    .then((data) => { projects = data.projects; render(); })
    .catch((error) => { grid.innerHTML = '<p>Projects could not be loaded. Please refresh the page.</p>'; console.error(error); });
})();
