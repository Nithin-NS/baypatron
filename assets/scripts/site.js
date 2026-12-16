(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 767px)');
  const pinned = matchMedia('(min-width: 768px) and (min-height: 700px)');
  const header = $('#site-header');
  const menu = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');
  const video = $('#hero-video');
  const stages = $$('.stage');
  const preview = $('#life-preview');
  const previewColumn = $('.preview-column');
  const previewHome = $('.life-layout');
  const lifeScroll = $('.life-scroll');
  const previewContent = $('#preview-content');
  const progress = $('#progress-fill');
  const dialog = $('#action-dialog');
  let active = -1, pending = null, frame = 0, opener = null, previewEffects = [];
  const motion = () => !reduce.matches && typeof window.anime === 'function';

  function setMenu(open, restore = false) {
    mobileNav.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('use', menu).setAttribute('href', open ? '#i-close' : '#i-menu');
    if (restore) menu.focus();
  }
  menu.addEventListener('click', () => setMenu(mobileNav.hidden));
  mobileNav.addEventListener('click', e => { if (e.target.closest('a,button')) setMenu(false); });
  const drops = $$('.nav-drop');
  drops.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) drops.forEach(other => { if (other !== d) other.open = false; });
  }));
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-drop')) drops.forEach(d => d.open = false);
    if (!e.target.closest('.site-header') && !mobileNav.hidden) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const open = drops.find(d => d.open);
      if (open) { open.open = false; $('summary', open).focus(); }
      else if (!mobileNav.hidden) setMenu(false, true);
    }
  });

  const dialogCopy = {
    start: ['Explore BayPatron', 'Tour the sample workspace to see orders, tables, reservations and reporting together.', 'Open sample dashboard', 'assets/demo/index.html'],
    login: ['Log in to the workspace', 'This is a website concept. Explore the sample dashboard without an account.', 'Open sample dashboard', 'assets/demo/index.html'],
    pricing: ['Pricing', 'Pricing is not published in this concept. Explore the platform to see what the workspace includes.', 'Explore platform', '#platform']
  };
  $$('[data-dialog]').forEach(button => button.addEventListener('click', () => {
    const [title, text, action, href] = dialogCopy[button.dataset.dialog];
    opener = button.closest('#mobile-nav') ? menu : button;
    $('#dialog-title').textContent = title;
    const content = $('#dialog-content');
    content.replaceChildren();
    const p = document.createElement('p'); p.textContent = text;
    const link = document.createElement('a'); link.className = 'button primary'; link.textContent = action; link.href = href;
    link.addEventListener('click', () => dialog.close());
    content.append(p, link);
    dialog.showModal();
  }));
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus({preventScroll:true}); });

  const heading = (title, sub) => '<div class="demo-title">' + title + '</div><p class="demo-sub">' + sub + '</p>';
  const row = (title, sub, badge, neutral = false) => '<div class="demo-row"><span><strong>' + title + '</strong><small>' + sub + '</small></span><span class="demo-badge' + (neutral ? ' neutral' : '') + '">' + badge + '</span></div>';
  const previews = [
    () => heading('Order #1048', 'Table 4 · Walk-in guest') +
      row('Burrata salad', '1 item', '$18.00', true) + row('Grilled salmon', '1 item', '$32.00', true) +
      '<div class="demo-timeline"><span class="selected">Received</span><span>Accepted</span><span>Preparing</span></div>',
    () => heading('Floor overview', 'Service floor · Harbor House') +
      '<div class="demo-floor">' + Array.from({length:9}, (_,i) => {
        const available = [1,5,8].includes(i);
        return '<div class="demo-table' + (available ? ' available' : '') + '"' + (i === 1 ? ' id="selected-table"' : '') + '>T0' + (i+1) + '<small>' + (available ? 'Available' : 'Occupied') + '</small></div>';
      }).join('') + '</div>',
    () => heading('Today’s reservations', 'Upcoming arrivals · Harbor House') +
      row('Evelyn Carter', '1:30 PM · 4 guests · Table 2', 'Confirmed') +
      row('Liam Foster', '2:00 PM · 2 guests · Table 6', 'Confirmed') +
      '<div class="demo-row"><span><strong>Mia Thompson</strong><small>2:45 PM · 6 guests</small></span><span class="demo-badge" id="booking-state">Table 8 assigned</span></div>',
    () => heading('Ingredient inventory', 'Stock levels · Sample menu') +
      [['Basil',72],['Salmon',24],['Olive oil',58]].map(([name,n]) => '<div class="demo-row"><span><strong>' + name + '</strong><span class="stock-track"><i style="width:' + n + '%"></i></span></span><b>' + n + '%</b></div>').join('') +
      '<div class="demo-alert">Salmon is running low. Review the next delivery.</div>',
    () => heading('Revenue analytics', 'Today · Sample performance') +
      '<div class="demo-row"><span><strong style="font-size:26px">$12,840</strong><small>Total revenue</small></span><span class="demo-badge">+12.8%</span></div>' +
      '<svg class="demo-chart" viewBox="0 0 340 120" aria-label="Illustrative rising revenue trend"><path class="chart-grid" d="M0 30h340M0 65h340M0 100h340"/><path class="chart-area" d="M0 100 42 88 84 78 126 60 168 37 210 47 252 23 294 33 340 8V120H0z"/><path class="chart-line" d="M0 100 42 88 84 78 126 60 168 37 210 47 252 23 294 33 340 8"/></svg>'
  ];

  function animatePreview() {
    if (!motion()) return;
    previewEffects.forEach(a => a.pause());
    previewEffects = [];
    const effect = options => { const a = window.anime(options); previewEffects.push(a); return a; };
    effect({targets:previewContent, opacity:[0.55,1], translateY:[6,0], duration:260, easing:'easeOutCubic'});
    if (active === 0) {
      effect({targets:{step:0}, step:2, duration:1800, easing:'linear',
        update:a => {
          const n = Math.min(2,Math.floor(a.progress / 34));
          if (active === 0) {
            $$('.demo-timeline span',previewContent).forEach((el,i) => el.classList.toggle('selected',i===n));
          }
        }
      });
    } else if (active === 1) {
      const table = $('#selected-table');
      const label = $('small',table);
      effect({targets:table, opacity:[0.55,1], duration:850, easing:'easeOutCubic',
        update:a => {
          if (!table.isConnected) return;
          const occupied = a.progress >= 40 && a.progress < 75;
          table.classList.toggle('available',!occupied);
          label.textContent = occupied ? 'Occupied' : 'Available';
        }
      });
    } else if (active === 2) {
      const badge = $('#booking-state');
      effect({targets:badge, opacity:[0.4,1], duration:850, easing:'easeOutCubic',
        update:a => { if (badge.isConnected) badge.textContent = a.progress < 45 ? 'New arrival' : 'Table 8 assigned'; }
      });
    } else if (active === 3) {
      effect({targets:$('.demo-alert'), opacity:[0.4,1], duration:650, easing:'easeOutCubic'});
    } else {
      const line = $('.demo-chart .chart-line');
      if (line) {
        const length = line.getTotalLength();
        effect({targets:line, strokeDashoffset:[length,0], duration:900, easing:'easeOutCubic'});
        line.style.strokeDasharray = length;
      }
    }
  }
  function selectStage(index, animate = true) {
    if (index === active && previewContent.innerHTML) return;
    previewEffects.forEach(a => a.pause());
    previewEffects = [];
    active = index;
    stages.forEach((stage,i) => {
      stage.classList.toggle('active',i===index);
      $('.stage-button',stage).setAttribute('aria-expanded',String(i===index));
      $('.stage-body',stage).setAttribute('aria-hidden',String(i!==index));
    });
    previewContent.innerHTML = previews[index]();
    $('#progress-label').textContent = '0' + (index+1) + ' / 05';
    progress.style.transform = 'scaleX(' + (index+1) + ')';
    if (mobile.matches) stages[index].append(previewColumn);
    if (animate) animatePreview();
  }
  function placePreview() {
    if (mobile.matches) stages[active].append(previewColumn);
    else previewHome.append(previewColumn);
  }
  function stageTarget(index) {
    if (pinned.matches) {
      const rect = lifeScroll.getBoundingClientRect();
      const headerHeight = header.offsetHeight;
      const travel = rect.height - (innerHeight - headerHeight);
      return Math.max(0, window.scrollY + rect.top - headerHeight + travel * index / (stages.length - 1));
    }
    return Math.max(0, window.scrollY + stages[index].getBoundingClientRect().top - innerHeight * 0.40 + 2);
  }
  function activate(index, scroll = true) {
    selectStage(index);
    if (scroll && mobile.matches) {
      const top = stages[index].getBoundingClientRect().top;
      if (top < header.offsetHeight + 8) stages[index].scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
    }
    if (scroll && !mobile.matches) {
      pending = {index, target:stageTarget(index)};
      window.scrollTo({top:pending.target,behavior:reduce.matches?'instant':'smooth'});
    }
  }
  stages.forEach((stage,i) => {
    const button = $('.stage-button',stage);
    button.addEventListener('click',() => activate(i));
    button.addEventListener('keydown',e => {
      const keys = {ArrowDown:(i+1)%5,ArrowUp:(i+4)%5,Home:0,End:4};
      if (!(e.key in keys)) return;
      e.preventDefault();
      const next = keys[e.key];
      $('.stage-button',stages[next]).focus({preventScroll:true});
      activate(next);
    });
  });
  $$('[data-stage-link]').forEach(link => link.addEventListener('click',e => {
    e.preventDefault();
    const index = Number(link.dataset.stageLink);
    selectStage(index);
    if (mobile.matches) {
      stages[index].scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
    } else {
      pending = {index,target:stageTarget(index)};
      window.scrollTo({top:pending.target,behavior:reduce.matches?'instant':'smooth'});
    }
  }));
  function updateScroll() {
    frame = 0;
    header.classList.toggle('scrolled',window.scrollY>8);
    if (mobile.matches) return;
    if (pending) {
      if (Math.abs(window.scrollY-pending.target)<3) pending = null;
      else return;
    }
    if (pinned.matches) {
      const rect = lifeScroll.getBoundingClientRect();
      const headerHeight = header.offsetHeight;
      const travel = rect.height - (innerHeight - headerHeight);
      const progress = Math.max(0, Math.min(1, (headerHeight - rect.top) / travel));
      selectStage(Math.round(progress * (stages.length - 1)));
      return;
    }
    const rect = previewHome.getBoundingClientRect();
    if (rect.bottom < 90 || rect.top > innerHeight*.4) return;
    let index = 0;
    stages.forEach((s,i) => { if (s.getBoundingClientRect().top <= innerHeight*.4+1) index = i; });
    selectStage(index);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(updateScroll); }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',() => { pending = null; schedule(); },{passive:true});
  ['wheel','touchstart','pointerdown'].forEach(type => window.addEventListener(type,() => {pending=null;},{passive:true}));
  window.addEventListener('keydown',e => { if (['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(e.key) && !e.target.closest('.stage-button')) pending=null; });
  mobile.addEventListener('change',() => { pending=null; setMenu(false); placePreview(); schedule(); });
  pinned.addEventListener('change',() => { pending=null; schedule(); });
  selectStage(0,false);
  placePreview();
  schedule();

  function syncVideo() {
    video.muted = true;
    video.poster = mobile.matches ? 'assets/images/dashboard-mobile.jpg' : 'assets/images/dashboard.jpg';
    if (reduce.matches) video.pause();
    else video.play().catch(() => {});
  }
  syncVideo();
  mobile.addEventListener('change',() => { video.load(); syncVideo(); });
  reduce.addEventListener('change',syncVideo);
  if (motion()) {
    window.anime.timeline({easing:'easeOutCubic'})
      .add({targets:header,opacity:[0,1],duration:240})
      .add({targets:'.hero h1',opacity:[0,1],translateY:[10,0],duration:380},'-=130')
      .add({targets:'.hero-intro p',opacity:[0,1],translateY:[6,0],duration:280},'-=230')
      .add({targets:'.hero-actions',opacity:[0,1],translateY:[6,0],duration:280},'-=200')
      .add({targets:'.show-window',opacity:[0,1],translateY:[10,0],duration:360},'-=180');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        window.anime({targets:entry.target,opacity:[0.65,1],translateY:[8,0],duration:380,easing:'easeOutCubic'});
      }),{threshold:0.12});
      $$('.section-head,.life-heading,.platform-art,.feature-list,.editorial,.hospitality-grid,.closing-inner').forEach(el => observer.observe(el));
      const lifeObserver = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
          lifeObserver.disconnect();
          if (active === 0) animatePreview();
        }
      }, {threshold:0.2});
      lifeObserver.observe(preview);
    }
  }
})();
