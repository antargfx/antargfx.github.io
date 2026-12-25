// ===== Projects Data =====
const projects = [
    {
        title: 'Premium Sneaker Social Media Ad Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/f1e9c0231763265.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/231763265/Premium-Sneaker-Social-Media-Ad-Design',
        category: 'Social Media',
        appreciations: 22,
        views: 30,
    },
    {
        title: 'Headphone Social Media Post Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/a64d22231656785.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/231656785/Headphone-Social-Media-Post-Design',
        category: 'Social Media',
        appreciations: 5,
        views: 69,
    },
    {
        title: 'Natural Skincare Serum Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/cf7813231433745.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/231433745/Natural-Skincare-Serum-Social-Media-Post-Design',
        category: 'Product Design',
        appreciations: 1,
        views: 13,
    },
    {
        title: 'Luxury Watch Social Media Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/92aedd231226917.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/231226917/Luxury-Watch-Social-Media-Post-Design',
        category: 'Social Media',
        appreciations: 2,
        views: 25,
    },
    {
        title: 'Wireless Headphone Ad Banner',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/1dd41d229439645.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/229439645/Wireless-Headphone-Ad-Banner-Social-Media-Design',
        category: 'Ad Banner',
        appreciations: 5,
        views: 64,
    },
    {
        title: 'Burger Ad Design Social Media',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/3e0aca228978301.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/228978301/Burger-Ad-Design-Social-Media-Post-Promotion',
        category: 'Food Design',
        appreciations: 2,
        views: 22,
    },
    {
        title: 'Luxury Green Perfume Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/0d8d4f231163239.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/231163239/Luxury-Green-Perfume-Social-Media-Post-Design',
        category: 'Product Design',
        appreciations: 6,
        views: 116,
    },
    {
        title: 'Hot & Spicy Burger Ad Design',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/607e4a229430837.Y3JvcCw0MjYxLDMzMzMsMzY5LDA.jpg',
        link: 'https://www.behance.net/gallery/229430837/Hot-Spicy-Burger-Social-Media-Ad-Design',
        category: 'Food Design',
        appreciations: 4,
        views: 23,
    },
    {
        title: 'ESCAPE - Sportswear Brand Identity',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/c2ccbf228334107.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
        link: 'https://www.behance.net/gallery/228334107/ESCAPE-Sportswear-Brand-Identity',
        category: 'Branding',
        appreciations: 2,
        views: 17,
    },
    {
        title: 'ESCAPE – Futuristic Sportswear Branding',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/1593a5227978245.Y3JvcCwzMzY3LDI2MzMsMCww.jpg',
        link: 'https://www.behance.net/gallery/227978245/ESCAPE-Futuristic-Sportswear-Branding',
        category: 'Branding',
        appreciations: 5,
        views: 15,
    },
];

// ===== DOM Elements =====
const slideshowTrack = document.getElementById('slideshowTrack');
const slideshowIndicators = document.getElementById('slideshowIndicators');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

// ===== State =====
let currentSlide = 0;
let itemsPerSlide = 3;
let isAnimating = false;
let autoSlideInterval;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    initSlideshow();
    initContactForm();
    setCurrentYear();
});

// ===== Slideshow =====
function initSlideshow() {
    updateItemsPerSlide();
    renderProjects();
    renderIndicators();
    startAutoSlide();
    initTouchSwipe();

    prevBtn.addEventListener('click', () => {
        if (!isAnimating) prevSlide();
    });

    nextBtn.addEventListener('click', () => {
        if (!isAnimating) nextSlide();
    });

    window.addEventListener('resize', () => {
        const newItemsPerSlide = getItemsPerSlide();
        if (newItemsPerSlide !== itemsPerSlide) {
            itemsPerSlide = newItemsPerSlide;
            currentSlide = 0;
            renderProjects();
            renderIndicators();
            updateSlidePosition();
        }
    });
}

// ===== Touch Swipe Support =====
let touchStartX = 0;
let touchEndX = 0;
const slideshowContainer = document.getElementById('slideshowContainer');

function initTouchSwipe() {
    slideshowContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(autoSlideInterval);
    }, { passive: true });

    slideshowContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoSlide();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && !isAnimating) {
            // Swipe left - next slide
            nextSlide();
        } else if (diff < 0 && !isAnimating) {
            // Swipe right - previous slide
            prevSlide();
        }
    }
}

function getItemsPerSlide() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
}

function updateItemsPerSlide() {
    itemsPerSlide = getItemsPerSlide();
}

function getTotalSlides() {
    return Math.ceil(projects.length / itemsPerSlide);
}

function renderProjects() {
    slideshowTrack.innerHTML = projects.map((project, index) => `
        <div class="project-slide">
            <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-card">
                <div class="project-image-wrapper">
                    <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
                    <div class="project-overlay">
                        <span>
                            View Project 
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                <polyline points="15 3 21 3 21 9"/>
                                <line x1="10" y1="14" x2="21" y2="3"/>
                            </svg>
                        </span>
                    </div>
                    <span class="project-category">${project.category}</span>
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                </div>
            </a>
        </div>
    `).join('');
}

function renderIndicators() {
    const totalSlides = getTotalSlides();
    slideshowIndicators.innerHTML = Array.from({ length: totalSlides }, (_, i) => `
        <button class="indicator ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>
    `).join('');

    slideshowIndicators.querySelectorAll('.indicator').forEach(indicator => {
        indicator.addEventListener('click', () => {
            if (!isAnimating) {
                goToSlide(parseInt(indicator.dataset.slide));
            }
        });
    });
}

function updateSlidePosition() {
    const slideWidth = 100 / itemsPerSlide;
    const offset = currentSlide * itemsPerSlide * slideWidth;
    slideshowTrack.style.transform = `translateX(-${offset}%)`;

    // Update indicators
    slideshowIndicators.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    isAnimating = true;
    currentSlide = (currentSlide + 1) % getTotalSlides();
    updateSlidePosition();
    setTimeout(() => isAnimating = false, 500);
}

function prevSlide() {
    isAnimating = true;
    currentSlide = (currentSlide - 1 + getTotalSlides()) % getTotalSlides();
    updateSlidePosition();
    setTimeout(() => isAnimating = false, 500);
}

function goToSlide(index) {
    isAnimating = true;
    currentSlide = index;
    updateSlidePosition();
    setTimeout(() => isAnimating = false, 500);
    resetAutoSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        if (!isAnimating) nextSlide();
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// ===== Contact Form =====
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        const recipientEmail = 'antar.gfx@gmail.com';
        const emailSubject = encodeURIComponent(subject);
        const emailBody = encodeURIComponent(
            `Hi Antar,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
        );
        
        // Check if mobile device (Android/iOS)
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isMobile) {
            // Open default mail app (Gmail app on Android)
            window.location.href = `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;
        } else {
            // Open Gmail in browser for desktop
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${emailSubject}&body=${emailBody}`;
            window.open(gmailUrl, '_blank');
        }
        
        // Reset form after short delay
        setTimeout(() => {
            contactForm.reset();
        }, 500);
    });
}

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ===== Current Year =====
function setCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// ===== Bidirectional Scroll Animations (Forward & Reverse Scroll) =====
function initReplayableScrollAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. General section & card reveal animations (.animate-fadeInUp, .animate-slideInLeft, .animate-slideInRight, .animate-scaleIn)
    const animatedEls = document.querySelectorAll(
        '.animate-fadeInUp, .animate-slideInLeft, .animate-slideInRight, .animate-scaleIn'
    );

    if (!prefersReducedMotion && animatedEls.length > 0) {
        animatedEls.forEach((el) => {
            el.classList.add('scroll-anim-hidden');
        });

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const el = entry.target;
                    if (entry.isIntersecting) {
                        el.classList.remove('scroll-anim-hidden');
                        el.style.animation = 'none';
                        void el.offsetWidth;
                        el.style.animation = '';
                    } else {
                        el.classList.add('scroll-anim-hidden');
                    }
                });
            },
            { threshold: 0.06, rootMargin: '0px 0px -15px 0px' }
        );

        animatedEls.forEach((el) => revealObserver.observe(el));
    }

    // 2. Skill Progress Bars (replay on every scroll in & out)
    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length > 0) {
        skillBars.forEach((bar) => {
            bar.style.width = '0%';
        });

        const skillObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const bar = entry.target;
                    const percent = bar.getAttribute('data-percent') || '0';
                    if (entry.isIntersecting) {
                        bar.style.transition = 'none';
                        bar.style.width = '0%';
                        void bar.offsetWidth;
                        bar.style.transition = 'width 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
                        requestAnimationFrame(() => {
                            bar.style.width = percent + '%';
                        });
                    } else {
                        bar.style.transition = 'none';
                        bar.style.width = '0%';
                    }
                });
            },
            { threshold: 0.25 }
        );

        skillBars.forEach((bar) => skillObserver.observe(bar));
    }

    // 3. Hero Top Texts Motion Wave (replay on initial view and every reverse scroll back to top)
    const heroText = document.querySelector('.hero-text');
    if (heroText && !prefersReducedMotion) {
        let heroTextActive = false;

        const replayHeroWave = () => {
            heroText.classList.add('wave-reset');
            void heroText.offsetWidth;
            heroText.classList.remove('wave-reset');
            heroTextActive = true;
        };

        const heroTextObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (!heroTextActive) {
                            replayHeroWave();
                        }
                    } else {
                        heroText.classList.add('wave-reset');
                        heroTextActive = false;
                    }
                });
            },
            { threshold: 0.15 }
        );

        heroTextObserver.observe(heroText);
    }

    // 4. Hero Motion SVG: Sky Drop + Impact Shake on every scroll (forward & reverse)
    const heroSvg = document.getElementById('heroDeskSvg');
    if (heroSvg && !prefersReducedMotion) {
        let hasDropped = false;

        const triggerDrop = () => {
            heroSvg.classList.remove('is-dropping');
            void heroSvg.getBoundingClientRect();
            heroSvg.classList.add('is-dropping');
            hasDropped = true;
        };

        const heroVisual = heroSvg.closest('.hero-visual') || heroSvg;
        const svgObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (!hasDropped) {
                            triggerDrop();
                        }
                    } else {
                        heroSvg.classList.remove('is-dropping');
                        hasDropped = false;
                    }
                });
            },
            { threshold: 0.12 }
        );

        svgObserver.observe(heroVisual);
    }

    // 5. Interactive Glass Spotlight for Follow Buttons (Behance, Facebook, Whatsapp)
    document.querySelectorAll('.follow-btn').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            btn.style.setProperty('--mx', x.toFixed(1) + '%');
            btn.style.setProperty('--my', y.toFixed(1) + '%');
        });
        btn.addEventListener('pointerleave', () => {
            btn.style.removeProperty('--mx');
            btn.style.removeProperty('--my');
        });
    });
}

document.addEventListener('DOMContentLoaded', initReplayableScrollAnimations);
