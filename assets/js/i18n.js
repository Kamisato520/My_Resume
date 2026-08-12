/**
 * i18n.js - Bilingual Internationalization Manager for Qisong Zhang Academic Portfolio
 */

(function () {
  const STORAGE_KEY = 'spatialfolio_lang';
  let listeners = [];

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
    return navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = getInitialLang();

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'zh') return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    
    updateDomTranslations();
    updateToggleButtons();

    listeners.forEach(fn => {
      try { fn(currentLang); } catch (e) { console.error('i18n listener error:', e); }
    });
  }

  function getLang() {
    return currentLang;
  }

  function t(dataObj, fieldBase) {
    if (!dataObj) return '';
    const langKey = `${fieldBase}_${currentLang}`;
    if (dataObj[langKey] !== undefined) return dataObj[langKey];
    if (dataObj[`${fieldBase}_en`] !== undefined) return dataObj[`${fieldBase}_en`];
    if (dataObj[fieldBase] !== undefined) return dataObj[fieldBase];
    return '';
  }

  function updateDomTranslations() {
    const elements = document.querySelectorAll('[data-i18n-en], [data-i18n-zh]');
    elements.forEach(el => {
      const enText = el.getAttribute('data-i18n-en');
      const zhText = el.getAttribute('data-i18n-zh');
      if (currentLang === 'zh' && zhText) {
        el.innerHTML = zhText;
      } else if (currentLang === 'en' && enText) {
        el.innerHTML = enText;
      }
    });

    const placeholders = document.querySelectorAll('[data-i18n-placeholder-en]');
    placeholders.forEach(el => {
      const enText = el.getAttribute('data-i18n-placeholder-en');
      const zhText = el.getAttribute('data-i18n-placeholder-zh');
      el.placeholder = currentLang === 'zh' ? (zhText || enText) : enText;
    });
  }

  function updateToggleButtons() {
    const btns = document.querySelectorAll('.lang-btn');
    btns.forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === currentLang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function onLangChange(fn) {
    if (typeof fn === 'function') {
      listeners.push(fn);
    }
  }

  function initLangToggle() {
    const containers = document.querySelectorAll('.lang-switch-container');
    containers.forEach(container => {
      container.innerHTML = `
        <div class="lang-switch" role="group" aria-label="Language Toggle">
          <button class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en" aria-pressed="${currentLang === 'en'}">EN</button>
          <button class="lang-btn ${currentLang === 'zh' ? 'active' : ''}" data-lang="zh" aria-pressed="${currentLang === 'zh'}">中文</button>
        </div>
      `;
    });

    document.addEventListener('click', e => {
      const btn = e.target.closest('.lang-btn');
      if (btn) {
        const lang = btn.getAttribute('data-lang');
        if (lang) setLang(lang);
      }
    });

    updateDomTranslations();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangToggle();
  });

  window.i18n = {
    getLang,
    setLang,
    t,
    onLangChange,
    updateDomTranslations
  };
})();
