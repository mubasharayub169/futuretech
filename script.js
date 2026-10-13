/* =========================================================
   FUTURE TECHNOLOGIES — Interactions v7
   Max Dynamic · Developer Playground
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 0. PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('done');
      setTimeout(() => preloader.remove(), 800);
    }, 3800);
  }

  /* ---------- 1. NAV + SCROLL PROGRESS + BACK-TOP ---------- */
  const nav = document.getElementById('nav');
  const progress = document.querySelector('.scroll-progress');
  const backTop = document.getElementById('backTop');
  const btProgress = document.getElementById('btProgress');

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) {
      if (y > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (y / h) * 100 : 0;
      progress.style.width = pct + '%';
    }
    if (backTop) {
      if (y > 600) backTop.classList.add('visible');
      else backTop.classList.remove('visible');
    }
    if (btProgress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? y / h : 0;
      const dash = 100.53;
      btProgress.style.strokeDashoffset = String(dash - (dash * p));
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 2. MOBILE MENU ---------- */
  const toggle = document.getElementById('menuToggle');
  const links  = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  /* ---------- 3. SCROLL REVEAL ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.setProperty('--d', delay + 'ms');
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- 4. STATS COUNTER ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => co.observe(el));
  }

  /* ---------- 5. SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- 6. SECTION SPY ---------- */
  const spyLinks = document.querySelectorAll('.nav-links a[data-spy]');
  const sections = Array.from(spyLinks).map(a => {
    const id = a.getAttribute('data-spy');
    return document.getElementById(id);
  }).filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          spyLinks.forEach(a => a.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[data-spy="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- 7. CUSTOM CURSOR ---------- */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const isFine = window.matchMedia('(pointer: fine)').matches;

  if (dot && ring && isFine) {
    dot.style.display = 'block';
    ring.style.display = 'block';

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    const ringLoop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(ringLoop);
    };
    requestAnimationFrame(ringLoop);

    // Hover state on interactive elements
    const hoverables = 'a, button, .btn, .work-card, .service, .price-card, .stack-category, .step, .trust-item, input, [role="button"]';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverables)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverables)) document.body.classList.remove('cursor-hover');
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
  }

  /* ---------- 8. PARALLAX ORBS ---------- */
  const orbs = document.querySelectorAll('.orb');
  if (orbs.length && isFine) {
    let ticking = false;
    document.addEventListener('mousemove', (e) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        orbs.forEach((orb, i) => {
          const depth = (i + 1) * 14;
          orb.style.marginLeft = (x * depth) + 'px';
          orb.style.marginTop = (y * depth) + 'px';
        });
        ticking = false;
      });
    });
  }

  /* ---------- 9. LIVE TERMINAL TYPING ---------- */
  const codeEl = document.querySelector('#liveCode code');
  if (codeEl) {
    const lines = [
      { html: `<span class="c-key">import</span> <span class="c-brace">{</span> <span class="c-var">Database</span><span class="c-brace">,</span> <span class="c-var">Auth</span><span class="c-brace">,</span> <span class="c-var">Deploy</span> <span class="c-brace">}</span> <span class="c-key">from</span> <span class="c-str">'@futuretech/core'</span><span class="c-brace">;</span>` },
      { html: `` },
      { html: `<span class="c-key">const</span> <span class="c-var">app</span> <span class="c-op">=</span> <span class="c-fn">createApp</span><span class="c-brace">({</span>` },
      { html: `  <span class="c-prop">client</span><span class="c-brace">:</span>   <span class="c-str">'your_business'</span><span class="c-brace">,</span>` },
      { html: `  <span class="c-prop">stack</span><span class="c-brace">:</span>    <span class="c-brace">[</span><span class="c-str">'react'</span><span class="c-brace">,</span> <span class="c-str">'node'</span><span class="c-brace">,</span> <span class="c-str">'postgres'</span><span class="c-brace">],</span>` },
      { html: `  <span class="c-prop">uptime</span><span class="c-brace">:</span>   <span class="c-str">'99.9%'</span><span class="c-brace">,</span>` },
      { html: `  <span class="c-prop">delivery</span><span class="c-brace">:</span> <span class="c-str">'on-time'</span>` },
      { html: `<span class="c-brace">});</span>` },
      { html: `` },
      { html: `<span class="c-comment">// shipping your next project…</span>` },
      { html: `<span class="c-key">await</span> <span class="c-var">app</span><span class="c-brace">.</span><span class="c-fn">deploy</span><span class="c-brace">(</span><span class="c-str">'production'</span><span class="c-brace">);</span>` }
    ];

    let currentLine = 0;
    const stripTags = (html) => {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return tmp.textContent || '';
    };

    const typeLine = () => {
      if (currentLine >= lines.length) {
        setTimeout(() => {
          codeEl.innerHTML = '';
          currentLine = 0;
          setTimeout(typeLine, 400);
        }, 4500);
        return;
      }
      const lineHtml = lines[currentLine];
      const stripped = stripTags(lineHtml);

      if (stripped.length === 0) {
        const div = document.createElement('div');
        div.innerHTML = '&nbsp;';
        codeEl.appendChild(div);
        currentLine++;
        setTimeout(typeLine, 60);
        return;
      }

      const lineEl = document.createElement('div');
      lineEl.innerHTML = lineHtml;
      codeEl.appendChild(lineEl);

      const charCount = stripped.length;
      let shown = 0;
      lineEl.style.clipPath = 'inset(0 100% 0 0)';

      const tick = () => {
        shown++;
        const pct = (shown / charCount) * 100;
        lineEl.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        if (shown < charCount) {
          setTimeout(tick, 16);
        } else {
          lineEl.style.clipPath = 'inset(0 0 0 0)';
          currentLine++;
          setTimeout(typeLine, 110);
        }
      };
      setTimeout(tick, 20);
    };
    setTimeout(typeLine, 800);
  }

  /* ---------- 10. LIVE CLOCK ---------- */
  const clock = document.getElementById('liveClock');
  if (clock) {
    const update = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      clock.textContent = `${hh}:${mm}:${ss}`;
    };
    update();
    setInterval(update, 1000);
  }

  /* ---------- 11. LIVE LATENCY ---------- */
  const ms = document.getElementById('liveMs');
  if (ms) {
    setInterval(() => {
      const val = Math.floor(Math.random() * 40) + 12;
      ms.textContent = val + 'ms';
    }, 2200);
  }

  /* ---------- 12. DEPLOY ID ---------- */
  const deploy = document.getElementById('deployId');
  if (deploy) {
    const chars = '0123456789abcdef';
    setInterval(() => {
      let id = '#';
      for (let i = 0; i < 7; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
      }
      deploy.textContent = id;
    }, 8000);
  }

  /* ---------- 13. WORD ROTATE ---------- */
  const wordRotate = document.getElementById('wordRotate');
  if (wordRotate) {
    const words = ['runs', 'powers', 'scales', 'grows'];
    let idx = 0;
    wordRotate.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    wordRotate.style.display = 'inline-block';
    setInterval(() => {
      idx = (idx + 1) % words.length;
      wordRotate.style.opacity = '0';
      wordRotate.style.transform = 'translateY(-6px)';
      setTimeout(() => {
        wordRotate.textContent = words[idx];
        wordRotate.style.opacity = '1';
        wordRotate.style.transform = 'translateY(0)';
      }, 200);
    }, 2800);
  }

  /* ---------- 14. UPTIME TICKER ---------- */
  const uptime = document.getElementById('uptime');
  if (uptime) {
    const start = Date.now();
    setInterval(() => {
      const sec = (Date.now() - start) / 1000;
      const pct = (99.98 + Math.sin(sec / 100) * 0.01).toFixed(2);
      uptime.textContent = pct + '%';
    }, 3000);
  }

  /* ---------- 15. SERVICE SPOTLIGHT ---------- */
  document.querySelectorAll('.service').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });

  /* ---------- 16. CMD PALETTE ---------- */
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdHint = document.getElementById('cmdHint');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const cmdItems = cmdList ? Array.from(cmdList.querySelectorAll('li')) : [];
  let cmdIdx = 0;

  const openCmd = () => {
    if (!cmdPalette) return;
    cmdPalette.classList.add('open');
    if (cmdHint) cmdHint.style.opacity = '0';
    document.body.style.overflow = 'hidden';
    if (cmdInput) cmdInput.focus();
    setCmdActive(0);
  };
  const closeCmd = () => {
    if (!cmdPalette) return;
    cmdPalette.classList.remove('open');
    if (cmdHint) cmdHint.style.opacity = '1';
    document.body.style.overflow = '';
  };
  const setCmdActive = (i) => {
    cmdIdx = Math.max(0, Math.min(i, cmdItems.length - 1));
    cmdItems.forEach((el, idx) => el.classList.toggle('active', idx === cmdIdx));
  };
  const runCmdItem = (el) => {
    if (!el) return;
    const goto = el.dataset.goto;
    const href = el.dataset.href;
    if (goto) {
      const target = document.querySelector(goto);
      if (target) {
        closeCmd();
        setTimeout(() => {
          const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 120);
      }
    } else if (href) {
      window.open(href, '_blank');
      closeCmd();
    }
  };

  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette && cmdPalette.classList.contains('open')) closeCmd();
      else openCmd();
    }
    if (!cmdPalette || !cmdPalette.classList.contains('open')) return;
    if (e.key === 'Escape') closeCmd();
    if (e.key === 'ArrowDown') { e.preventDefault(); setCmdActive(cmdIdx + 1); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setCmdActive(cmdIdx - 1); }
    if (e.key === 'Enter')     { e.preventDefault(); runCmdItem(cmdItems[cmdIdx]); }
  });

  cmdItems.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      setCmdActive(cmdItems.indexOf(el));
    });
    el.addEventListener('click', () => runCmdItem(el));
  });
  document.querySelectorAll('[data-close-cmd]').forEach(el => {
    el.addEventListener('click', closeCmd);
  });

  /* ---------- 17. CONFETTI BURST ---------- */
  const confettiBtn = document.getElementById('confettiBtn');
  if (confettiBtn) {
    confettiBtn.addEventListener('click', (e) => {
      // Just fire confetti; normal anchor behavior still scrolls to #contact
      const colors = ['#10b981', '#34d399', '#6ee7b7', '#22d3ee', '#f59e0b'];
      const rect = confettiBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 40; i++) {
        const span = document.createElement('span');
        span.className = 'confetti';
        span.style.left = cx + 'px';
        span.style.top = cy + 'px';
        span.style.background = colors[Math.floor(Math.random() * colors.length)];
        span.style.animationDuration = (1.4 + Math.random() * 1.2) + 's';
        span.style.animationDelay = (Math.random() * 0.15) + 's';
        const angle = (Math.random() * Math.PI * 2);
        const dist = 60 + Math.random() * 200;
        span.animate([
          { transform: `translate(0, 0) rotate(0deg)` },
          { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 100}px) rotate(${Math.random() * 720}deg)` },
          { transform: `translate(${Math.cos(angle) * dist * 1.4}px, 100vh) rotate(${Math.random() * 1080}deg)`, opacity: 0 }
        ], {
          duration: 1800 + Math.random() * 900,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        });
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 3000);
      }
    });
  }

  /* ---------- 18. VISITOR COUNTER ---------- */
  const vcNum = document.getElementById('vcNum');
  const visitorCounter = document.getElementById('visitorCounter');
  if (vcNum && visitorCounter) {
    let count = 12 + Math.floor(Math.random() * 8);
    const update = () => {
      vcNum.textContent = count;
      vcNum.classList.add('pop');
      setTimeout(() => vcNum.classList.remove('pop'), 300);
    };
    update();
    setInterval(() => {
      // Random drift, but tends upward slightly
      const drift = Math.floor(Math.random() * 5) - 2;
      count = Math.max(6, Math.min(45, count + drift + (Math.random() < 0.3 ? 1 : 0)));
      update();
    }, 3400);
  }

  /* ---------- 19. KONAMI EASTER EGG (type "future") ---------- */
  let seq = [];
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    seq.push(e.key.toLowerCase());
    seq = seq.slice(-6);
    if (seq.join('') === 'future') {
      const flash = document.createElement('div');
      flash.style.cssText = 'position:fixed;inset:0;background:radial-gradient(circle,rgba(34,211,238,0.35),transparent 70%);z-index:99998;pointer-events:none;opacity:0;transition:opacity 0.3s;';
      document.body.appendChild(flash);
      requestAnimationFrame(() => flash.style.opacity = '1');
      setTimeout(() => { flash.style.opacity = '0'; setTimeout(() => flash.remove(), 400); }, 500);
      document.documentElement.style.setProperty('--accent', '#22d3ee');
      setTimeout(() => document.documentElement.style.setProperty('--accent', '#10b981'), 3000);
      seq = [];
    }
  });

})();