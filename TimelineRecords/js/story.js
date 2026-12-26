(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');
  const wrapped = (n, count) => ((n % count) + count) % count;

  // Count the first day as day one and do not change dates when a reader travels.
  function setupAnniversary() {
    const start = Date.parse($('.cover__since time').dateTime + 'T00:00:00+08:00');
    const day = 86400000;
    const line = $('.cover__time');
    const counter = document.createElement('strong');
    const fallback = line.textContent;
    let timer;
    function refresh() {
      clearTimeout(timer);
      const elapsed = Date.now() - start;
      const number = Math.floor(elapsed / day) + 1;
      if (number > 0) {
        counter.textContent = number;
        line.replaceChildren('这是我们在一起的第 ', counter, ' 天');
      } else {
        line.textContent = fallback;
      }
      timer = setTimeout(refresh, day - wrapped(elapsed, day) + 100);
    }
    refresh();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refresh();
    });
  }

  function setupNavigation() {
    const mast = $('#mast');
    const toggle = $('.menu');
    const links = $$('.nav a');
    const sections = links.map(link => $(link.hash));
    const compact = matchMedia('(max-width: 760px)');
    const setOpen = open => {
      mast.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭目录' : '打开目录');
    };
    toggle.hidden = false;
    mast.classList.add('is-ready');
    toggle.addEventListener('click', event => {
      const opening = !mast.classList.contains('is-open');
      setOpen(opening);
      if (opening && event.detail === 0) $('.nav [aria-current]').focus();
    });
    mast.addEventListener('click', event => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('pointerdown', event => {
      if (!mast.contains(event.target)) setOpen(false);
    });
    mast.addEventListener('focusout', event => {
      if (event.relatedTarget && !mast.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mast.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    compact.addEventListener('change', () => setOpen(false));

    let current = -1;
    let pending = false;
    function sync() {
      pending = false;
      const edge = innerHeight * 0.36;
      let index = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= edge) index = i;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
        index = sections.length - 1;
      }
      mast.classList.toggle('is-scrolled', scrollY > 30);
      if (current === index) return;
      current = index;
      links.forEach((link, i) => {
        if (i === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function schedule() {
      if (!pending) requestAnimationFrame(sync);
      pending = true;
    }
    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
  }

  function setupMusic() {
    const song = $('#song');
    const control = $('.music');
    const notice = $('.mast__notice');
    let timeout;
    function report() {
      notice.textContent = '音乐暂时无法播放，请稍后再试';
      clearTimeout(timeout);
      timeout = setTimeout(() => { notice.textContent = ''; }, 4000);
    }
    function sync() {
      const label = song.paused ? '播放音乐' : '暂停音乐';
      control.setAttribute('aria-pressed', String(!song.paused));
      control.setAttribute('aria-label', label);
      $('.music__text').textContent = label;
    }
    control.hidden = false;
    song.addEventListener('play', sync);
    song.addEventListener('pause', sync);
    song.addEventListener('error', report);
    control.addEventListener('click', async () => {
      notice.textContent = '';
      if (!song.paused) return song.pause();
      try {
        await song.play();
      } catch (error) {
        if (error.name !== 'AbortError') report();
        sync();
      }
    });
  }

  // Keep native vertical scrolling and multi-touch zoom. Only a deliberate
  // horizontal gesture turns a page, without swallowing a tap on a photo.
  function enableSwipe(surface, turn) {
    let start;
    surface.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    surface.addEventListener('touchcancel', () => { start = null; });
    surface.addEventListener('touchend', event => {
      if (!start || event.touches.length || window.visualViewport?.scale > 1) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        turn(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  function setupJournal() {
    const journal = $('.journal');
    const timeline = $('.timeline', journal);
    const pages = $$('.page', journal);
    const pager = $('.pager', journal);
    const count = $('.pager__count', pager);
    const prev = $('.prev', pager);
    const next = $('.next', pager);
    let current = 0;
    const ticks = pages.map((page, i) => {
      const tick = document.createElement('button');
      tick.type = 'button';
      tick.textContent = page.dataset.tick;
      tick.setAttribute('aria-label', page.dataset.tick + '，' + $('h3', page).textContent);
      tick.addEventListener('click', () => display(i));
      timeline.append(tick);
      return tick;
    });
    function centerTick() {
      const tick = ticks[current];
      const left = tick.offsetLeft + (tick.offsetWidth - timeline.clientWidth) / 2;
      timeline.scrollTo({ left, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    }
    function display(index) {
      if (index < 0 || index >= pages.length) return;
      const previous = current;
      current = index;
      pages.forEach((page, i) => {
        page.hidden = i !== index;
        if (index === i) ticks[i].setAttribute('aria-current', 'step');
        else ticks[i].removeAttribute('aria-current');
      });
      prev.disabled = index === 0;
      next.disabled = index === pages.length - 1;
      count.textContent = pad(index + 1) + '  /  ' + pad(pages.length);
      centerTick();
      if (previous === index) return;

      const active = pages[index];
      $('.sr-only', journal).textContent = '第 ' + (index + 1) + ' 页，' + $('h3', active).textContent;
      if (!reduceMotion.matches && active.animate) {
        const direction = index > previous ? 1 : -1;
        active.animate([
          { opacity: 0.3, transform: 'translateX(' + direction * 16 + 'px)' },
          { opacity: 1, transform: 'translateX(0)' }
        ], { duration: 365, easing: 'ease-out' });
      }
    }
    timeline.hidden = pager.hidden = false;
    journal.classList.add('is-ready');
    display(0);
    prev.addEventListener('click', () => display(current - 1));
    next.addEventListener('click', () => display(current + 1));
    journal.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const keys = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: pages.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      display(keys[event.key]);
      if (timeline.contains(event.target) || !document.activeElement.closest('.pager')) {
        ticks[current].focus({ preventScroll: true });
      }
    });
    enableSwipe($('.journal__pages'), direction => display(current + direction));
    window.addEventListener('resize', centerTick);
  }

  function setupDialog(dialog) {
    const close = $('.close', dialog);
    close.hidden = false;
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    return () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  }

  // Browsers may prefetch native lazy images more than a screen away.
  // Keep the full photo out of that initial batch, including on mobile.
  function deferAlbum() {
    const album = $('.album__spread');
    if (!('IntersectionObserver' in window) || album.getBoundingClientRect().top < innerHeight + 450) return;
    const reveal = () => {
      observer.disconnect();
      album.classList.remove('is-waiting');
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) reveal();
    }, { rootMargin: '450px' });
    album.classList.add('is-waiting');
    album.addEventListener('focusin', reveal, { once: true });
    observer.observe(album);
  }

  function setupViewer() {
    const dialog = $('#viewer');
    const open = setupDialog(dialog);
    const items = $$('.album a');
    const image = $('.viewer__image');
    const caption = $('[role="status"]', dialog);
    let current;
    function show(i) {
      current = wrapped(i, items.length);
      const entry = items[current];
      image.src = entry.href;
      image.alt = $('img', entry).alt;
      const type = entry.dataset.medium || '插画';
      caption.textContent = type + ' · ' + $('span', entry).textContent;
      caption.dataset.number = pad(current + 1) + ' / ' + pad(items.length);
    }
    $$('.album a, .page a').forEach(link => {
      const index = items.findIndex(item => item.href === link.href);
      if (index < 0) return;
      link.setAttribute('aria-haspopup', 'dialog');
      const zoom = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      zoom.setAttribute('class', 'icon magnifier');
      zoom.setAttribute('aria-hidden', 'true');
      zoom.innerHTML = '<use href="#zoom"/>';
      link.append(zoom);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
        event.preventDefault();
        show(index);
        open();
      });
    });
    $('.next', dialog).addEventListener('click', () => show(current + 1));
    $('.prev', dialog).addEventListener('click', () => show(current - 1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') show(current + 1);
      if (event.key === 'ArrowLeft') show(current - 1);
    });
    enableSwipe(image, direction => show(current + direction));
  }

  function setupLetter() {
    const mail = $('#mail');
    const open = setupDialog(mail);
    const envelope = $('.envelope');
    const button = $('.love');
    mail.removeAttribute('open');
    envelope.hidden = button.hidden = $('.post__hint').hidden = false;
    envelope.addEventListener('click', open);
    const key = 'fxk-lyn.letter.accepted';
    function setLoved(loved) {
      button.setAttribute('aria-pressed', String(loved));
      $('span', button).textContent = loved ? '心意已收到' : '收下这份心意';
    }
    try {
      setLoved(localStorage.getItem(key) === 'yes');
    } catch {
      // Private browsing may block storage. The control still works in memory.
    }
    button.addEventListener('click', () => {
      const loved = button.getAttribute('aria-pressed') !== 'true';
      setLoved(loved);
      if (loved && !reduceMotion.matches && button.animate) {
        for (let i = -3; i <= 3; i++) {
          const heart = document.createElement('i');
          heart.setAttribute('aria-hidden', 'true');
          heart.textContent = '♥';
          button.append(heart);
          const dx = i * 23;
          const dy = 90 - Math.abs(i) * 12;
          const motion = heart.animate([
            { opacity: 0, transform: 'scale(.4)' },
            { opacity: 1, offset: 0.3 },
            { opacity: 0, transform: 'translate(' + dx + 'px,-' + dy + 'px) rotate(' + 12 * i + 'deg)' }
          ], { duration: 850, delay: (i % 2 === 0 ? 100 : 0), easing: 'ease-out' });
          motion.onfinish = () => heart.remove();
        }
      }
      try {
        if (loved) localStorage.setItem(key, 'yes');
        else localStorage.removeItem(key);
      } catch {
        // Storage is optional.
      }
    });
  }

  if (!reduceMotion.matches) {
    const glints = $('.cover__glints');
    for (let i = 0; i < 22; i++) {
      const light = document.createElement('i');
      light.style.left = (i * 47 % 100) + '%';
      light.style.top = (i * 31 % 97) + '%';
      light.style.animationDelay = -(i * 1.11 % 5.8) + 's';
      glints.append(light);
    }
  }

  setupAnniversary();
  setupNavigation();
  setupMusic();
  setupJournal();
  deferAlbum();
  if (typeof $('#mail').showModal === 'function') {
    setupViewer();
    setupLetter();
  }
})();
