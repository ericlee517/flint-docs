/* 文档站交互：主题、移动端目录、页内目录、代码复制 */
(() => {
  const root = document.documentElement;
  const body = document.body;

  /* ---------- 主题 ---------- */
  const stored = (() => {
    try {
      return localStorage.getItem('docs-theme');
    } catch {
      return null;
    }
  })();

  if (stored === 'dark' || stored === 'light') {
    root.dataset.theme = stored;
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('docs-theme', next);
      } catch {
        /* 无痕模式忽略 */
      }
    });
  });

  /* ---------- 移动端目录 ---------- */
  const menuButton = document.querySelector('[data-menu]');
  const backdrop = document.querySelector('[data-backdrop]');

  const closeMenu = () => body.classList.remove('is-menu-open');

  menuButton?.addEventListener('click', () => {
    body.classList.toggle('is-menu-open');
  });

  backdrop?.addEventListener('click', closeMenu);

  document.querySelectorAll('.sidebar a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  /* ---------- 当前页高亮 ---------- */
  const baseName = (href) => (href ?? '').split('/').pop() || 'index.html';
  const last = location.pathname.split('/').pop() ?? '';
  const here = last.includes('.') ? last : 'index.html';
  document.querySelectorAll('.nav a').forEach((link) => {
    if (baseName(link.getAttribute('href')) === here) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- 代码复制 ---------- */
  document.querySelectorAll('.content pre').forEach((pre) => {
    let wrapper = pre.parentElement;
    if (!wrapper || !wrapper.classList.contains('code-block')) {
      wrapper = document.createElement('div');
      wrapper.className = 'code-block';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-block__copy';
    button.textContent = '复制';
    wrapper.appendChild(button);

    button.addEventListener('click', async () => {
      const text = pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = '已复制';
        button.classList.add('is-done');
      } catch {
        button.textContent = '复制失败';
      }
      setTimeout(() => {
        button.textContent = '复制';
        button.classList.remove('is-done');
      }, 1600);
    });
  });

  /* ---------- 页内目录 ---------- */
  const toc = document.querySelector('[data-toc]');
  const headings = [...document.querySelectorAll('.content h2, .content h3')];

  if (toc && headings.length > 0) {
    headings.forEach((heading, index) => {
      if (!heading.id) heading.id = `section-${index + 1}`;
      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent ?? '';
      if (heading.tagName === 'H3') link.classList.add('toc__h3');
      toc.appendChild(link);
    });

    const links = [...toc.querySelectorAll('a')];
    const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length === 0) return;

        links.forEach((link) => link.classList.remove('is-active'));
        byId.get(visible[0].target.id)?.classList.add('is-active');
      },
      { rootMargin: '-4.5rem 0px -70% 0px', threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
  }
})();
