(() => {
  const theme = document.querySelector('.theme');
  const html = document.documentElement;
  const syncTheme = () => theme.setAttribute('aria-pressed', String(html.dataset.theme === 'dark'));
  syncTheme();
  theme.addEventListener('click', () => {
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
    syncTheme();
    try { localStorage.setItem('theme', html.dataset.theme); } catch {}
  });

  const menu = document.querySelector('.menu');
  const header = document.querySelector('.mast');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('open', open);
  }
  menu.addEventListener('click', event => {
    const open = !header.classList.contains('open');
    setMenu(open);
    if (open && event.detail === 0) header.querySelector('nav a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  const library = document.querySelector('.library');
  if (library) {
    const search = document.querySelector('#search');
    const year = document.querySelector('#year');
    const buttons = [...library.querySelectorAll('[data-category]')];
    const papers = [...library.querySelectorAll('.paper')].map(element => ({
      element,
      group: element.closest('[data-group]').dataset.group,
      text: element.querySelector('.citation').content.textContent.toLowerCase()
    }));
    let category = '';
    function filter() {
      const words = search.value.trim().toLowerCase().split(/\s+/);
      let count = 0;
      papers.forEach(({ element, group, text }) => {
        const match = (!category || category === group) &&
          (!year.value || year.value === element.dataset.year) &&
          words.every(word => text.includes(word));
        element.hidden = !match;
        if (match) count++;
      });
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.category === category));
      });
      library.querySelectorAll('.collection').forEach(section => {
        section.hidden = !section.querySelector('.paper:not([hidden])');
      });
      document.querySelector('#matches').textContent = count + ' publications found';
      library.querySelector('.empty').hidden = count > 0;
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      category = button.dataset.category;
      filter();
    }));
    search.addEventListener('input', filter);
    year.addEventListener('change', filter);
    function clearFilters() {
      search.value = '';
      year.value = '';
      category = '';
      filter();
    }
    document.querySelector('#reset').addEventListener('click', () => {
      clearFilters();
      search.focus();
    });
    window.addEventListener('hashchange', () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target && target.closest('[hidden]')) {
        clearFilters();
        target.scrollIntoView();
      }
    });
  }

  const dialog = document.querySelector('#citation');
  if (dialog) {
    const text = dialog.querySelector('#citation-text');
    const status = dialog.querySelector('[role=status]');
    document.querySelectorAll('.cite').forEach(button => {
      button.addEventListener('click', () => {
        text.textContent = button.closest('.paper').querySelector('.citation').content.textContent.trim();
        status.textContent = '';
        dialog.showModal();
      });
    });
    dialog.querySelector('.copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text.textContent);
        status.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(text);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Text selected. Use Copy.';
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
  }
  html.classList.add('js');
})();
