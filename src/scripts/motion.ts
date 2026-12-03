export function initSiteMotion() {
  initAnnouncementBar();
  initHeaderAndNavigation();
  initHeroCrossfade();
  initAutoplayVideoStages();
  initScrollProgress();
  initCopyButtons();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const isTouchOrMobile =
    window.matchMedia('(max-width: 900px)').matches ||
    window.matchMedia('(pointer: coarse)').matches;

  let motionInitialized = false;
  const triggerInteractiveMotion = () => {
    if (motionInitialized) return;
    motionInitialized = true;
    window.removeEventListener('scroll', triggerInteractiveMotion);
    window.removeEventListener('touchstart', triggerInteractiveMotion);
    window.removeEventListener('wheel', triggerInteractiveMotion);
    window.removeEventListener('mousemove', triggerInteractiveMotion);
    window.removeEventListener('pointermove', triggerInteractiveMotion);
    window.removeEventListener('keydown', triggerInteractiveMotion);

    document.body.classList.add('is-motion-active');
    initCssScrollChoreography();

    if (!isTouchOrMobile) {
      document.querySelector('[data-hero-slide].is-active')?.classList.add('is-kenburns');
      void initDesktopLuxuryMotion();
    }
  };

  window.addEventListener('scroll', triggerInteractiveMotion, { once: true, passive: true });
  window.addEventListener('touchstart', triggerInteractiveMotion, { once: true, passive: true });
  window.addEventListener('wheel', triggerInteractiveMotion, { once: true, passive: true });
  window.addEventListener('mousemove', triggerInteractiveMotion, { once: true, passive: true });
  window.addEventListener('pointermove', triggerInteractiveMotion, { once: true, passive: true });
  window.addEventListener('keydown', triggerInteractiveMotion, { once: true, passive: true });
  window.setTimeout(triggerInteractiveMotion, 7200);
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    const defaultLabel = btn.textContent?.trim() || 'Copy';
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copyText;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied Address';
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 2000);
      } catch {
        // Ignore clipboard denial on non-secure contexts
      }
    });
  });
}

function initCssScrollChoreography() {
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const lineContainers = Array.from(document.querySelectorAll<HTMLElement>('[data-line-reveal]'));
  const staggerGroups = Array.from(document.querySelectorAll<HTMLElement>('[data-stagger]'));
  const editorialRows = Array.from(document.querySelectorAll<HTMLElement>('[data-editorial-row]'));

  const allTargets = [...revealEls, ...lineContainers, ...staggerGroups, ...editorialRows];
  if (!allTargets.length) return;

  const viewportThreshold = window.innerHeight * 0.94;
  // Batch read all geometry BEFORE mutating classes
  const belowFold = allTargets.filter((el) => el.getBoundingClientRect().top > viewportThreshold);
  if (!belowFold.length) return;

  belowFold.forEach((el) => {
    el.classList.add('is-reveal-pending');
    if (el.hasAttribute('data-line-reveal')) {
      el.querySelectorAll<HTMLElement>('[data-line]').forEach((line, idx) => {
        line.style.setProperty('--reveal-delay', `${idx * 85}ms`);
      });
    }
    if (el.hasAttribute('data-stagger')) {
      Array.from(el.children).forEach((child, idx) => {
        (child as HTMLElement).style.setProperty('--stagger-delay', `${Math.min(idx, 12) * 65}ms`);
      });
    }
  });

  const markRevealed = (el: Element) => {
    el.classList.remove('is-reveal-pending');
    el.classList.add('is-revealed');
  };

  if (!('IntersectionObserver' in window)) {
    belowFold.forEach(markRevealed);
    return;
  }

  const pendingSet = new Set<Element>(belowFold);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        markRevealed(entry.target);
        pendingSet.delete(entry.target);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0.04 }
  );

  belowFold.forEach((el) => io.observe(el));

  // Ensure elements already above fold after fast jumps or anchors always reveal
  const sweepPassed = () => {
    if (!pendingSet.size) return;
    const vh = window.innerHeight;
    pendingSet.forEach((el) => {
      if ((el as HTMLElement).getBoundingClientRect().top <= vh * 0.96) {
        markRevealed(el);
        pendingSet.delete(el);
        io.unobserve(el);
      }
    });
  };
  window.addEventListener('scroll', sweepPassed, { passive: true });
}

async function initDesktopLuxuryMotion() {
  const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Subtle hero content depth parallax on desktop scroll
  const heroCopy = document.querySelector<HTMLElement>('.hero__copy');
  const heroSection = document.getElementById('hero-section');
  if (heroCopy && heroSection) {
    gsap.to(heroCopy, {
      y: -36,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Editorial image scrub parallax
  document.querySelectorAll<HTMLElement>('[data-editorial-row]').forEach((row) => {
    const media = row.querySelector<HTMLElement>('[data-editorial-media]');
    const img = media?.querySelector('img');
    if (img) {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  });

  // Animate stroke drawing on brand promise icons
  const drawSvgs = Array.from(document.querySelectorAll<SVGElement>('[data-draw-icon]'));
  if (drawSvgs.length && 'IntersectionObserver' in window) {
    const svgIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          svgIo.unobserve(entry.target);
          entry.target
            .querySelectorAll<SVGGeometryElement>('path, circle, rect, polyline, line')
            .forEach((shape) => {
              if (typeof shape.getTotalLength === 'function') {
                const len = shape.getTotalLength();
                shape.style.strokeDasharray = `${len}`;
                shape.style.strokeDashoffset = `${len}`;
                gsap.to(shape, {
                  strokeDashoffset: 0,
                  duration: 1.05,
                  ease: 'power3.out',
                });
              }
            });
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 }
    );
    drawSvgs.forEach((svg) => svgIo.observe(svg));
  }

  initDesktopTilt(gsap);
  initMagneticButtons(gsap);
}

function initAnnouncementBar() {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-announcement-item]'));
  if (items.length <= 1) return;

  let index = 0;
  let paused = false;
  const bar = document.getElementById('announcement-bar');

  bar?.addEventListener('mouseenter', () => {
    paused = true;
  });
  bar?.addEventListener('mouseleave', () => {
    paused = false;
  });
  bar?.addEventListener('focusin', () => {
    paused = true;
  });
  bar?.addEventListener('focusout', () => {
    paused = false;
  });

  window.setInterval(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    items[index].classList.remove('is-active');
    items[index].setAttribute('aria-hidden', 'true');
    items[index].tabIndex = -1;
    index = (index + 1) % items.length;
    items[index].classList.add('is-active');
    items[index].setAttribute('aria-hidden', 'false');
    items[index].tabIndex = 0;
  }, 5200);
}

function initHeaderAndNavigation() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const isOverlayHero = header.dataset.heroOverlay === 'true';
  let lastY = 0;
  let ticking = false;

  const updateHeaderState = () => {
    const y = window.scrollY;
    const megaOpen = header.classList.contains('has-mega-open');
    const searchOpen = document.body.classList.contains('is-search-open');
    const drawerOpen = document.body.classList.contains('is-drawer-open');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isOverlayHero || y > 48 || megaOpen || searchOpen || drawerOpen) {
      header.classList.add('is-solid');
    } else {
      header.classList.remove('is-solid');
    }

    const isCompactViewport = window.innerWidth < 1024;
    if (!reducedMotion && !isCompactViewport && !megaOpen && !searchOpen && !drawerOpen) {
      if (y > 160 && y > lastY + 8) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 4 || y <= 160) {
        header.classList.remove('is-hidden');
      }
    } else {
      header.classList.remove('is-hidden');
    }

    lastY = y;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Mega-menu (keyboard + pointer accessible)
  const trigger = document.getElementById('mega-menu-trigger');
  const panel = document.getElementById('mega-menu-panel');
  const closeMegaBtn = document.getElementById('mega-menu-close');
  let closeTimer: number | undefined;
  let openedByHoverAt = 0;

  const openMega = () => {
    window.clearTimeout(closeTimer);
    trigger?.setAttribute('aria-expanded', 'true');
    panel?.classList.add('is-open');
    panel?.setAttribute('aria-hidden', 'false');
    header.classList.add('has-mega-open');
    updateHeaderState();
  };

  const closeMega = (returnFocus = false) => {
    trigger?.setAttribute('aria-expanded', 'false');
    panel?.classList.remove('is-open');
    panel?.setAttribute('aria-hidden', 'true');
    header.classList.remove('has-mega-open');
    updateHeaderState();
    if (returnFocus) trigger?.focus();
  };

  trigger?.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const justOpenedByHover = Date.now() - openedByHoverAt < 500;
    if (expanded && !justOpenedByHover) {
      closeMega();
    } else {
      openMega();
    }
  });

  trigger?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openMega();
      const firstLink = panel?.querySelector<HTMLElement>('a, button');
      firstLink?.focus();
    }
  });

  const megaWrapper = document.getElementById('mega-menu-wrapper');
  megaWrapper?.addEventListener('mouseenter', () => {
    if (window.innerWidth >= 1024) {
      if (trigger?.getAttribute('aria-expanded') !== 'true') {
        openedByHoverAt = Date.now();
      }
      openMega();
    }
  });
  megaWrapper?.addEventListener('mouseleave', () => {
    if (window.innerWidth >= 1024) {
      closeTimer = window.setTimeout(() => closeMega(false), 160);
    }
  });
  closeMegaBtn?.addEventListener('click', () => closeMega(true));

  // Mobile navigation drawer
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileClose = document.getElementById('mobile-nav-close');

  const setDrawerOpen = (open: boolean) => {
    document.body.classList.toggle('is-drawer-open', open);
    mobileDrawer?.classList.toggle('is-open', open);
    mobileDrawer?.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      const first = mobileDrawer?.querySelector<HTMLElement>('button, a');
      first?.focus();
    } else {
      mobileBtn?.focus();
    }
    updateHeaderState();
  };

  mobileBtn?.addEventListener('click', () => setDrawerOpen(true));
  mobileClose?.addEventListener('click', () => setDrawerOpen(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });

  // Search overlay
  const searchOpenBtn = document.getElementById('search-overlay-trigger');
  const searchOverlay = document.getElementById('search-overlay');
  const searchCloseBtn = document.getElementById('search-overlay-close');
  const searchInput = document.getElementById('global-search-input') as HTMLInputElement | null;

  const setSearchOpen = (open: boolean) => {
    document.body.classList.toggle('is-search-open', open);
    searchOverlay?.classList.toggle('is-open', open);
    searchOverlay?.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      closeMega(false);
      window.setTimeout(() => searchInput?.focus(), 60);
    } else {
      searchOpenBtn?.focus();
    }
    updateHeaderState();
  };

  searchOpenBtn?.addEventListener('click', () => setSearchOpen(true));
  searchCloseBtn?.addEventListener('click', () => setSearchOpen(false));
  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) setSearchOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (panel?.classList.contains('is-open')) closeMega(true);
      if (searchOverlay?.classList.contains('is-open')) setSearchOpen(false);
      if (mobileDrawer?.classList.contains('is-open')) setDrawerOpen(false);
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setSearchOpen(!searchOverlay?.classList.contains('is-open'));
    }
  });
}

function initHeroCrossfade() {
  const mediaWrap = document.querySelector<HTMLElement>('.hero__media');
  const heroVideo = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  if (heroVideo) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const videoSrc = heroVideo.dataset.videoSrc;
    if (reduced) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    } else if (videoSrc) {
      let started = false;
      const startHeroVideo = () => {
        if (started) return;
        started = true;
        heroVideo.src = videoSrc;
        heroVideo.preload = 'auto';
        heroVideo.load();
        void heroVideo.play().catch(() => {});
      };
      if (window.innerWidth >= 900) {
        startHeroVideo();
      } else {
        const trigger = () => startHeroVideo();
        window.addEventListener('scroll', trigger, { passive: true, once: true });
        window.addEventListener('touchstart', trigger, { passive: true, once: true });
        window.addEventListener('pointerdown', trigger, { passive: true, once: true });
        window.addEventListener('keydown', trigger, { passive: true, once: true });
        window.setTimeout(startHeroVideo, 7000);
      }
    }
  }
  const tpl = document.getElementById('hero-extra-slides-tpl') as HTMLTemplateElement | null;
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-hero-dot]'));
  if (!mediaWrap) return;

  let slidesHydrated = false;
  const ensureSlidesHydrated = () => {
    if (slidesHydrated || !tpl) return;
    slidesHydrated = true;
    const scrim = mediaWrap.querySelector('.hero__scrim');
    const frag = tpl.content.cloneNode(true);
    if (scrim) {
      mediaWrap.insertBefore(frag, scrim);
    } else {
      mediaWrap.appendChild(frag);
    }
  };

  let current = 0;
  let timer: number | undefined;

  const showSlide = (nextIdx: number) => {
    ensureSlidesHydrated();
    const slides = Array.from(mediaWrap.querySelectorAll<HTMLElement>('[data-hero-slide]'));
    if (!slides.length || !slides[nextIdx]) return;

    slides[current]?.classList.remove('is-active', 'is-kenburns');
    dots[current]?.setAttribute('aria-selected', 'false');
    dots[current]?.classList.remove('is-active');

    current = nextIdx;

    slides[current].classList.add('is-active', 'is-kenburns');
    dots[current]?.setAttribute('aria-selected', 'true');
    dots[current]?.classList.add('is-active');
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      if (timer) window.clearInterval(timer);
    });
  });

  if (dots.length <= 1) return;

  const heroEl = document.getElementById('hero-section');
  let heroVisible = true;
  if (heroEl && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.1 }
    );
    io.observe(heroEl);
  }

  timer = window.setInterval(() => {
    if (!heroVisible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    showSlide((current + 1) % dots.length);
  }, 7500);
}

function initAutoplayVideoStages() {
  const stages = Array.from(document.querySelectorAll<HTMLElement>('[data-autoplay-video]'));
  if (!stages.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mountVideo = (stage: HTMLElement, muted: boolean) => {
    if (stage.dataset.videoMounted === 'true') return;
    const ytId = stage.dataset.autoplayVideo;
    if (!ytId) return;

    stage.dataset.videoMounted = 'true';
    const title = stage.dataset.videoTitle || 'Shyam Sundar Chandiwala Video';
    const src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&rel=0&enablejsapi=1&loop=1&playlist=${ytId}`;

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.loading = 'eager';
    iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;';

    const soundBtn = document.createElement('button');
    soundBtn.type = 'button';
    soundBtn.className = 'video-sound-toggle';
    let isMuted = muted;
    soundBtn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
    soundBtn.textContent = isMuted ? 'Muted · Tap for Sound' : 'Sound On';
    soundBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      soundBtn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
      soundBtn.textContent = isMuted ? 'Muted · Tap for Sound' : 'Sound On';
      const cmd = isMuted
        ? '{"event":"command","func":"mute","args":[]}'
        : '{"event":"command","func":"unMute","args":[]}';
      iframe.contentWindow?.postMessage(cmd, '*');
      if (!isMuted) {
        iframe.contentWindow?.postMessage('{"event":"command","func":"setVolume","args":[100]}', '*');
      }
    });

    stage.innerHTML = '';
    stage.style.position = 'relative';
    stage.appendChild(iframe);
    stage.appendChild(soundBtn);
  };

  stages.forEach((stage) => {
    const trigger = stage.querySelector<HTMLElement>('[data-video-trigger]');
    const bubble = document.getElementById('film-cursor-bubble');

    if (bubble && trigger && trigger.id === 'film-lightbox-trigger') {
      trigger.addEventListener('mousemove', (e) => {
        if (
          window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
          window.matchMedia('(pointer: coarse)').matches ||
          window.innerWidth <= 900
        ) {
          return;
        }
        const rect = trigger.getBoundingClientRect();
        bubble.style.opacity = '1';
        bubble.style.transform = `translate3d(${e.clientX - rect.left - 42}px, ${e.clientY - rect.top - 42}px, 0)`;
      });
      trigger.addEventListener('mouseleave', () => {
        bubble.style.opacity = '0';
      });
    }

    // Fallback: clicking the poster before viewport autoplay starts unmuted immediately
    trigger?.addEventListener('click', () => mountVideo(stage, false));
  });

  if (reduced || !('IntersectionObserver' in window)) return;

  const observeStages = () => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const stage = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            if (stage.dataset.videoMounted !== 'true') {
              mountVideo(stage, true);
            } else {
              stage
                .querySelector('iframe')
                ?.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":[]}', '*');
            }
          } else if (stage.dataset.videoMounted === 'true') {
            stage
              .querySelector('iframe')
              ?.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":[]}', '*');
          }
        });
      },
      { threshold: 0.25 }
    );

    stages.forEach((stage) => io.observe(stage));
  };

  // On the Home page (hero overlay present), defer below-the-fold IO setup until first interaction
  // so content-visibility:auto stays untouched during initial paint; on /video & store pages start immediately.
  const isHomeOverlay = document.getElementById('site-header')?.dataset.heroOverlay === 'true';
  if (!isHomeOverlay) {
    observeStages();
  } else {
    let observed = false;
    const arm = () => {
      if (observed) return;
      observed = true;
      observeStages();
    };
    window.addEventListener('scroll', arm, { once: true, passive: true });
    window.addEventListener('touchstart', arm, { once: true, passive: true });
    window.addEventListener('wheel', arm, { once: true, passive: true });
    window.addEventListener('mousemove', arm, { once: true, passive: true });
    window.addEventListener('pointermove', arm, { once: true, passive: true });
    window.addEventListener('keydown', arm, { once: true, passive: true });
    window.setTimeout(arm, 7200);
  }
}

function initDesktopTilt(gsap: typeof import('gsap').default) {
  document.querySelectorAll<HTMLElement>('[data-tilt-card]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateY: px * 5,
        rotateX: -py * 5,
        transformPerspective: 900,
        duration: 0.45,
        ease: 'power3.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    });
  });
}

function initMagneticButtons(gsap: typeof import('gsap').default) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      gsap.to(btn, {
        x: dx,
        y: dy,
        duration: 0.4,
        ease: 'power3.out',
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    });
  });
}
