/* ============================================
   BK CRANE SERVICE - JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ============================================
    // MOBILE HAMBURGER MENU
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // SMOOTH SCROLLING
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollPos = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink, { passive: true });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const revealElements = document.querySelectorAll(
        '.service-card, .why-card, .gallery-item, .fleet-list li, .stat-item, .contact-item'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on index
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(el);
    });

    // ============================================
    // GALLERY FILTER
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // PREMIUM LIGHTBOX GALLERY
    // ============================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxThumbs = document.getElementById('lightboxThumbs');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    let currentImageIndex = 0;
    let visibleItems = [];

    function getVisibleItems() {
        return Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    }

    function buildThumbnails() {
        lightboxThumbs.innerHTML = '';
        visibleItems = getVisibleItems();

        visibleItems.forEach((item, idx) => {
            const thumb = document.createElement('div');
            thumb.className = 'lightbox-thumb' + (idx === currentImageIndex ? ' active' : '');
            thumb.innerHTML = `<img src="${item.querySelector('img').src}" alt="">`;
            thumb.addEventListener('click', () => {
                currentImageIndex = idx;
                updateLightboxImage();
            });
            lightboxThumbs.appendChild(thumb);
        });
    }

    function updateLightboxImage() {
        visibleItems = getVisibleItems();
        if (visibleItems.length === 0) return;

        const item = visibleItems[currentImageIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.textContent || '';
        const desc = item.querySelector('p')?.textContent || '';

        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.95)';

        setTimeout(() => {
            lightboxImg.src = img.src;
            lightboxCaption.innerHTML = title ? `<strong style="color:#FFB800">${title}</strong>${desc ? ' — ' + desc : ''}` : '';
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        }, 200);

        // Update thumbnails
        document.querySelectorAll('.lightbox-thumb').forEach((t, i) => {
            t.classList.toggle('active', i === currentImageIndex);
        });
    }

    function openLightbox(index) {
        visibleItems = getVisibleItems();
        currentImageIndex = index;
        buildThumbnails();
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevImage() {
        visibleItems = getVisibleItems();
        currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightboxImage();
    }

    function showNextImage() {
        visibleItems = getVisibleItems();
        currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
        updateLightboxImage();
    }

    // Open lightbox on gallery item click
    galleryItems.forEach((item) => {
        item.addEventListener('click', function() {
            visibleItems = getVisibleItems();
            const index = visibleItems.indexOf(this);
            if (index !== -1) openLightbox(index);
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);

    // Navigation
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        showPrevImage();
    });

    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        showNextImage();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });

    // Touch/swipe support for lightbox
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showNextImage();
            } else {
                showPrevImage();
            }
        }
    }

    // ============================================
    // PARALLAX EFFECT FOR HERO
    // ============================================
    const heroBg = document.querySelector('.hero-bg img');

    if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.4;
            heroBg.style.transform = `translateY(${rate}px) scale(1.1)`;
        }, { passive: true });
    }

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;

                // Simple animation for text-based stats
                target.style.opacity = '0';
                target.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    target.style.transition = 'all 0.6s ease-out';
                    target.style.opacity = '1';
                    target.style.transform = 'translateY(0)';
                }, 200);

                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => counterObserver.observe(stat));

    // ============================================
    // FLOATING BUTTONS VISIBILITY
    // ============================================
    const floatingButtons = document.querySelector('.floating-buttons');

    function toggleFloatingButtons() {
        if (window.pageYOffset > 300) {
            floatingButtons.style.opacity = '1';
            floatingButtons.style.visibility = 'visible';
        } else {
            floatingButtons.style.opacity = '0';
            floatingButtons.style.visibility = 'hidden';
        }
    }

    floatingButtons.style.transition = 'all 0.4s ease';
    window.addEventListener('scroll', toggleFloatingButtons, { passive: true });
    toggleFloatingButtons(); // Initial check

    // ============================================
    // NAVBAR HIDE/SHOW ON SCROLL (optional enhancement)
    // ============================================
    let scrollTimeout;

    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);

        scrollTimeout = setTimeout(() => {
            // Optional: Add any scroll-end logic here
        }, 150);
    }, { passive: true });

    // ============================================
    // FORM VALIDATION (if forms are added later)
    // ============================================
    // Placeholder for future form functionality

    // ============================================
    // PERFORMANCE: Lazy load images that are below fold
    // ============================================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // TRUST BAR ANIMATION
    // ============================================
    const trustItems = document.querySelectorAll('.trust-item');

    const trustObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                trustObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    trustItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';
        trustObserver.observe(item);
    });

    // ============================================
    // SECTION HEADER ANIMATIONS
    // ============================================
    const sectionHeaders = document.querySelectorAll('.section-header');

    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                headerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    sectionHeaders.forEach(header => {
        header.style.opacity = '0';
        header.style.transform = 'translateY(30px)';
        header.style.transition = 'all 0.8s ease-out';
        headerObserver.observe(header);
    });

    // ============================================
    // EMERGENCY CTA ANIMATION
    // ============================================
    const emergencyContent = document.querySelector('.emergency-content');

    if (emergencyContent) {
        const emergencyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    emergencyObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        emergencyContent.style.opacity = '0';
        emergencyContent.style.transform = 'translateY(40px) scale(0.95)';
        emergencyContent.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        emergencyObserver.observe(emergencyContent);
    }

    // ============================================
    // ABOUT IMAGE REVEAL
    // ============================================
    const aboutImage = document.querySelector('.about-image');

    if (aboutImage) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        aboutImage.style.opacity = '0';
        aboutImage.style.transform = 'translateX(40px)';
        aboutImage.style.transition = 'all 0.8s ease-out';
        aboutObserver.observe(aboutImage);
    }

    // ============================================
    // FLEET IMAGE REVEAL
    // ============================================
    const fleetImage = document.querySelector('.fleet-image');

    if (fleetImage) {
        const fleetObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    fleetObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        fleetImage.style.opacity = '0';
        fleetImage.style.transform = 'translateX(-40px)';
        fleetImage.style.transition = 'all 0.8s ease-out';
        fleetObserver.observe(fleetImage);
    }

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframes dynamically
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    console.log('BK Crane Service website initialized successfully!');
});