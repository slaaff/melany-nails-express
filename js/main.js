/**
 * MELANY R. | DESIGNER DE UNHAS - JAVASCRIPT EXPRESS
 * Funcionalidades: Menu responsivo acessível, Lightbox da galeria,
 * Filtros de portfólio, FAQ Accordion acessível e Scroll Spy.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. CABEÇALHO COM ESTADO DE ROLAGEM
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --------------------------------------------------------------------------
     2. MENU MOBILE RESPONSIVO & ACESSIBILIDADE
     -------------------------------------------------------------------------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    const toggleMenu = (open) => {
      const isExpanded = open !== undefined ? open : menuToggle.getAttribute('aria-expanded') === 'true';
      const newState = !isExpanded;

      menuToggle.setAttribute('aria-expanded', String(newState));
      menuToggle.classList.toggle('is-active', newState);
      navMenu.classList.toggle('is-active', newState);

      if (newState) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };

    menuToggle.addEventListener('click', () => toggleMenu());

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('is-active')) {
          toggleMenu(false);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-active')) {
        toggleMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navMenu.classList.contains('is-active') &&
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        toggleMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992 && navMenu.classList.contains('is-active')) {
        toggleMenu(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. FILTRO DA GALERIA DE TRABALHOS
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.galeria-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter') || 'all';

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category') || '';
          if (filterValue === 'all' || category.includes(filterValue)) {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.35s ease forwards';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. LIGHTBOX MODAL (ACESSIBILIDADE, ZOOM, TECLADO)
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxWhatsappCta = document.getElementById('lightbox-whatsapp-cta');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentGalleryIndex = 0;
  let visibleGalleryItems = [];
  let lastFocusedElement = null;

  const updateVisibleItems = () => {
    visibleGalleryItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  };

  const showLightboxItem = (index) => {
    updateVisibleItems();
    if (visibleGalleryItems.length === 0) return;

    if (index < 0) {
      currentGalleryIndex = visibleGalleryItems.length - 1;
    } else if (index >= visibleGalleryItems.length) {
      currentGalleryIndex = 0;
    } else {
      currentGalleryIndex = index;
    }

    const currentItem = visibleGalleryItems[currentGalleryIndex];
    const imgEl = currentItem.querySelector('img');
    const titleEl = currentItem.querySelector('.galeria-item-title');
    const tagEl = currentItem.querySelector('.galeria-tag');
    const itemTitle = titleEl ? titleEl.textContent.trim() : 'Trabalho Melany Rebeka';

    if (lightboxImg && imgEl) {
      lightboxImg.src = imgEl.src;
      lightboxImg.alt = imgEl.alt || 'Foto do trabalho';
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = itemTitle;
    }
    if (lightboxCategory) {
      lightboxCategory.textContent = tagEl ? tagEl.textContent : 'Design de Unhas';
    }
    if (lightboxWhatsappCta) {
      const msg = `Olá! Gostei do modelo "${itemTitle}" da galeria e gostaria de agendar um horário.`;
      lightboxWhatsappCta.href = `https://wa.me/5583993779382?text=${encodeURIComponent(msg)}`;
    }
  };

  const openLightbox = (item) => {
    updateVisibleItems();
    currentGalleryIndex = visibleGalleryItems.indexOf(item);
    if (currentGalleryIndex === -1) currentGalleryIndex = 0;

    lastFocusedElement = document.activeElement;
    showLightboxItem(currentGalleryIndex);

    if (lightbox) {
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose?.focus();
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }
  };

  galleryItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => showLightboxItem(currentGalleryIndex - 1));
  lightboxNext?.addEventListener('click', () => showLightboxItem(currentGalleryIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  let touchStartX = 0;
  lightbox?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.screenX || 0;
  }, { passive: true });

  lightbox?.addEventListener('touchend', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    const touchEndX = e.changedTouches[0]?.screenX || 0;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) showLightboxItem(currentGalleryIndex + 1);
      else showLightboxItem(currentGalleryIndex - 1);
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      showLightboxItem(currentGalleryIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showLightboxItem(currentGalleryIndex + 1);
    }
  });

  /* --------------------------------------------------------------------------
     5. FAQ ACCORDION (TOTALMENTE ACESSÍVEL ARIA)
     -------------------------------------------------------------------------- */
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(headerBtn => {
    headerBtn.addEventListener('click', () => {
      const isExpanded = headerBtn.getAttribute('aria-expanded') === 'true';
      const parentItem = headerBtn.closest('.accordion-item');
      const body = parentItem?.querySelector('.accordion-body');

      accordionHeaders.forEach(otherHeader => {
        if (otherHeader !== headerBtn) {
          otherHeader.setAttribute('aria-expanded', 'false');
          const otherParent = otherHeader.closest('.accordion-item');
          otherParent?.classList.remove('is-active');
          const otherBody = otherParent?.querySelector('.accordion-body');
          if (otherBody) otherBody.style.maxHeight = null;
        }
      });

      if (!isExpanded) {
        headerBtn.setAttribute('aria-expanded', 'true');
        parentItem?.classList.add('is-active');
        if (body) {
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      } else {
        headerBtn.setAttribute('aria-expanded', 'false');
        parentItem?.classList.remove('is-active');
        if (body) {
          body.style.maxHeight = null;
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. SCROLL SPY / NAVEGAÇÃO ATIVA
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id], footer[id]');

  const setActiveNav = (id) => {
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    if (nearBottom && sections.length > 0) {
      setActiveNav(sections[sections.length - 1].getAttribute('id'));
      return;
    }

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        setActiveNav(id);
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  /* --------------------------------------------------------------------------
     7. VÍDEOS / REELS DO INSTAGRAM SOB DEMANDA (LAZY EMBED)
     -------------------------------------------------------------------------- */
  const reelCovers = document.querySelectorAll('.reel-cover[data-reel-id]');

  reelCovers.forEach(cover => {
    cover.addEventListener('click', () => {
      const reelId = cover.getAttribute('data-reel-id');
      const wrap = cover.closest('.reel-frame-wrap');
      if (!reelId || !wrap) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.instagram.com/reel/${encodeURIComponent(reelId)}/embed/`;
      iframe.title = cover.getAttribute('data-reel-title') || 'Reel Melany Rebeka';
      iframe.setAttribute('allowtransparency', 'true');
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share');
      iframe.loading = 'lazy';

      wrap.innerHTML = '';
      wrap.appendChild(iframe);
    });
  });

  /* --------------------------------------------------------------------------
     8. MONTADOR DE AGENDAMENTO (PRÉ-ORÇAMENTO WHATSAPP)
     -------------------------------------------------------------------------- */
  const serviceSelect = document.getElementById('booking-service');
  const shiftSelect = document.getElementById('booking-shift');
  const extraCheckboxes = document.querySelectorAll('.booking-extra-checkbox');
  const totalDisplay = document.getElementById('booking-total');
  const bookingSendBtn = document.getElementById('booking-send-btn');

  const updateBookingBuilder = () => {
    if (!serviceSelect || !totalDisplay || !bookingSendBtn) return;

    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const basePrice = Number(selectedOption?.getAttribute('data-price') || 0);
    const serviceName = selectedOption?.value || 'Alongamento molde F1';

    let extrasTotal = 0;
    const selectedExtras = [];

    extraCheckboxes.forEach(cb => {
      if (cb.checked) {
        const price = Number(cb.getAttribute('data-price') || 0);
        const label = cb.getAttribute('data-name') || cb.value;
        extrasTotal += price;
        selectedExtras.push(`${label} (R$ ${price})`);
      }
    });

    const total = basePrice + extrasTotal;
    totalDisplay.textContent = `R$ ${total}`;

    const shift = shiftSelect?.value || 'A combinar';
    const extrasText = selectedExtras.length > 0 ? `\nExtras: ${selectedExtras.join(', ')}` : '';
    const message = `Olá, Melany! Gostaria de agendar:\nServiço: ${serviceName} (R$ ${basePrice})${extrasText}\nTurno de preferência: ${shift}\nValor estimado: R$ ${total}`;

    bookingSendBtn.href = `https://wa.me/5583993779382?text=${encodeURIComponent(message)}`;
  };

  if (serviceSelect) {
    serviceSelect.addEventListener('change', updateBookingBuilder);
    shiftSelect?.addEventListener('change', updateBookingBuilder);
    extraCheckboxes.forEach(cb => cb.addEventListener('change', updateBookingBuilder));
    updateBookingBuilder();
  }

  /* --------------------------------------------------------------------------
     9. MAGIC TRAILING CURSOR (DESKTOP)
     -------------------------------------------------------------------------- */
  const cursorInner = document.querySelector('.cursor-inner');
  const cursorOuter = document.querySelector('.cursor-outer');
  const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursorInner && cursorOuter && supportsFinePointer && !prefersReducedMotion && window.innerWidth > 1040) {
    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let cursorVisible = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!cursorVisible) {
        outerX = mouseX;
        outerY = mouseY;
        cursorInner.style.visibility = 'visible';
        cursorOuter.style.visibility = 'visible';
        cursorVisible = true;
      }

      cursorInner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorInner.style.visibility = 'hidden';
      cursorOuter.style.visibility = 'hidden';
      cursorVisible = false;
    });

    const loopOuterCursor = () => {
      outerX += (mouseX - outerX) * 0.15;
      outerY += (mouseY - outerY) * 0.15;
      cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
      requestAnimationFrame(loopOuterCursor);
    };
    requestAnimationFrame(loopOuterCursor);

    const hoverables = document.querySelectorAll('a, button, select, .galeria-item, .accordion-header, .filter-btn, .valor-item-link, .reel-cover, .booking-extra-item');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorInner.classList.add('cursor-hover');
        cursorOuter.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursorInner.classList.remove('cursor-hover');
        cursorOuter.classList.remove('cursor-hover');
      });
    });
  }
});
