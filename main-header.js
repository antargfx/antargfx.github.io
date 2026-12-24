document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("main-header-styles")) {
    const style = document.createElement("style");
    style.id = "main-header-styles";
    style.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');

:root {
  --background: hsl(0, 0%, 98%);
  --foreground: hsl(0, 0%, 12%);
  --card: hsl(0, 0%, 100%);
  --card-foreground: hsl(0, 0%, 12%);
  --primary: hsl(18, 100%, 60%);
  --primary-foreground: hsl(0, 0%, 100%);
  --secondary: hsl(210, 20%, 96%);
  --secondary-foreground: hsl(0, 0%, 12%);
  --muted: hsl(210, 15%, 94%);
  --muted-foreground: hsl(0, 0%, 45%);
  --border: hsl(0, 0%, 90%);
  --radius: 0.75rem;
  --gradient-primary: linear-gradient(135deg, hsl(18, 100%, 60%) 0%, hsl(0, 100%, 50%) 100%);
  --shadow-soft: 0 4px 20px -4px hsla(0, 0%, 0%, 0.08);
  --shadow-elevated: 0 20px 50px -12px hsla(18, 100%, 60%, 0.25);
  --shadow-card: 0 10px 40px -10px hsla(0, 0%, 0%, 0.1);
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body.has-header-offset {
  padding-top: 100px;
}

#header, #header * {
  box-sizing: border-box;
}

#header a {
  text-decoration: none;
  color: inherit;
}

#header button {
  border: none;
  background: none;
  cursor: pointer;
}

#header .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

#header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.5rem 0;
  transition: padding 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

#header::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: transparent;
  border-bottom: 1px solid transparent;
  box-shadow: none;
  -webkit-backdrop-filter: blur(0px) saturate(100%);
  backdrop-filter: blur(0px) saturate(100%);
  transition: background 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              backdrop-filter 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              -webkit-backdrop-filter 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              box-shadow 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

#header.scrolled-glass {
  padding: 1.15rem 0;
}

#header.scrolled-glass::before {
  background: hsla(0, 0%, 100%, 0.45);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  backdrop-filter: blur(14px) saturate(160%);
  border-bottom-color: hsla(0, 0%, 100%, 0.35);
  box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.06);
}

#header.scrolled-white {
  padding: 1rem 0;
}

#header.scrolled-white::before {
  background: #ffffff;
  -webkit-backdrop-filter: blur(0px) saturate(100%);
  backdrop-filter: blur(0px) saturate(100%);
  border-bottom-color: hsl(0, 0%, 92%);
  box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.08);
}

#header.menu-open::before {
  animation: glassToWhiteHeader 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.5rem;
  font-weight: 700;
}

.logo-text {
  color: hsl(0, 0%, 12%);
}

.logo-accent {
  background: linear-gradient(135deg, hsl(18, 100%, 60%) 0%, hsl(0, 100%, 50%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  font-size: .875rem;
  font-weight: bold;
  color: hsl(0, 0%, 12%);
}

.nav-link:hover,
.nav-link.active {
  color: hsl(18, 100%, 60%);
}

.has-submenu {
  position: relative;
}

.submenu-toggle {
  display: flex;
  align-items: center;
  gap: .35rem;
}

.dropdown-icon {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  transition: transform .3s ease;
}

.submenu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  background: transparent;
  border: 1px solid transparent;
  border-radius: .75rem;
  padding: .75rem 1rem;
  display: none;
  min-width: 180px;
}

.submenu::before {
  content: "";
  position: absolute;
  top: -0.75rem;
  left: 0;
  right: 0;
  height: 0.75rem;
}

.submenu a {
  display: block;
  padding: .4rem 0 .4rem 1rem;
  margin: 0.4rem 0;
  font-size: .875rem;
  border-radius: .5rem;
  border-left: 2px solid hsl(18, 100%, 60%);
}

.has-submenu.open .submenu {
  display: block;
  animation: glassToWhiteMenu 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.has-submenu.open .dropdown-icon {
  transform: rotate(180deg);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .625rem 1.5rem;
  border-radius: 9999px;
  font-weight: bold;
  font-size: .875rem;
}

.btn-primary {
  background: linear-gradient(135deg, hsl(18, 100%, 60%) 0%, hsl(0, 100%, 50%) 100%);
  color: white !important;
}

.btn-cta {
  display: block;
  width: 100%;
  text-align: center;
}

@media (min-width: 768px) {
  .btn-cta {
    display: inline-flex;
  }
}

.mobile-menu-btn {
  display: none;
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
              background 0.3s ease;
}

.mobile-menu-btn:active {
  transform: scale(0.88);
}

.mobile-menu-btn.is-open {
  background: hsla(18, 100%, 60%, 0.1);
}

.mobile-menu-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid hsl(18, 100%, 60%);
  opacity: 0;
  transform: scale(0.6);
  pointer-events: none;
}

.mobile-menu-btn.ripple::after {
  animation: menuBtnRipple 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.hamburger-box {
  position: relative;
  width: 22px;
  height: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  transition: transform 0.45s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.mobile-menu-btn.is-open .hamburger-box {
  transform: rotate(180deg);
}

.hamburger-box .bar {
  display: block;
  width: 100%;
  height: 2.5px;
  border-radius: 999px;
  background: hsl(0, 0%, 12%);
  transform-origin: center;
  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
              opacity 0.25s ease,
              width 0.3s ease,
              background 0.3s ease;
}

.hamburger-box .bar-3 {
  width: 70%;
}

.mobile-menu-btn.is-open .bar {
  background: var(--gradient-primary);
}

.mobile-menu-btn.is-open .bar-1 {
  transform: translateY(6.75px) rotate(45deg);
}

.mobile-menu-btn.is-open .bar-2 {
  opacity: 0;
  transform: translateX(10px) scaleX(0);
}

.mobile-menu-btn.is-open .bar-3 {
  width: 100%;
  transform: translateY(-6.75px) rotate(-45deg);
}

@media (max-width: 767px) {
  .mobile-menu-btn {
    display: inline-flex;
  }

  .nav {
    display: none;
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: transparent;
    border-bottom: 1px solid transparent;
    padding: 1.5rem;
  }

  .nav.open {
    display: flex;
    animation: glassToWhiteMenu 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }

  .submenu {
    position: relative;
    top: auto;
    background: transparent;
    border: none;
    box-shadow: none;
    padding: .5rem 0 0 .5rem;
    margin-top: .5rem;
  }

  .has-submenu.open .submenu {
    animation: none;
  }

  .submenu::before {
    display: none;
  }
}

@keyframes menuBtnRipple {
  0% {
    opacity: 0.7;
    transform: scale(0.75);
  }
  100% {
    opacity: 0;
    transform: scale(1.65);
  }
}

@keyframes glassToWhiteHeader {
  0% {
    background: hsla(0, 0%, 100%, 0);
    -webkit-backdrop-filter: blur(0px) saturate(100%);
    backdrop-filter: blur(0px) saturate(100%);
    border-bottom-color: transparent;
    box-shadow: none;
  }
  45% {
    background: hsla(0, 0%, 100%, 0.5);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    backdrop-filter: blur(16px) saturate(160%);
    border-bottom-color: hsla(0, 0%, 100%, 0.4);
    box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.06);
  }
  100% {
    background: #ffffff;
    -webkit-backdrop-filter: blur(0px) saturate(100%);
    backdrop-filter: blur(0px) saturate(100%);
    border-bottom-color: hsl(0, 0%, 92%);
    box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.08);
  }
}

@keyframes glassToWhiteMenu {
  0% {
    background: hsla(0, 0%, 100%, 0);
    -webkit-backdrop-filter: blur(0px) saturate(100%);
    backdrop-filter: blur(0px) saturate(100%);
    border-color: transparent;
    box-shadow: none;
  }
  45% {
    background: hsla(0, 0%, 100%, 0.5);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    backdrop-filter: blur(16px) saturate(160%);
    border-color: hsla(0, 0%, 100%, 0.4);
    box-shadow: 0 10px 32px -8px hsla(0, 0%, 0%, 0.1);
  }
  100% {
    background: #ffffff;
    -webkit-backdrop-filter: blur(0px) saturate(100%);
    backdrop-filter: blur(0px) saturate(100%);
    border-color: hsl(0, 0%, 92%);
    box-shadow: 0 10px 40px -10px hsla(0, 0%, 0%, 0.1);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
`;
    document.head.appendChild(style);
  }

  const isHome =
    location.pathname === "/" ||
    location.pathname === "" ||
    location.pathname.endsWith("index.html");

  document.body.insertAdjacentHTML(
    "afterbegin",
    `
<header id="header">
  <div class="container header-content" style="font-family:'Inter', system-ui, sans-serif !important;">
    <a href="https://antargfx.github.io/" class="logo">
      <span class="logo-text">Antar</span><span class="logo-accent">GFX</span>
    </a>

    <nav class="nav" id="nav">
      <a href="https://antargfx.github.io/#home" class="nav-link" data-section="home">Home</a>
      <a href="https://antargfx.github.io/#about" class="nav-link" data-section="about">About</a>
      <a href="https://antargfx.github.io/#projects" class="nav-link" data-section="projects">Projects</a>

      <div class="nav-item has-submenu">
        <button type="button" class="nav-link submenu-toggle" aria-expanded="false">
          <span>Tools</span>
          <svg class="dropdown-icon" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        <div class="submenu">
          <a href="https://antargfx.github.io/stockmeta">StockMeta</a>
          <a href="https://antargfx.github.io/events.html">Events</a>
          <a href="https://antargfx.github.io/imggen">ImgGen</a>
          <a href="https://antargfx.github.io/vidgen">VidGen</a>
          <a href="https://antargfx.github.io/software.html">Software</a>
          <a href="https://antargfx.github.io/qr-scanner">Online QR Scanner</a>
        </div>
      </div>

      <a href="https://antargfx.github.io/#contact" class="nav-link" data-section="contact">Contact</a>
      <a href="https://antargfx.github.io/#contact" class="nav-link btn btn-primary btn-cta">Hire Me</a>
    </nav>

    <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false">
      <span class="hamburger-box" aria-hidden="true">
        <span class="bar bar-1"></span>
        <span class="bar bar-2"></span>
        <span class="bar bar-3"></span>
      </span>
    </button>
  </div>
</header>
`
  );

  if (!isHome) {
    document.body.classList.add("has-header-offset");
  }

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const submenuItems = document.querySelectorAll(".has-submenu");

  function triggerMenuBtnRipple() {
    mobileMenuBtn.classList.remove("ripple");
    void mobileMenuBtn.offsetWidth;
    mobileMenuBtn.classList.add("ripple");
  }

  function syncMenuOpenState() {
    const isMenuOpen =
      nav.classList.contains("open") ||
      Boolean(header.querySelector(".has-submenu.open"));
    header.classList.toggle("menu-open", isMenuOpen);
  }

  function closeSubmenus() {
    submenuItems.forEach((item) => {
      item.classList.remove("open");
      const toggle = item.querySelector(".submenu-toggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
    syncMenuOpenState();
  }

  function closeMobileMenu() {
    if (!nav.classList.contains("open")) return;
    nav.classList.remove("open");
    mobileMenuBtn.classList.remove("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    closeSubmenus();
  }

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle("open");
    mobileMenuBtn.classList.toggle("is-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    triggerMenuBtnRipple();
    if (!open) closeSubmenus();
    syncMenuOpenState();
  });

  document.querySelectorAll(".submenu-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = btn.parentElement;
      const willOpen = !parent.classList.contains("open");
      closeSubmenus();
      if (willOpen) {
        parent.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
      syncMenuOpenState();
    });
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeSubmenus();
      closeMobileMenu();
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-submenu")) {
      closeSubmenus();
    }
    if (!header.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSubmenus();
      closeMobileMenu();
    }
  });

  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (supportsHover) {
    submenuItems.forEach((item) => {
      let submenuLeaveTimer = null;

      item.addEventListener("mouseleave", () => {
        if (!item.classList.contains("open")) return;
        submenuLeaveTimer = setTimeout(() => {
          item.classList.remove("open");
          const toggle = item.querySelector(".submenu-toggle");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
          syncMenuOpenState();
        }, 180);
      });

      item.addEventListener("mouseenter", () => {
        if (submenuLeaveTimer) {
          clearTimeout(submenuLeaveTimer);
          submenuLeaveTimer = null;
        }
      });
    });

    let headerLeaveTimer = null;

    header.addEventListener("mouseleave", () => {
      const hasOpenSubmenu = header.querySelector(".has-submenu.open");
      if (!nav.classList.contains("open") && !hasOpenSubmenu) return;

      headerLeaveTimer = setTimeout(() => {
        closeSubmenus();
        closeMobileMenu();
      }, 200);
    });

    header.addEventListener("mouseenter", () => {
      if (headerLeaveTimer) {
        clearTimeout(headerLeaveTimer);
        headerLeaveTimer = null;
      }
    });
  }

  const GLASS_SCROLL_Y = 20;
  const WHITE_SCROLL_Y = 180;

  function updateHeaderState() {
    if (!isHome) {
      header.classList.remove("scrolled-glass");
      header.classList.add("scrolled-white");
      return;
    }

    const y = window.scrollY;
    if (y > WHITE_SCROLL_Y) {
      header.classList.remove("scrolled-glass");
      header.classList.add("scrolled-white");
    } else if (y > GLASS_SCROLL_Y) {
      header.classList.remove("scrolled-white");
      header.classList.add("scrolled-glass");
    } else {
      header.classList.remove("scrolled-glass", "scrolled-white");
    }
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  if (isHome) {
    const sections = ["home", "about", "projects", "contact"];
    const allLinks = document.querySelectorAll("[data-section]");

    function updateActive(section) {
      allLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("data-section") === section
        );
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        for (let i = sections.length - 1; i >= 0; i--) {
          const el = document.getElementById(sections[i]);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= 20) {
            updateActive(sections[i]);
            break;
          }
        }
      },
      { passive: true }
    );
  }
});
