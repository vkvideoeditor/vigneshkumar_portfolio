/**
 * Vignesh Kumar — Video Editor Portfolio
 * Main Application Script (Vanilla ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const config = window.PORTFOLIO_CONFIG || {
    featuredShowreel: null,
    projects: [],
    testimonials: []
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* --------------------------------------------------------------------------
     1. Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     2. Image Fallbacks (Profile & Hero)
     -------------------------------------------------------------------------- */
  const profilePhoto = document.getElementById('profilePhoto');
  const profileFallback = document.getElementById('profileFallback');
  if (profilePhoto && profileFallback) {
    profilePhoto.addEventListener('error', () => {
      profilePhoto.hidden = true;
      profileFallback.hidden = false;
    });
  }

  /* --------------------------------------------------------------------------
     3. Navigation Scroll State, Active Section & Mobile Drawer
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const mobileCta = document.querySelector('.mobile-cta');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const footerBackToTop = document.getElementById('footerBackToTop');

  function setDrawerOpen(open) {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.classList.toggle('is-active', open);
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const nextState = !mobileDrawer.classList.contains('is-open');
      setDrawerOpen(nextState);
    });

    [...mobileNavLinks, mobileCta].forEach((link) => {
      if (!link) return;
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 480;
    }
  }

  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', scrollToTop);
  }
  if (footerBackToTop) {
    footerBackToTop.addEventListener('click', scrollToTop);
  }

  // Smooth scrolling for in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const navOffset = siteHeader ? siteHeader.offsetHeight : 0;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navOffset + 1;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  // Active section highlight
  const observedSections = ['home', 'about', 'showreel', 'portfolio', 'services', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
    mobileNavLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -50% 0px',
        threshold: 0.01
      }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* --------------------------------------------------------------------------
     4. Subtle Hero Parallax (Desktop & Reduced Motion Safe)
     -------------------------------------------------------------------------- */
  const heroParallaxImage = document.getElementById('heroParallaxImage');
  if (heroParallaxImage && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y <= window.innerHeight * 1.2) {
            const offset = Math.min(y * 0.14, 90);
            heroParallaxImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.03)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     5. Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     6. Showreel Quick Strip & Portfolio Rendering + Filtering
     -------------------------------------------------------------------------- */
  const showreelStrip = document.getElementById('showreelStrip');
  const portfolioGrid = document.getElementById('portfolioGrid');
  const portfolioCount = document.getElementById('portfolioCount');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projects = Array.isArray(config.projects) ? config.projects : [];

  function createArrowIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>`;
  }

  function createPlayIcon() {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,5 19,12 7,19"/></svg>`;
  }

  // Render 4 featured Reels in the Showreel Strip
  if (showreelStrip && projects.length > 0) {
    const featuredReels = projects.filter((p) => p.platform === 'instagram').slice(0, 4);
    const fragment = document.createDocumentFragment();

    featuredReels.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'strip-item';
      btn.setAttribute('aria-label', `Play ${item.title} (${item.platformLabel})`);
      btn.innerHTML = `
        <img src="${item.thumbnail}" alt="${item.title} thumbnail" class="strip-thumb" loading="lazy">
        <span class="strip-meta">
          <span class="strip-num">${item.number} // REEL</span>
          <span class="strip-title">${item.title}</span>
          <span class="strip-sub">${item.aspect} Vertical</span>
        </span>
      `;
      btn.addEventListener('click', () => openVideoModal(item, btn));
      fragment.appendChild(btn);
    });

    showreelStrip.appendChild(fragment);
  }

  // Render all 9 Portfolio Cards
  function renderPortfolioCards() {
    if (!portfolioGrid) return;
    portfolioGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    projects.forEach((project) => {
      const card = document.createElement('article');
      const isWide = project.aspect === '16:9';
      card.className = `project-card ${isWide ? 'is-wide' : 'is-vertical'}`;
      card.dataset.categories = project.categories.join(',');
      card.dataset.projectId = project.id;

      const styleLabel = project.categories.includes('promotional') ? 'Promotional' : 'Cinematic';

      card.innerHTML = `
        <div class="project-media-wrap">
          <img
            src="${project.thumbnail}"
            alt="${project.title} — ${project.platformLabel} (${project.aspect})"
            class="project-thumb"
            loading="lazy"
          >
          <div class="project-hover-scrim"></div>
          <div class="project-top-tags">
            <span class="project-tag">${project.platformLabel}</span>
            <span class="project-ratio">${project.aspect}</span>
          </div>
          <button
            type="button"
            class="project-play-trigger"
            aria-label="Preview ${project.title} in video modal"
          >
            <span class="project-play-circle">${createPlayIcon()}</span>
          </button>
        </div>
        <div class="project-body">
          <div class="project-info">
            <h3 class="project-title">${project.title}</h3>
            <span class="project-category">${project.platformLabel} · ${styleLabel}</span>
          </div>
          <a
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="watch-project-link"
            aria-label="Watch ${project.title} on ${project.platform === 'youtube' ? 'YouTube' : 'Instagram'}"
          >
            Watch Project
            ${createArrowIcon()}
          </a>
        </div>
      `;

      const playBtn = card.querySelector('.project-play-trigger');
      if (playBtn) {
        playBtn.addEventListener('click', () => openVideoModal(project, playBtn));
      }

      // Hover video preview ONLY if a genuine local video file is configured
      if (project.localPreviewVideo) {
        const mediaWrap = card.querySelector('.project-media-wrap');
        if (mediaWrap) {
          const hoverVideo = document.createElement('video');
          hoverVideo.src = project.localPreviewVideo;
          hoverVideo.muted = true;
          hoverVideo.loop = true;
          hoverVideo.playsInline = true;
          hoverVideo.preload = 'none';
          hoverVideo.className = 'project-thumb';
          hoverVideo.style.position = 'absolute';
          hoverVideo.style.inset = '0';
          hoverVideo.style.opacity = '0';
          hoverVideo.style.transition = 'opacity 0.3s ease';
          mediaWrap.insertBefore(hoverVideo, mediaWrap.querySelector('.project-hover-scrim'));

          card.addEventListener('mouseenter', () => {
            hoverVideo.style.opacity = '1';
            hoverVideo.play().catch(() => {});
          });
          card.addEventListener('mouseleave', () => {
            hoverVideo.pause();
            hoverVideo.style.opacity = '0';
          });
        }
      }

      fragment.appendChild(card);
    });

    portfolioGrid.appendChild(fragment);
  }

  function applyPortfolioFilter(filterValue) {
    const cards = Array.from(document.querySelectorAll('.project-card'));
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(',');
      const matches = filterValue === 'all' || categories.includes(filterValue);
      card.classList.toggle('is-hidden', !matches);
      if (matches) visibleCount += 1;
    });

    if (portfolioCount) {
      portfolioCount.textContent = `Showing ${visibleCount} of ${cards.length} samples`;
    }
  }

  renderPortfolioCards();

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      applyPortfolioFilter(filter);
    });
  });

  /* --------------------------------------------------------------------------
     7. Video Modal & Player Controls
     -------------------------------------------------------------------------- */
  const videoModal = document.getElementById('videoModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');
  const modalPlatformLabel = document.getElementById('modalPlatformLabel');
  const modalTitle = document.getElementById('modalTitle');
  const modalPlayerWrap = document.getElementById('modalPlayerWrap');
  const modalLoading = document.getElementById('modalLoading');
  const modalError = document.getElementById('modalError');
  const modalErrorDesc = document.getElementById('modalErrorDesc');
  const modalExternalLink = document.getElementById('modalExternalLink');
  const localPlayerControls = document.getElementById('localPlayerControls');
  const localPlayPauseBtn = document.getElementById('localPlayPauseBtn');
  const localMuteBtn = document.getElementById('localMuteBtn');
  const localSeekBar = document.getElementById('localSeekBar');
  const localTimeDisplay = document.getElementById('localTimeDisplay');

  const heroWatchShowreelBtn = document.getElementById('heroWatchShowreelBtn');
  const mainShowreelTrigger = document.getElementById('mainShowreelTrigger');

  let activeModalIndex = -1;
  let lastFocusedTrigger = null;
  let embedTimeoutId = null;

  function formatSeconds(sec) {
    if (!Number.isFinite(sec)) return '00:00';
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function clearModalMedia() {
    if (embedTimeoutId) {
      window.clearTimeout(embedTimeoutId);
      embedTimeoutId = null;
    }
    if (modalPlayerWrap) {
      modalPlayerWrap.innerHTML = '';
      modalPlayerWrap.className = 'modal-player-wrap';
    }
    if (localPlayerControls) {
      localPlayerControls.hidden = true;
    }
    if (modalLoading) modalLoading.hidden = true;
    if (modalError) modalError.hidden = true;
  }

  function showModalError(message) {
    if (modalLoading) modalLoading.hidden = true;
    if (modalErrorDesc && message) {
      modalErrorDesc.textContent = message;
    }
    if (modalError) modalError.hidden = false;
  }

  function renderModalItem(item) {
    if (!item || !modalPlayerWrap) return;
    clearModalMedia();

    const idx = projects.findIndex((p) => p.id === item.id);
    activeModalIndex = idx;

    const showPrevNext = projects.length > 1;
    if (modalPrevBtn) modalPrevBtn.hidden = !showPrevNext;
    if (modalNextBtn) modalNextBtn.hidden = !showPrevNext;

    if (modalPlatformLabel) {
      modalPlatformLabel.textContent = `${item.platformLabel || item.subtitle || 'VIDEO'} // ${item.aspect || '16:9'}`;
    }
    if (modalTitle) {
      modalTitle.textContent = item.title || 'Featured Video';
    }
    if (modalExternalLink) {
      modalExternalLink.href = item.url;
      const destLabel = item.platform === 'youtube' ? 'Watch on YouTube' : 'Watch on Instagram';
      modalExternalLink.innerHTML = `${destLabel} ${createArrowIcon()}`;
    }

    // Optional genuine local MP4 showreel support
    if (item.localVideo) {
      modalPlayerWrap.classList.add('is-youtube');
      const videoEl = document.createElement('video');
      videoEl.src = item.localVideo;
      videoEl.poster = item.thumbnail || '';
      videoEl.playsInline = true;
      videoEl.muted = true; // Never autoplay with sound
      videoEl.preload = 'metadata';

      modalPlayerWrap.appendChild(videoEl);
      if (localPlayerControls) localPlayerControls.hidden = false;

      if (localPlayPauseBtn) {
        localPlayPauseBtn.textContent = 'Play';
        localPlayPauseBtn.onclick = () => {
          if (videoEl.paused) {
            videoEl.play().catch(() => {});
            localPlayPauseBtn.textContent = 'Pause';
          } else {
            videoEl.pause();
            localPlayPauseBtn.textContent = 'Play';
          }
        };
      }

      if (localMuteBtn) {
        localMuteBtn.textContent = 'Unmute';
        localMuteBtn.onclick = () => {
          videoEl.muted = !videoEl.muted;
          localMuteBtn.textContent = videoEl.muted ? 'Unmute' : 'Mute';
        };
      }

      videoEl.addEventListener('timeupdate', () => {
        if (localSeekBar && videoEl.duration) {
          localSeekBar.value = String((videoEl.currentTime / videoEl.duration) * 100);
        }
        if (localTimeDisplay) {
          localTimeDisplay.textContent = `${formatSeconds(videoEl.currentTime)} / ${formatSeconds(videoEl.duration)}`;
        }
      });

      if (localSeekBar) {
        localSeekBar.oninput = () => {
          if (videoEl.duration) {
            videoEl.currentTime = (Number(localSeekBar.value) / 100) * videoEl.duration;
          }
        };
      }

      videoEl.addEventListener('error', () => {
        showModalError('Local video file could not be loaded. Use the external link below.');
      });
      return;
    }

    // Embedded YouTube or Official Instagram Reel Iframe (no sound autoplay)
    if (modalLoading) modalLoading.hidden = false;

    const iframe = document.createElement('iframe');
    iframe.loading = 'eager';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';

    if (item.platform === 'youtube') {
      modalPlayerWrap.classList.add('is-youtube');
      iframe.title = `${item.title} — YouTube Video Player`;
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.embedId)}?autoplay=0&rel=0&modestbranding=1`;
      iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    } else {
      modalPlayerWrap.classList.add('is-instagram');
      iframe.title = `${item.title} — Instagram Reel Embed`;
      iframe.src = `https://www.instagram.com/reel/${encodeURIComponent(item.embedId)}/embed/`;
      iframe.allow = 'encrypted-media';
    }

    let loaded = false;
    iframe.addEventListener('load', () => {
      loaded = true;
      if (embedTimeoutId) {
        window.clearTimeout(embedTimeoutId);
        embedTimeoutId = null;
      }
      if (modalLoading) modalLoading.hidden = true;
    });

    iframe.addEventListener('error', () => {
      showModalError('Unable to load the embedded player. Open the original video directly using the button below.');
    });

    embedTimeoutId = window.setTimeout(() => {
      if (!loaded) {
        showModalError(
          item.platform === 'instagram'
            ? 'Instagram embeds may be blocked by privacy settings or network restrictions. Click "Watch on Instagram" below to view the Reel directly.'
            : 'The embedded player took too long to respond. Click "Watch on YouTube" below to open the video directly.'
        );
      }
    }, 6500);

    modalPlayerWrap.appendChild(iframe);
  }

  function openVideoModal(item, triggerEl) {
    if (!videoModal || !item) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    videoModal.hidden = false;
    document.body.classList.add('modal-open');
    renderModalItem(item);
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    document.body.classList.remove('modal-open');
    clearModalMedia();
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function stepModal(delta) {
    if (!projects.length) return;
    const baseIndex = activeModalIndex >= 0 ? activeModalIndex : projects.length - 1;
    const nextIndex = (baseIndex + delta + projects.length) % projects.length;
    renderModalItem(projects[nextIndex]);
  }

  if (heroWatchShowreelBtn && config.featuredShowreel) {
    heroWatchShowreelBtn.addEventListener('click', () => {
      const target = projects.find((p) => p.platform === 'youtube') || config.featuredShowreel;
      openVideoModal(target, heroWatchShowreelBtn);
    });
  }

  if (mainShowreelTrigger && config.featuredShowreel) {
    const openMainShowreel = (event) => {
      if (event.target.closest('.showreel-external-link')) return;
      const target = projects.find((p) => p.platform === 'youtube') || config.featuredShowreel;
      openVideoModal(target, mainShowreelTrigger);
    };

    mainShowreelTrigger.addEventListener('click', openMainShowreel);
    mainShowreelTrigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMainShowreel(event);
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideoModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => stepModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (videoModal && !videoModal.hidden) {
        closeVideoModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        if (hamburgerBtn) hamburgerBtn.focus();
      }
    } else if (videoModal && !videoModal.hidden) {
      if (event.key === 'ArrowLeft') stepModal(-1);
      if (event.key === 'ArrowRight') stepModal(1);
    }
  });

  /* --------------------------------------------------------------------------
     8. Testimonials Editable Slider
     -------------------------------------------------------------------------- */
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialDots = document.getElementById('testimonialDots');
  const prevTestimonialBtn = document.getElementById('prevTestimonialBtn');
  const nextTestimonialBtn = document.getElementById('nextTestimonialBtn');
  const testimonials = Array.isArray(config.testimonials) ? config.testimonials : [];
  let currentSlide = 0;

  function updateSlider(index) {
    if (!testimonialTrack || testimonials.length === 0) return;
    currentSlide = (index + testimonials.length) % testimonials.length;
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    if (testimonialDots) {
      Array.from(testimonialDots.children).forEach((dot, idx) => {
        const active = idx === currentSlide;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    }
  }

  if (testimonialTrack && testimonials.length > 0) {
    testimonials.forEach((item, idx) => {
      const slide = document.createElement('article');
      slide.className = 'testimonial-slide';
      slide.innerHTML = `
        <span class="testimonial-slot-tag">${item.slot}</span>
        <blockquote class="testimonial-quote">&ldquo;${item.quote}&rdquo;</blockquote>
        <div class="testimonial-author">
          <span class="author-name">${item.author}</span>
          <span class="author-role">${item.role}</span>
        </div>
      `;
      testimonialTrack.appendChild(slide);

      if (testimonialDots) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `slider-dot${idx === 0 ? ' active' : ''}`;
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        dot.setAttribute('aria-label', `Show testimonial slot ${idx + 1}`);
        dot.addEventListener('click', () => updateSlider(idx));
        testimonialDots.appendChild(dot);
      }
    });

    if (prevTestimonialBtn) {
      prevTestimonialBtn.addEventListener('click', () => updateSlider(currentSlide - 1));
    }
    if (nextTestimonialBtn) {
      nextTestimonialBtn.addEventListener('click', () => updateSlider(currentSlide + 1));
    }
  }

  /* --------------------------------------------------------------------------
     9. Contact Form Validation, Mailto & WhatsApp Handoff
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const fullNameInput = document.getElementById('fullName');
  const emailAddressInput = document.getElementById('emailAddress');
  const projectTypeInput = document.getElementById('projectType');
  const budgetInput = document.getElementById('budget');
  const projectDetailsInput = document.getElementById('projectDetails');
  const submitWhatsappBtn = document.getElementById('submitWhatsappBtn');
  const formFeedback = document.getElementById('formFeedback');

  const OWNER_EMAIL = 'vigneshkumar5582@gmail.com';
  const OWNER_WHATSAPP_NUMBER = '918807051164';

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  function validateContactForm() {
    let valid = true;

    const fullName = fullNameInput ? fullNameInput.value.trim() : '';
    const email = emailAddressInput ? emailAddressInput.value.trim() : '';
    const projectType = projectTypeInput ? projectTypeInput.value.trim() : '';
    const details = projectDetailsInput ? projectDetailsInput.value.trim() : '';

    if (fullName.length < 2) {
      setFieldError(fullNameInput, 'fullNameError', 'Please enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError(fullNameInput, 'fullNameError', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setFieldError(emailAddressInput, 'emailAddressError', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailAddressInput, 'emailAddressError', '');
    }

    if (!projectType) {
      setFieldError(projectTypeInput, 'projectTypeError', 'Please select a project type.');
      valid = false;
    } else {
      setFieldError(projectTypeInput, 'projectTypeError', '');
    }

    if (details.length < 10) {
      setFieldError(projectDetailsInput, 'projectDetailsError', 'Please provide at least 10 characters describing your project.');
      valid = false;
    } else {
      setFieldError(projectDetailsInput, 'projectDetailsError', '');
    }

    return {
      valid,
      data: {
        fullName,
        email,
        projectType,
        budget: budgetInput ? budgetInput.value.trim() : '',
        details
      }
    };
  }

  function buildMessageBody(data) {
    const lines = [
      `Hello Vignesh,`,
      ``,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Project Type: ${data.projectType}`
    ];
    if (data.budget) {
      lines.push(`Budget: ${data.budget}`);
    }
    lines.push('', 'Project Details:', data.details);
    return lines.join('\n');
  }

  function showFormFeedback(channelLabel, hrefUrl) {
    if (!formFeedback) return;
    formFeedback.hidden = false;
    formFeedback.innerHTML = `
      <strong>${channelLabel} ready:</strong> Your project inquiry has been prepared. If your app did not open automatically,
      <a href="${hrefUrl}" ${channelLabel.includes('WhatsApp') ? 'target="_blank" rel="noopener noreferrer"' : ''}>click here to open ${channelLabel}</a>.
    `;
  }

  if (contactForm) {
    [fullNameInput, emailAddressInput, projectTypeInput, projectDetailsInput].forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateContactForm();
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validateContactForm();
      if (!result.valid) {
        if (formFeedback) formFeedback.hidden = true;
        return;
      }

      const subject = encodeURIComponent(`Video Editing Inquiry — ${result.data.projectType} (${result.data.fullName})`);
      const body = encodeURIComponent(buildMessageBody(result.data));
      const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;

      showFormFeedback('Email client', mailtoUrl);
      window.location.href = mailtoUrl;
    });
  }

  if (submitWhatsappBtn) {
    submitWhatsappBtn.addEventListener('click', () => {
      const result = validateContactForm();
      if (!result.valid) {
        if (formFeedback) formFeedback.hidden = true;
        return;
      }

      const text = encodeURIComponent(buildMessageBody(result.data));
      const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`;

      showFormFeedback('WhatsApp', whatsappUrl);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* --------------------------------------------------------------------------
     10. Custom Cursor (Desktop Fine Pointer + Not Reduced Motion)
     -------------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafActive = false;

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
        window.requestAnimationFrame(animateCursor);
      } else {
        rafActive = false;
      }
    }

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      document.body.classList.add('cursor-visible');
      if (!rafActive) {
        rafActive = true;
        window.requestAnimationFrame(animateCursor);
      }
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-visible');
    });

    const interactiveSelector = 'a, button, [role="button"], input, select, textarea';
    document.addEventListener('mouseover', (event) => {
      if (event.target.closest(interactiveSelector)) {
        document.body.classList.add('cursor-active');
      }
    });
    document.addEventListener('mouseout', (event) => {
      if (event.target.closest(interactiveSelector)) {
        document.body.classList.remove('cursor-active');
      }
    });
  }
});
