(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const backTop = document.getElementById('backTop');
  if (nav || backTop) {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      if (nav) nav.classList.toggle('scrolled', scrollY > 20);
      if (backTop) backTop.classList.toggle('visible', scrollY > 600);
    };
    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
  }

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.addEventListener('click', event => {
      if (!event.target.closest('a')) return;
      menuToggle.classList.remove('open');
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  }

  const codeTabs = Array.from(document.querySelectorAll('[data-code-tab]'));
  const codeBlock = document.querySelector('#liveCode code');
  if (codeBlock && codeTabs.length) {
    const codePanel = document.getElementById('liveCode');
    const lineNumbers = document.createElement('span');
    lineNumbers.className = 'line-numbers';
    lineNumbers.setAttribute('aria-hidden', 'true');
    codePanel.insertBefore(lineNumbers, codeBlock);

    const updateLineNumbers = () => {
      const lineCount = codeBlock.textContent.split('\n').length;
      lineNumbers.textContent = Array.from({ length: lineCount }, (_, index) =>
        String(index + 1).padStart(2, '0')
      ).join('\n');
    };

    const examples = {
      clinic: {
        title: 'Example build · clinic app',
        project: 'Clinic app',
        code: `<span class="c-comment">// src/clinic/appointments.ts</span>
<span class="c-key">const</span> booking = <span class="c-key">await</span> appointments.<span class="c-fn">create</span>({
  patientId: <span class="c-str">"PT-2048"</span>,
  doctorId: <span class="c-str">"DR-017"</span>,
  status: <span class="c-str">"confirmed"</span>,
});

<span class="c-key">await</span> notifications.<span class="c-fn">sendReminder</span>(booking);<span class="code-caret" aria-hidden="true"></span>`
      },
      orders: {
        title: 'Example build · ordering system',
        project: 'Orders app',
        code: `<span class="c-comment">// src/orders/create-order.ts</span>
<span class="c-key">const</span> order = <span class="c-key">await</span> orders.<span class="c-fn">create</span>({
  customerId: <span class="c-str">"CUS-1204"</span>,
  items: cart.<span class="c-fn">getItems</span>(),
  delivery: <span class="c-str">"scheduled"</span>,
});

<span class="c-key">await</span> inventory.<span class="c-fn">reserve</span>(order.items);<span class="code-caret" aria-hidden="true"></span>`
      },
      api: {
        title: 'Example build · API endpoint',
        project: 'Business API',
        code: `<span class="c-comment">// src/api/reports/route.ts</span>
<span class="c-key">export async function</span> <span class="c-fn">GET</span>(request) {
  <span class="c-key">const</span> range = request.url.<span class="c-fn">searchParams</span>;
  <span class="c-key">const</span> report = <span class="c-key">await</span> analytics
    .<span class="c-fn">salesSummary</span>(range);

  <span class="c-key">return</span> Response.<span class="c-fn">json</span>(report);
}<span class="code-caret" aria-hidden="true"></span>`
      }
    };
    const title = document.getElementById('termTitle');
    const project = document.getElementById('termProject');

    codeTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const example = examples[tab.dataset.codeTab];
        if (!example) return;
        codeTabs.forEach(item => {
          const selected = item === tab;
          item.classList.toggle('active', selected);
          item.setAttribute('aria-selected', String(selected));
          item.tabIndex = selected ? 0 : -1;
        });
        codeBlock.innerHTML = example.code;
        codePanel.setAttribute('aria-labelledby', tab.id);
        updateLineNumbers();
        if (title) title.textContent = example.title;
        if (project) project.textContent = example.project;
      });
      tab.addEventListener('keydown', event => {
        const index = codeTabs.indexOf(tab);
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % codeTabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + codeTabs.length) % codeTabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = codeTabs.length - 1;
        if (nextIndex === undefined) return;
        event.preventDefault();
        codeTabs[nextIndex].focus();
        codeTabs[nextIndex].click();
      });
    });
    updateLineNumbers();
  }

  const projectGrid = document.getElementById('projectGrid');
  if (projectGrid) {
    const cards = Array.from(projectGrid.querySelectorAll('.work-card'));
    const search = document.getElementById('projectSearch');
    const count = document.getElementById('projectCount');
    const empty = document.getElementById('projectEmpty');
    const filters = Array.from(document.querySelectorAll('[data-filter]'));
    let activeFilter = 'all';

    const updateProjects = () => {
      const query = search ? search.value.trim().toLowerCase() : '';
      let visible = 0;
      cards.forEach(card => {
        const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
        const matchesSearch = !query || card.textContent.toLowerCase().includes(query);
        card.hidden = !(matchesFilter && matchesSearch);
        if (!card.hidden) visible++;
      });
      if (count) count.textContent = `Showing ${visible} project${visible === 1 ? '' : 's'}`;
      if (empty) empty.hidden = visible > 0;
    };

    filters.forEach(button => {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;
        filters.forEach(filter => {
          const selected = filter === button;
          filter.classList.toggle('active', selected);
          filter.setAttribute('aria-pressed', String(selected));
        });
        updateProjects();
      });
    });
    if (search) search.addEventListener('input', updateProjects);
    updateProjects();
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const packageName = new URLSearchParams(window.location.search).get('package');
    const details = document.getElementById('contactMessage');
    if (packageName && details) details.value = `I'm interested in the ${packageName} package.`;

    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const message = [
        'Assalam o Alaikum, I would like to discuss a project.',
        `Name: ${data.get('name')}`,
        `Business: ${data.get('business') || 'Not provided'}`,
        `Phone: ${data.get('phone')}`,
        `Service: ${data.get('service')}`,
        `Project details: ${data.get('message') || 'Not provided'}`
      ].join('\n');
      window.location.assign(`https://wa.me/923216167512?text=${encodeURIComponent(message)}`);
    });
  }
})();
