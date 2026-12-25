document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("antargfx-header")) return;

  if (!document.getElementById("antargfx-styles")) {
    const style = document.createElement("style");
    style.id = "antargfx-styles";
    style.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');

html.antargfx-html {
  scroll-behavior: smooth;
  height: 100%;
}

body.antargfx-body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

body.antargfx-has-header-offset {
  padding-top: 100px;
}

.antargfx-main {
  flex: 1;
}

#antargfx-header,
#antargfx-footer {
  --antargfx-foreground: hsl(0, 0%, 12%);
  --antargfx-primary: hsl(18, 100%, 60%);
  --antargfx-gradient-primary: linear-gradient(135deg, hsl(18, 100%, 60%) 0%, hsl(0, 100%, 50%) 100%);
  --antargfx-font-display: 'Playfair Display', Georgia, serif;
  --antargfx-font-body: 'Inter', system-ui, sans-serif;
}

#antargfx-header,
#antargfx-header *,
#antargfx-header *::before,
#antargfx-header *::after,
#antargfx-footer,
#antargfx-footer *,
#antargfx-footer *::before,
#antargfx-footer *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

#antargfx-header a,
#antargfx-footer a {
  text-decoration: none;
  color: inherit;
}

#antargfx-header button {
  border: none;
  background: none;
  cursor: pointer;
}

#antargfx-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.5rem 0;
  font-family: var(--antargfx-font-body);
  transition: padding 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

#antargfx-header::before {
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

#antargfx-header.antargfx-scrolled-glass {
  padding: 1.15rem 0;
}

#antargfx-header.antargfx-scrolled-glass::before {
  background: hsla(0, 0%, 100%, 0.45);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  backdrop-filter: blur(14px) saturate(160%);
  border-bottom-color: hsla(0, 0%, 100%, 0.35);
  box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.06);
}

#antargfx-header.antargfx-scrolled-white {
  padding: 1rem 0;
}

#antargfx-header.antargfx-scrolled-white::before {
  background: #ffffff;
  -webkit-backdrop-filter: blur(0px) saturate(100%);
  backdrop-filter: blur(0px) saturate(100%);
  border-bottom-color: hsl(0, 0%, 92%);
  box-shadow: 0 4px 20px -4px hsla(0, 0%, 0%, 0.08);
}

#antargfx-header.antargfx-menu-open::before {
  animation: antargfxGlassToWhiteHeader 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

#antargfx-header .antargfx-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

#antargfx-header .antargfx-header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

#antargfx-header .antargfx-logo {
  font-family: var(--antargfx-font-display);
  font-size: 1.5rem;
  font-weight: 700;
}

#antargfx-header .antargfx-logo-text {
  color: var(--antargfx-foreground);
}

#antargfx-header .antargfx-logo-accent {
  background: var(--antargfx-gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

#antargfx-header .antargfx-nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

#antargfx-header .antargfx-nav-link {
  font-size: .875rem;
  font-weight: bold;
  color: var(--antargfx-foreground);
}

#antargfx-header .antargfx-nav-link:hover,
#antargfx-header .antargfx-nav-link.antargfx-active {
  color: var(--antargfx-primary);
}

#antargfx-header .antargfx-has-submenu {
  position: relative;
}

#antargfx-header .antargfx-submenu-toggle {
  display: flex;
  align-items: center;
  gap: .35rem;
}

#antargfx-header .antargfx-dropdown-icon {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  transition: transform .3s ease;
}

#antargfx-header .antargfx-submenu {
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

#antargfx-header .antargfx-submenu::before {
  content: "";
  position: absolute;
  top: -0.75rem;
  left: 0;
  right: 0;
  height: 0.75rem;
}

#antargfx-header .antargfx-submenu a {
  display: block;
  padding: .4rem 0 .4rem 1rem;
  margin: 0.4rem 0;
  font-size: .875rem;
  border-radius: .5rem;
  border-left: 2px solid var(--antargfx-primary);
}

#antargfx-header .antargfx-has-submenu.antargfx-open .antargfx-submenu {
  display: block;
  animation: antargfxGlassToWhiteMenu 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

#antargfx-header .antargfx-has-submenu.antargfx-open .antargfx-dropdown-icon {
  transform: rotate(180deg);
}

#antargfx-header .antargfx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .625rem 1.5rem;
  border-radius: 9999px;
  font-weight: bold;
  font-size: .875rem;
}

#antargfx-header .antargfx-btn-primary {
  background: var(--antargfx-gradient-primary);
  color: white !important;
}

#antargfx-header .antargfx-btn-cta {
  display: block;
  width: 100%;
  text-align: center;
}

@media (min-width: 768px) {
  #antargfx-header .antargfx-btn-cta {
    display: inline-flex;
  }
}

#antargfx-header .antargfx-mobile-menu-btn {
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

#antargfx-header .antargfx-mobile-menu-btn:active {
  transform: scale(0.88);
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open {
  background: hsla(18, 100%, 60%, 0.1);
}

#antargfx-header .antargfx-mobile-menu-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--antargfx-primary);
  opacity: 0;
  transform: scale(0.6);
  pointer-events: none;
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-ripple::after {
  animation: antargfxMenuBtnRipple 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

#antargfx-header .antargfx-hamburger-box {
  position: relative;
  width: 22px;
  height: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  transition: transform 0.45s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open .antargfx-hamburger-box {
  transform: rotate(180deg);
}

#antargfx-header .antargfx-hamburger-box .antargfx-bar {
  display: block;
  width: 100%;
  height: 2.5px;
  border-radius: 999px;
  background: var(--antargfx-foreground);
  transform-origin: center;
  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
              opacity 0.25s ease,
              width 0.3s ease,
              background 0.3s ease;
}

#antargfx-header .antargfx-hamburger-box .antargfx-bar-3 {
  width: 70%;
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open .antargfx-bar {
  background: var(--antargfx-gradient-primary);
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open .antargfx-bar-1 {
  transform: translateY(6.75px) rotate(45deg);
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open .antargfx-bar-2 {
  opacity: 0;
  transform: translateX(10px) scaleX(0);
}

#antargfx-header .antargfx-mobile-menu-btn.antargfx-is-open .antargfx-bar-3 {
  width: 100%;
  transform: translateY(-6.75px) rotate(-45deg);
}

@media (max-width: 767px) {
  #antargfx-header .antargfx-mobile-menu-btn {
    display: inline-flex;
  }

  #antargfx-header .antargfx-nav {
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

  #antargfx-header .antargfx-nav.antargfx-open {
    display: flex;
    animation: antargfxGlassToWhiteMenu 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }

  #antargfx-header .antargfx-submenu {
    position: relative;
    top: auto;
    background: transparent;
    border: none;
    box-shadow: none;
    padding: .5rem 0 0 .5rem;
    margin-top: .5rem;
  }

  #antargfx-header .antargfx-has-submenu.antargfx-open .antargfx-submenu {
    animation: none;
  }

  #antargfx-header .antargfx-submenu::before {
    display: none;
  }
}

#antargfx-footer.antargfx-footer {
  padding: 2rem 0;
  margin: 2rem 0 0 0;
  background: var(--antargfx-foreground);
  color: white;
  font-family: var(--antargfx-font-body);
}

#antargfx-footer .antargfx-footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

@media (min-width: 768px) {
  #antargfx-footer .antargfx-footer-content {
    flex-direction: row;
    justify-content: space-between;
  }
}

#antargfx-footer .antargfx-footer-logo {
  font-family: var(--antargfx-font-display);
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
}

#antargfx-footer .antargfx-footer-logo-text {
  color: white;
}

#antargfx-footer .antargfx-footer-logo-accent {
  color: var(--antargfx-primary);
}

#antargfx-footer .antargfx-footer-copyright {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

#antargfx-footer .antargfx-heart-icon {
  color: var(--antargfx-primary);
}

#antargfx-footer .antargfx-footer-back-to-top {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: color 0.3s ease;
  pointer-events: none;
}

#antargfx-footer .antargfx-footer-back-to-top:hover {
  color: var(--antargfx-primary);
}

@keyframes antargfxMenuBtnRipple {
  0% {
    opacity: 0.7;
    transform: scale(0.75);
  }
  100% {
    opacity: 0;
    transform: scale(1.65);
  }
}

@keyframes antargfxGlassToWhiteHeader {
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

@keyframes antargfxGlassToWhiteMenu {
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

@keyframes antargfxFadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

#antargfx-footer.antargfx-footer {
  position: relative;
  margin-top: 6.5rem;
}

#antargfx-footer .antargfx-panda-stage {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 100%;
  height: 184px;
  pointer-events: none;
  overflow: hidden;
  z-index: 5;
}

#antargfx-footer .antargfx-panda-actor {
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 78px;
  height: 88px;
  pointer-events: auto;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  will-change: transform;
  transform: translate3d(0px, 0px, 0px);
}

#antargfx-footer .antargfx-panda-bubble {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 4px);
  transform: translateX(-50%) translateY(6px) scale(0.88);
  padding: 3px 9px;
  border-radius: 999px;
  background: #ffffff;
  color: #27285c;
  border: 2px solid #27285c;
  font-family: var(--antargfx-font-body);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.25;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(39, 40, 92, 0.14);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.26s cubic-bezier(0.34, 1.4, 0.64, 1);
  z-index: 8;
}

#antargfx-footer .antargfx-panda-bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: #27285c;
}

#antargfx-footer .antargfx-panda-bubble.antargfx-panda-bubble-show {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}

#antargfx-footer .antargfx-panda-actor[data-action="hide"] .antargfx-panda-bubble {
  opacity: 0 !important;
}

#antargfx-footer .antargfx-panda-actor[data-action="peek"] .antargfx-panda-bubble {
  bottom: calc(52% + 2px);
}

@media (max-width: 767px) {
  #antargfx-footer.antargfx-footer {
    margin-top: 5.5rem;
  }

  #antargfx-footer .antargfx-panda-stage {
    height: 158px;
  }

  #antargfx-footer .antargfx-panda-actor {
    width: 66px;
    height: 75px;
    bottom: -3px;
  }

  #antargfx-footer .antargfx-panda-bubble {
    font-size: 10px;
    padding: 2px 7px;
  }
}

#antargfx-footer .antargfx-panda-pose {
  width: 100%;
  height: 100%;
  transform: translateY(0%);
  transition: transform 0.55s cubic-bezier(0.34, 1.35, 0.64, 1);
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-pose,
#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-pose {
  transform: translateY(8%);
}

#antargfx-footer .antargfx-panda-actor[data-action="peek"] .antargfx-panda-pose {
  transform: translateY(52%);
}

#antargfx-footer .antargfx-panda-actor[data-action="hide"] .antargfx-panda-pose {
  transform: translateY(114%);
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

#antargfx-footer .antargfx-panda-actor[data-action="hide"] {
  pointer-events: none;
}

#antargfx-footer .antargfx-panda-flip {
  width: 100%;
  height: 100%;
  transform-origin: center bottom;
  transition: transform 0.52s cubic-bezier(0.4, 0, 0.2, 1);
}

#antargfx-footer .antargfx-panda-actor.antargfx-panda-facing-left .antargfx-panda-flip {
  transform: scaleX(-1);
}

#antargfx-footer .antargfx-panda-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

#antargfx-footer .antargfx-panda-body {
  transform-origin: 200px 400px;
}

#antargfx-footer .antargfx-panda-head {
  transform-origin: 200px 262px;
}

#antargfx-footer .antargfx-panda-arm {
  transform-origin: 156px 300px;
}

#antargfx-footer .antargfx-panda-armR {
  transform-origin: 244px 300px;
}

#antargfx-footer .antargfx-panda-legL {
  transform-origin: 165px 350px;
}

#antargfx-footer .antargfx-panda-legR {
  transform-origin: 235px 350px;
}

#antargfx-footer .antargfx-panda-shadow {
  transform-box: fill-box;
  transform-origin: center;
  transition: opacity 0.28s ease;
}

#antargfx-footer .antargfx-panda-actor[data-action="hide"] .antargfx-panda-shadow,
#antargfx-footer .antargfx-panda-actor[data-action="peek"] .antargfx-panda-shadow,
#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-shadow {
  opacity: 0;
}

#antargfx-footer .antargfx-panda-rocket {
  opacity: 0;
  transform-origin: 140px 310px;
  transform: scale(0.5);
  transition: opacity 0.28s ease, transform 0.36s cubic-bezier(0.34, 1.4, 0.64, 1);
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-rocket {
  opacity: 1;
  transform: scale(1);
}

#antargfx-footer .antargfx-panda-flame {
  transform-origin: 0px 46px;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-flame {
  animation: antargfxPandaFlame 0.16s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-smoke {
  opacity: 0;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-smoke {
  animation: antargfxPandaSmoke 0.72s linear infinite;
}

#antargfx-footer .antargfx-panda-happy,
#antargfx-footer .antargfx-panda-love,
#antargfx-footer .antargfx-panda-surprised,
#antargfx-footer .antargfx-panda-sad,
#antargfx-footer .antargfx-panda-angry,
#antargfx-footer .antargfx-panda-sleepy,
#antargfx-footer .antargfx-panda-wink,
#antargfx-footer .antargfx-panda-cool,
#antargfx-footer .antargfx-panda-laugh,
#antargfx-footer .antargfx-panda-confused,
#antargfx-footer .antargfx-panda-starry,
#antargfx-footer .antargfx-panda-shy,
#antargfx-footer .antargfx-panda-dizzy {
  opacity: 0;
  transition: opacity 0.16s ease;
}

#antargfx-footer .antargfx-panda-actor[data-emotion="happy"] .antargfx-panda-happy,
#antargfx-footer .antargfx-panda-actor[data-emotion="love"] .antargfx-panda-love,
#antargfx-footer .antargfx-panda-actor[data-emotion="surprised"] .antargfx-panda-surprised,
#antargfx-footer .antargfx-panda-actor[data-emotion="sad"] .antargfx-panda-sad,
#antargfx-footer .antargfx-panda-actor[data-emotion="angry"] .antargfx-panda-angry,
#antargfx-footer .antargfx-panda-actor[data-emotion="sleepy"] .antargfx-panda-sleepy,
#antargfx-footer .antargfx-panda-actor[data-emotion="wink"] .antargfx-panda-wink,
#antargfx-footer .antargfx-panda-actor[data-emotion="cool"] .antargfx-panda-cool,
#antargfx-footer .antargfx-panda-actor[data-emotion="laugh"] .antargfx-panda-laugh,
#antargfx-footer .antargfx-panda-actor[data-emotion="confused"] .antargfx-panda-confused,
#antargfx-footer .antargfx-panda-actor[data-emotion="starry"] .antargfx-panda-starry,
#antargfx-footer .antargfx-panda-actor[data-emotion="shy"] .antargfx-panda-shy,
#antargfx-footer .antargfx-panda-actor[data-emotion="dizzy"] .antargfx-panda-dizzy {
  opacity: 1;
}

#antargfx-footer .antargfx-panda-blink {
  transform-box: fill-box;
  transform-origin: center;
  animation: antargfxPandaBlink 3.2s infinite;
}

#antargfx-footer .antargfx-panda-pop {
  transform-box: fill-box;
  transform-origin: center;
  animation: antargfxPandaPop 1s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-rise {
  opacity: 0;
  animation: antargfxPandaRise 1.6s linear infinite;
}

#antargfx-footer .antargfx-panda-drop {
  opacity: 0;
  animation: antargfxPandaDrop 1s ease-in infinite;
}

#antargfx-footer .antargfx-panda-d1 {
  animation-delay: -0.5s;
}

#antargfx-footer .antargfx-panda-d2 {
  animation-delay: -1s;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-body {
  animation: antargfxPandaWalkBody 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-head {
  animation: antargfxPandaWalkHead 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-legL {
  animation: antargfxPandaWalkLegL 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-legR {
  animation: antargfxPandaWalkLegR 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-arm {
  animation: antargfxPandaWalkArm 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-armR {
  animation: antargfxPandaWalkArmR 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="walk"] .antargfx-panda-shadow {
  animation: antargfxPandaWalkShadow 0.56s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-body {
  animation: antargfxPandaRunBody 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-head {
  animation: antargfxPandaWalkHead 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-legL {
  animation: antargfxPandaWalkLegL 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-legR {
  animation: antargfxPandaWalkLegR 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-arm {
  animation: antargfxPandaWalkArm 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-armR {
  animation: antargfxPandaWalkArmR 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="run"] .antargfx-panda-shadow {
  animation: antargfxPandaWalkShadow 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-body {
  animation: antargfxPandaFlyBody 0.7s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-head {
  animation: antargfxPandaFlyHead 0.7s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-arm {
  animation: antargfxPandaFlyArmL 0.45s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-armR {
  animation: antargfxPandaFlyArmR 0.45s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-legL {
  animation: antargfxPandaFlyLegL 0.38s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="fly"] .antargfx-panda-legR {
  animation: antargfxPandaFlyLegR 0.38s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-body {
  animation: antargfxPandaSitBody 1.6s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-head {
  animation: antargfxPandaSitHead 1.6s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-legL {
  transform: translate(-10px, -12px) rotate(-26deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-legR {
  transform: translate(10px, -12px) rotate(26deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-arm {
  animation: antargfxPandaSitArm 1.6s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-armR {
  animation: antargfxPandaSitArmR 1.6s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="sit"] .antargfx-panda-shadow {
  transform: scaleX(1.16);
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-body {
  animation: antargfxPandaNapBody 2.8s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-head {
  animation: antargfxPandaSleepyHead 2.8s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-legL {
  transform: translate(-11px, -13px) rotate(-30deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-legR {
  transform: translate(11px, -13px) rotate(30deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-arm {
  transform: rotate(-14deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-armR {
  transform: rotate(14deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="nap"] .antargfx-panda-shadow {
  transform: scaleX(1.18);
}

#antargfx-footer .antargfx-panda-actor[data-action="peek"] .antargfx-panda-head {
  animation: antargfxPandaPeekHead 1.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="peek"] .antargfx-panda-body {
  animation: antargfxPandaPeekBody 1.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="wave"] .antargfx-panda-body {
  animation: antargfxPandaHappyBody 1.05s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="wave"] .antargfx-panda-head {
  animation: antargfxPandaHappyHead 1.05s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="wave"] .antargfx-panda-arm {
  animation: antargfxPandaWaveArm 0.44s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="wave"] .antargfx-panda-armR {
  animation: antargfxPandaHappyArmR 1.05s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-body {
  animation: antargfxPandaDanceBody 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-head {
  animation: antargfxPandaLoveHead 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-arm {
  animation: antargfxPandaDanceArmL 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-armR {
  animation: antargfxPandaDanceArmR 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-legL {
  animation: antargfxPandaWalkLegL 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="dance"] .antargfx-panda-legR {
  animation: antargfxPandaWalkLegR 0.72s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="spin"] .antargfx-panda-body {
  transform-origin: 200px 260px;
  animation: antargfxPandaSpinBody 0.85s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="spin"] .antargfx-panda-shadow {
  animation: antargfxPandaSurprisedShadow 0.85s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="jump"] .antargfx-panda-body {
  animation: antargfxPandaSurprisedBody 0.92s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="jump"] .antargfx-panda-arm {
  animation: antargfxPandaSurprisedArm 0.92s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="jump"] .antargfx-panda-armR {
  animation: antargfxPandaSurprisedArmR 0.92s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="jump"] .antargfx-panda-shadow {
  animation: antargfxPandaSurprisedShadow 0.92s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="happy"] .antargfx-panda-body,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="wink"] .antargfx-panda-body,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="starry"] .antargfx-panda-body {
  animation: antargfxPandaHappyBody 0.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="happy"] .antargfx-panda-head,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="wink"] .antargfx-panda-head,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="starry"] .antargfx-panda-head {
  animation: antargfxPandaHappyHead 0.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="happy"] .antargfx-panda-arm,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="wink"] .antargfx-panda-arm,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="starry"] .antargfx-panda-arm {
  animation: antargfxPandaHappyArm 0.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="happy"] .antargfx-panda-armR,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="wink"] .antargfx-panda-armR,
#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="starry"] .antargfx-panda-armR {
  animation: antargfxPandaHappyArmR 0.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="laugh"] .antargfx-panda-body {
  animation: antargfxPandaLaughBody 0.42s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="laugh"] .antargfx-panda-head {
  animation: antargfxPandaHappyHead 0.42s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="cool"] .antargfx-panda-body {
  animation: antargfxPandaLoveBody 1.7s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="cool"] .antargfx-panda-head {
  animation: antargfxPandaCoolHead 1.7s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="confused"] .antargfx-panda-head {
  animation: antargfxPandaConfusedHead 2.0s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="shy"] .antargfx-panda-body {
  animation: antargfxPandaLoveBody 1.9s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="shy"] .antargfx-panda-arm {
  transform: rotate(-16deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="shy"] .antargfx-panda-armR {
  transform: rotate(16deg);
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="dizzy"] .antargfx-panda-body {
  animation: antargfxPandaLoveBody 1.1s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="dizzy"] .antargfx-panda-head {
  animation: antargfxPandaConfusedHead 1.1s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="love"] .antargfx-panda-body {
  animation: antargfxPandaLoveBody 1.5s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="love"] .antargfx-panda-head {
  animation: antargfxPandaLoveHead 1.5s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="surprised"] .antargfx-panda-body {
  animation: antargfxPandaSurprisedBody 1.15s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="surprised"] .antargfx-panda-arm {
  animation: antargfxPandaSurprisedArm 1.15s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="surprised"] .antargfx-panda-armR {
  animation: antargfxPandaSurprisedArmR 1.15s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="surprised"] .antargfx-panda-shadow {
  animation: antargfxPandaSurprisedShadow 1.15s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="sad"] .antargfx-panda-body {
  animation: antargfxPandaSadBody 2.2s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="sad"] .antargfx-panda-head {
  animation: antargfxPandaSadHead 2.2s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="angry"] .antargfx-panda-body {
  animation: antargfxPandaAngryBody 0.34s linear infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="angry"] .antargfx-panda-arm {
  animation: antargfxPandaAngryArm 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="angry"] .antargfx-panda-armR {
  animation: antargfxPandaAngryArmR 0.34s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="sleepy"] .antargfx-panda-body {
  animation: antargfxPandaSleepyBody 2.8s ease-in-out infinite;
}

#antargfx-footer .antargfx-panda-actor[data-action="idle"][data-emotion="sleepy"] .antargfx-panda-head {
  animation: antargfxPandaSleepyHead 2.8s ease-in-out infinite;
}

@keyframes antargfxPandaBlink {
  0%, 44%, 50%, 100% { transform: scaleY(1); }
  47% { transform: scaleY(0.08); }
}

@keyframes antargfxPandaPop {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@keyframes antargfxPandaRise {
  0% { transform: translate(0, 15px); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translate(8px, -40px); opacity: 0; }
}

@keyframes antargfxPandaDrop {
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  100% { transform: translateY(48px); opacity: 0; }
}

@keyframes antargfxPandaFlame {
  0%, 100% { transform: scale(1, 0.92); }
  50% { transform: scale(1.12, 1.24); }
}

@keyframes antargfxPandaSmoke {
  0% { transform: translate(0, 0) scale(0.5); opacity: 0.85; }
  100% { transform: translate(-10px, 44px) scale(1.45); opacity: 0; }
}

@keyframes antargfxPandaWalkBody {
  0%, 100% { transform: translate(0, 0) rotate(-3.5deg); }
  25% { transform: translate(0, -11px) rotate(0deg); }
  50% { transform: translate(0, 0) rotate(3.5deg); }
  75% { transform: translate(0, -11px) rotate(0deg); }
}

@keyframes antargfxPandaRunBody {
  0%, 100% { transform: translate(0, 0) rotate(5deg); }
  25% { transform: translate(0, -16px) rotate(7deg); }
  50% { transform: translate(0, 0) rotate(4deg); }
  75% { transform: translate(0, -16px) rotate(7deg); }
}

@keyframes antargfxPandaFlyBody {
  0%, 100% { transform: rotate(14deg) translateY(0); }
  50% { transform: rotate(18deg) translateY(-6px); }
}

@keyframes antargfxPandaFlyHead {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(-6deg); }
}

@keyframes antargfxPandaFlyArmL {
  0%, 100% { transform: rotate(34deg); }
  50% { transform: rotate(48deg); }
}

@keyframes antargfxPandaFlyArmR {
  0%, 100% { transform: rotate(-62deg); }
  50% { transform: rotate(-80deg); }
}

@keyframes antargfxPandaFlyLegL {
  0%, 100% { transform: rotate(18deg); }
  50% { transform: rotate(32deg); }
}

@keyframes antargfxPandaFlyLegR {
  0%, 100% { transform: rotate(30deg); }
  50% { transform: rotate(14deg); }
}

@keyframes antargfxPandaWalkHead {
  0%, 100% { transform: rotate(3.5deg); }
  50% { transform: rotate(-3.5deg); }
}

@keyframes antargfxPandaWalkLegL {
  0%, 100% { transform: translate(0, 0) rotate(14deg); }
  25% { transform: translate(0, -14px) rotate(-10deg); }
  50% { transform: translate(0, 0) rotate(-14deg); }
  75% { transform: translate(0, -4px) rotate(4deg); }
}

@keyframes antargfxPandaWalkLegR {
  0%, 100% { transform: translate(0, 0) rotate(-14deg); }
  25% { transform: translate(0, -4px) rotate(4deg); }
  50% { transform: translate(0, 0) rotate(14deg); }
  75% { transform: translate(0, -14px) rotate(-10deg); }
}

@keyframes antargfxPandaWalkArm {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(16deg); }
}

@keyframes antargfxPandaWalkArmR {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(10deg); }
}

@keyframes antargfxPandaWalkShadow {
  0%, 50%, 100% { transform: scaleX(1); opacity: 0.16; }
  25%, 75% { transform: scaleX(0.86); opacity: 0.11; }
}

@keyframes antargfxPandaSitBody {
  0%, 100% { transform: translate(0, 14px) rotate(-2deg) scale(1.03, 0.96); }
  50% { transform: translate(0, 17px) rotate(2deg) scale(1.05, 0.94); }
}

@keyframes antargfxPandaSitHead {
  0%, 100% { transform: translate(0, 2px) rotate(-4deg); }
  50% { transform: translate(0, 5px) rotate(4deg); }
}

@keyframes antargfxPandaSitArm {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(-8deg); }
}

@keyframes antargfxPandaSitArmR {
  0%, 100% { transform: rotate(16deg); }
  50% { transform: rotate(8deg); }
}

@keyframes antargfxPandaNapBody {
  0%, 100% { transform: translate(0, 16px) rotate(-2deg) scale(1.02, 0.97); }
  50% { transform: translate(0, 20px) rotate(2deg) scale(1.06, 0.93); }
}

@keyframes antargfxPandaPeekBody {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(0, -12px); }
}

@keyframes antargfxPandaPeekHead {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }
}

@keyframes antargfxPandaWaveArm {
  0%, 100% { transform: rotate(62deg); }
  50% { transform: rotate(96deg); }
}

@keyframes antargfxPandaDanceBody {
  0%, 100% { transform: translate(-6px, 0) rotate(-6deg); }
  25% { transform: translate(0, -12px) rotate(0deg); }
  50% { transform: translate(6px, 0) rotate(6deg); }
  75% { transform: translate(0, -12px) rotate(0deg); }
}

@keyframes antargfxPandaDanceArmL {
  0%, 100% { transform: rotate(64deg); }
  50% { transform: rotate(-8deg); }
}

@keyframes antargfxPandaDanceArmR {
  0%, 100% { transform: rotate(8deg); }
  50% { transform: rotate(-64deg); }
}

@keyframes antargfxPandaSpinBody {
  0% { transform: translate(0, 0) rotate(0deg); }
  45% { transform: translate(0, -44px) rotate(180deg); }
  100% { transform: translate(0, 0) rotate(360deg); }
}

@keyframes antargfxPandaHappyBody {
  0%, 100% { transform: translate(0, 0) rotate(-2deg) scale(1.02, 0.98); }
  50% { transform: translate(0, -13px) rotate(2deg) scale(0.98, 1.03); }
}

@keyframes antargfxPandaLaughBody {
  0%, 100% { transform: translate(0, 0) scale(1.04, 0.96); }
  50% { transform: translate(0, -10px) scale(0.97, 1.04); }
}

@keyframes antargfxPandaHappyHead {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}

@keyframes antargfxPandaCoolHead {
  0%, 100% { transform: rotate(-5deg) translateY(0); }
  50% { transform: rotate(3deg) translateY(-3px); }
}

@keyframes antargfxPandaConfusedHead {
  0%, 100% { transform: rotate(-12deg); }
  50% { transform: rotate(12deg); }
}

@keyframes antargfxPandaHappyArm {
  0%, 100% { transform: rotate(6deg); }
  50% { transform: rotate(28deg); }
}

@keyframes antargfxPandaHappyArmR {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(-28deg); }
}

@keyframes antargfxPandaLoveBody {
  0%, 100% { transform: translate(0, 0) rotate(-5.5deg); }
  50% { transform: translate(0, -5px) rotate(5.5deg); }
}

@keyframes antargfxPandaLoveHead {
  0%, 100% { transform: rotate(7deg); }
  50% { transform: rotate(-7deg); }
}

@keyframes antargfxPandaSurprisedBody {
  0%, 100% { transform: translate(0, 0) scale(1, 1); }
  12% { transform: translate(0, 2px) scale(1.06, 0.94); }
  36% { transform: translate(0, -44px) scale(0.96, 1.05); }
  58% { transform: translate(0, 0) scale(1.09, 0.91); }
  72% { transform: translate(0, 0) scale(1, 1); }
}

@keyframes antargfxPandaSurprisedArm {
  0%, 100% { transform: rotate(0deg); }
  35% { transform: rotate(52deg); }
  62% { transform: rotate(0deg); }
}

@keyframes antargfxPandaSurprisedArmR {
  0%, 100% { transform: rotate(0deg); }
  35% { transform: rotate(-52deg); }
  62% { transform: rotate(0deg); }
}

@keyframes antargfxPandaSurprisedShadow {
  0%, 100% { transform: scale(1); opacity: 0.16; }
  36% { transform: scale(0.68); opacity: 0.08; }
  58% { transform: scale(1.06); opacity: 0.18; }
}

@keyframes antargfxPandaSadBody {
  0%, 100% { transform: translate(0, 7px) rotate(-2deg) scale(1, 0.96); }
  50% { transform: translate(0, 9px) rotate(2deg) scale(1, 0.94); }
}

@keyframes antargfxPandaSadHead {
  0%, 100% { transform: translate(0, 6px) rotate(-5deg); }
  50% { transform: translate(0, 8px) rotate(-8deg); }
}

@keyframes antargfxPandaAngryBody {
  0%, 100% { transform: translate(-3px, 0); }
  25% { transform: translate(3px, -7px); }
  50% { transform: translate(-3px, 0); }
  75% { transform: translate(3px, -7px); }
}

@keyframes antargfxPandaAngryArm {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(28deg); }
}

@keyframes antargfxPandaAngryArmR {
  0%, 100% { transform: rotate(10deg); }
  50% { transform: rotate(-28deg); }
}

@keyframes antargfxPandaSleepyBody {
  0%, 100% { transform: translate(0, 0) rotate(-2.5deg) scale(0.99, 1.02); }
  50% { transform: translate(0, 2px) rotate(2.5deg) scale(1.02, 0.97); }
}

@keyframes antargfxPandaSleepyHead {
  0%, 100% { transform: translate(0, 4px) rotate(-6deg); }
  50% { transform: translate(0, 10px) rotate(5deg); }
}

@media (prefers-reduced-motion: reduce) {
  #antargfx-footer .antargfx-panda-actor * {
    animation: none !important;
    transition: none !important;
  }
}
`;
    document.head.appendChild(style);
  }

  document.documentElement.classList.add("antargfx-html");
  document.body.classList.add("antargfx-body");

  let main = document.querySelector("main");
  if (!main) {
    main = document.createElement("main");
    while (document.body.firstChild) {
      main.appendChild(document.body.firstChild);
    }
    document.body.appendChild(main);
  }
  main.classList.add("antargfx-main");

  const isHome =
    location.pathname === "/" ||
    location.pathname === "" ||
    location.pathname.endsWith("index.html");

  document.body.insertAdjacentHTML(
    "afterbegin",
    `
<header id="antargfx-header" class="antargfx-header">
  <div class="antargfx-container antargfx-header-content" style="font-family:'Inter', system-ui, sans-serif !important;">
    <a href="https://antargfx.github.io/" class="antargfx-logo">
      <span class="antargfx-logo-text">Antar</span><span class="antargfx-logo-accent">GFX</span>
    </a>

    <nav class="antargfx-nav" id="antargfx-nav">
      <a href="/#home" class="antargfx-nav-link" data-antargfx-section="home">Home</a>
      <a href="/#about" class="antargfx-nav-link" data-antargfx-section="about">About</a>
      <a href="/#projects" class="antargfx-nav-link" data-antargfx-section="projects">Projects</a>

      <div class="antargfx-nav-item antargfx-has-submenu">
        <button type="button" class="antargfx-nav-link antargfx-submenu-toggle" aria-expanded="false">
          <span>Tools</span>
          <svg class="antargfx-dropdown-icon" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        <div class="antargfx-submenu">
          <a href="https://antargfx.github.io/stockmeta">StockMeta</a>
          <a href="https://antargfx.github.io/events.html">Events</a>
          <a href="https://antargfx.github.io/imggen">ImgGen</a>
          <a href="https://antargfx.github.io/vidgen">VidGen</a>
          <a href="https://antargfx.github.io/software.html">Software</a>
          <a href="https://antargfx.github.io/qr-scanner">Online QR Scanner</a>
        </div>
      </div>

      <a href="/#contact" class="antargfx-nav-link" data-antargfx-section="contact">Contact</a>
      <a href="/#contact" class="antargfx-nav-link antargfx-btn antargfx-btn-primary antargfx-btn-cta">Hire Me</a>
    </nav>

    <button type="button" class="antargfx-mobile-menu-btn" id="antargfx-mobile-menu-btn" aria-label="Toggle menu" aria-expanded="false">
      <span class="antargfx-hamburger-box" aria-hidden="true">
        <span class="antargfx-bar antargfx-bar-1"></span>
        <span class="antargfx-bar antargfx-bar-2"></span>
        <span class="antargfx-bar antargfx-bar-3"></span>
      </span>
    </button>
  </div>
</header>
`
  );

  const footer = document.createElement("footer");
  footer.id = "antargfx-footer";
  footer.className = "antargfx-footer";
  footer.innerHTML = `
    <div class="antargfx-footer-content">
      <a href="#home" class="antargfx-footer-logo">
        <span class="antargfx-footer-logo-text">Antar</span><span class="antargfx-footer-logo-accent">GFX</span>
      </a>
      <p class="antargfx-footer-copyright">
        © <span id="antargfx-current-year"></span> Antar Saha. Made with
        <svg class="antargfx-heart-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
      </p>
      <a href="#" class="antargfx-footer-back-to-top">Pixels with purpose.</a>
    </div>
  `;
  document.body.appendChild(footer);

  const yearEl = document.getElementById("antargfx-current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (!isHome) {
    document.body.classList.add("antargfx-has-header-offset");
  }

  const header = document.getElementById("antargfx-header");
  const nav = document.getElementById("antargfx-nav");
  const mobileMenuBtn = document.getElementById("antargfx-mobile-menu-btn");
  const submenuItems = header.querySelectorAll(".antargfx-has-submenu");

  function triggerMenuBtnRipple() {
    mobileMenuBtn.classList.remove("antargfx-ripple");
    void mobileMenuBtn.offsetWidth;
    mobileMenuBtn.classList.add("antargfx-ripple");
  }

  function syncMenuOpenState() {
    const isMenuOpen =
      nav.classList.contains("antargfx-open") ||
      Boolean(header.querySelector(".antargfx-has-submenu.antargfx-open"));
    header.classList.toggle("antargfx-menu-open", isMenuOpen);
  }

  function closeSubmenus() {
    submenuItems.forEach((item) => {
      item.classList.remove("antargfx-open");
      const toggle = item.querySelector(".antargfx-submenu-toggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
    syncMenuOpenState();
  }

  function closeMobileMenu() {
    if (!nav.classList.contains("antargfx-open")) return;
    nav.classList.remove("antargfx-open");
    mobileMenuBtn.classList.remove("antargfx-is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    closeSubmenus();
  }

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle("antargfx-open");
    mobileMenuBtn.classList.toggle("antargfx-is-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    triggerMenuBtnRipple();
    if (!open) closeSubmenus();
    syncMenuOpenState();
  });

  header.querySelectorAll(".antargfx-submenu-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = btn.parentElement;
      const willOpen = !parent.classList.contains("antargfx-open");
      closeSubmenus();
      if (willOpen) {
        parent.classList.add("antargfx-open");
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
    if (!e.target.closest(".antargfx-has-submenu")) {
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
        if (!item.classList.contains("antargfx-open")) return;
        submenuLeaveTimer = setTimeout(() => {
          item.classList.remove("antargfx-open");
          const toggle = item.querySelector(".antargfx-submenu-toggle");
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
      const hasOpenSubmenu = header.querySelector(".antargfx-has-submenu.antargfx-open");
      if (!nav.classList.contains("antargfx-open") && !hasOpenSubmenu) return;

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
      header.classList.remove("antargfx-scrolled-glass");
      header.classList.add("antargfx-scrolled-white");
      return;
    }

    const y = window.scrollY;
    if (y > WHITE_SCROLL_Y) {
      header.classList.remove("antargfx-scrolled-glass");
      header.classList.add("antargfx-scrolled-white");
    } else if (y > GLASS_SCROLL_Y) {
      header.classList.remove("antargfx-scrolled-white");
      header.classList.add("antargfx-scrolled-glass");
    } else {
      header.classList.remove("antargfx-scrolled-glass", "antargfx-scrolled-white");
    }
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  if (isHome) {
    const sections = ["home", "about", "projects", "contact"];
    const allLinks = header.querySelectorAll("[data-antargfx-section]");

    function updateActive(section) {
      allLinks.forEach((link) => {
        link.classList.toggle(
          "antargfx-active",
          link.getAttribute("data-antargfx-section") === section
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

  const pandaStage = document.createElement("div");
  pandaStage.className = "antargfx-panda-stage";
  pandaStage.setAttribute("aria-hidden", "true");
  pandaStage.innerHTML = `<div class="antargfx-panda-actor" data-action="wave" data-emotion="happy" title="Click or double-click me!"><span class="antargfx-panda-bubble"></span><div class="antargfx-panda-pose"><div class="antargfx-panda-flip"><svg class="antargfx-panda-svg" xmlns="http://www.w3.org/2000/svg" viewBox="-15 -45 430 485" aria-hidden="true"><ellipse class="antargfx-panda-shadow" cx="200" cy="414" rx="105" ry="11" fill="#27285c" opacity=".16"/><g class="antargfx-panda-body"><g class="antargfx-panda-rocket"><g transform="translate(92,292) rotate(34) scale(1.22)"><g class="antargfx-panda-smoke"><circle cx="-10" cy="84" r="14" fill="#eef2ff" stroke="#27285c" stroke-width="4"/></g><g class="antargfx-panda-smoke antargfx-panda-d1"><circle cx="10" cy="92" r="11" fill="#e2e8f0" stroke="#27285c" stroke-width="4"/></g><g class="antargfx-panda-smoke antargfx-panda-d2"><circle cx="0" cy="100" r="13" fill="#f8fafc" stroke="#27285c" stroke-width="4"/></g><g class="antargfx-panda-flame"><path d="M-15 44Q-22 76 0 106Q22 76 15 44Z" fill="#ff5a36" stroke="#27285c" stroke-width="5" stroke-linejoin="round"/><path d="M-8 46Q-12 68 0 88Q12 68 8 46Z" fill="#ffd43b"/></g><path d="M-16 32L-34 52L-14 48Z" fill="#ff5a36" stroke="#27285c" stroke-width="5" stroke-linejoin="round"/><path d="M16 32L34 52L14 48Z" fill="#ff5a36" stroke="#27285c" stroke-width="5" stroke-linejoin="round"/><rect x="-14" y="34" width="28" height="14" rx="4" fill="#45466b" stroke="#27285c" stroke-width="5"/><path d="M0-58C20-40 24-12 20 34H-20C-24-12-20-40 0-58Z" fill="#f8fafc" stroke="#27285c" stroke-width="5.5" stroke-linejoin="round"/><path d="M0-58C14-44 19-28 20-16H-20C-19-28-14-44 0-58Z" fill="#ff5a36" stroke="#27285c" stroke-width="5.5" stroke-linejoin="round"/><circle cx="0" cy="4" r="11" fill="#69c9ff" stroke="#27285c" stroke-width="4.5"/><circle cx="-3" cy="1" r="3.5" fill="#fff"/></g></g><g class="antargfx-panda-legL"><clipPath id="antargfx-panda-legLc"><path d="M131 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z"/></clipPath><path d="M131 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-legLc)"><path d="M131 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="#595b83" transform="translate(-7 -8)"/></g><path d="M131 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="159" cy="389" rx="16" ry="11" fill="#ff9fb8"/></g><g class="antargfx-panda-legR"><clipPath id="antargfx-panda-legRc"><path d="M207 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z"/></clipPath><path d="M207 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-legRc)"><path d="M207 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="#595b83" transform="translate(-7 -8)"/></g><path d="M207 374a31 34 0 1 0 62 0a31 34 0 1 0 -62 0Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="241" cy="389" rx="16" ry="11" fill="#ff9fb8"/></g><clipPath id="antargfx-panda-torso"><path d="M150 270C132 305 128 345 140 368C154 390 246 390 260 368C272 345 268 305 250 270Z"/></clipPath><path d="M150 270C132 305 128 345 140 368C154 390 246 390 260 368C272 345 268 305 250 270Z" fill="#dce3f7"/><g clip-path="url(#antargfx-panda-torso)"><path d="M150 270C132 305 128 345 140 368C154 390 246 390 260 368C272 345 268 305 250 270Z" fill="#fff" transform="translate(-9 -11)"/></g><path d="M150 270C132 305 128 345 140 368C154 390 246 390 260 368C272 345 268 305 250 270Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><clipPath id="antargfx-panda-band"><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z"/></clipPath><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-band)"><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="#595b83" transform="translate(-6 -8)"/></g><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><g class="antargfx-panda-arm"><path d="M140.8 288.7A19 19 0 0 1 169.9 312.9L132.7 352.9A16 16 0 1 1 108.2 332.4Z" fill="none" stroke="#27285c" stroke-width="11" stroke-linejoin="round"/></g><g class="antargfx-panda-armR"><g transform="translate(400,0) scale(-1,1)"><path d="M140.8 288.7A19 19 0 0 1 169.9 312.9L132.7 352.9A16 16 0 1 1 108.2 332.4Z" fill="none" stroke="#27285c" stroke-width="11" stroke-linejoin="round"/></g></g><clipPath id="antargfx-panda-band2"><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z"/></clipPath><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-band2)"><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="#595b83" transform="translate(-6 -8)"/></g><path d="M150 270C140 285 134 302 132 318C170 338 230 338 268 318C266 302 260 285 250 270Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><g class="antargfx-panda-arm"><path d="M140.8 288.7A19 19 0 0 1 169.9 312.9L132.7 352.9A16 16 0 1 1 108.2 332.4Z" fill="#595b83"/><path d="M111 340q1 8 9 11M118 334q1 6 7 8" fill="none" stroke="#27285c" stroke-width="3.5" stroke-linecap="round"/></g><g class="antargfx-panda-armR"><g transform="translate(400,0) scale(-1,1)"><path d="M140.8 288.7A19 19 0 0 1 169.9 312.9L132.7 352.9A16 16 0 1 1 108.2 332.4Z" fill="#595b83"/><path d="M111 340q1 8 9 11M118 334q1 6 7 8" fill="none" stroke="#27285c" stroke-width="3.5" stroke-linecap="round"/></g></g><g transform="translate(0,-8)"><g class="antargfx-panda-head"><clipPath id="antargfx-panda-earL"><path d="M64 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z"/></clipPath><path d="M64 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-earL)"><path d="M64 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="#595b83" transform="translate(-7 -8)"/></g><path d="M64 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="108" cy="121" rx="18" ry="19" fill="#45466b"/><clipPath id="antargfx-panda-earR"><path d="M258 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z"/></clipPath><path d="M258 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="#45466b"/><g clip-path="url(#antargfx-panda-earR)"><path d="M258 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="#595b83" transform="translate(-7 -8)"/></g><path d="M258 115a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="292" cy="121" rx="18" ry="19" fill="#45466b"/><clipPath id="antargfx-panda-headc"><path d="M200 90C282 90 336 140 336 200C336 258 282 286 200 286C118 286 64 258 64 200C64 140 118 90 200 90Z"/></clipPath><path d="M200 90C282 90 336 140 336 200C336 258 282 286 200 286C118 286 64 258 64 200C64 140 118 90 200 90Z" fill="#dce3f7"/><g clip-path="url(#antargfx-panda-headc)"><path d="M200 90C282 90 336 140 336 200C336 258 282 286 200 286C118 286 64 258 64 200C64 140 118 90 200 90Z" fill="#fff" transform="translate(-12 -14)"/></g><path d="M200 90C282 90 336 140 336 200C336 258 282 286 200 286C118 286 64 258 64 200C64 140 118 90 200 90Z" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M172 94Q166 66 190 55Q187 68 196 72Q204 52 232 58Q214 66 218 78Q232 76 240 92Q206 86 172 94Z" fill="#fff"/><path d="M172 94Q166 66 190 55Q187 68 196 72Q204 52 232 58Q214 66 218 78Q232 76 240 92" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="152" cy="204" rx="33" ry="42" transform="rotate(36 152 204)" fill="#595b83"/><ellipse cx="248" cy="204" rx="33" ry="42" transform="rotate(-36 248 204)" fill="#595b83"/><g fill="#ff9fb8"><ellipse cx="111" cy="243" rx="19" ry="11"/><ellipse cx="289" cy="243" rx="19" ry="11"/></g><path d="M102 248l7-10M114 249l7-10M280 248l7-10M292 249l7-10" stroke="#f2638c" stroke-width="3.5" stroke-linecap="round"/><g fill="#c5cbe8"><ellipse cx="135" cy="141" rx="9" ry="6" transform="rotate(-35 135 141)"/><ellipse cx="265" cy="141" rx="9" ry="6" transform="rotate(35 265 141)"/></g><g class="antargfx-panda-angry"><ellipse cx="200" cy="130" rx="55" ry="22" fill="#ff5c5c" opacity=".25"/></g><path d="M192 224q8-5 16 0q-2 8-8 8t-8-8Z" fill="#27285c"/><g class="antargfx-panda-happy"><g class="antargfx-panda-blink"><ellipse cx="160" cy="203" rx="19" ry="22" fill="#23245a"/><path d="M146 209Q160 227 174 209Q160 218 146 209Z" fill="#6f74d6"/><circle cx="166" cy="194" r="7.6" fill="#fff"/><circle cx="153" cy="208" r="3.4" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="240" cy="203" rx="19" ry="22" fill="#23245a"/><path d="M226 209Q240 227 254 209Q240 218 226 209Z" fill="#6f74d6"/><circle cx="246" cy="194" r="7.6" fill="#fff"/><circle cx="233" cy="208" r="3.4" fill="#fff"/></g><path d="M187 237Q200 242 213 237Q211 256 200 256Q189 256 187 237Z" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-love"><g transform="translate(160,204) scale(1.2)"><g class="antargfx-panda-pop"><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff4d79" stroke="#27285c" stroke-width="3.5"/></g></g><g transform="translate(240,204) scale(1.2)"><g class="antargfx-panda-pop"><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff4d79" stroke="#27285c" stroke-width="3.5"/></g></g><path d="M184 238q8 11 16 0q8 11 16 0" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-surprised"><g class="antargfx-panda-blink"><ellipse cx="160" cy="201" rx="21" ry="24" fill="#23245a"/><path d="M144 207Q160 227 176 207Q160 218 144 207Z" fill="#6f74d6"/><circle cx="166" cy="192" r="8.4" fill="#fff"/><circle cx="153" cy="206" r="3.8" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="240" cy="201" rx="21" ry="24" fill="#23245a"/><path d="M224 207Q240 227 256 207Q240 218 224 207Z" fill="#6f74d6"/><circle cx="246" cy="192" r="8.4" fill="#fff"/><circle cx="233" cy="206" r="3.8" fill="#fff"/></g><ellipse cx="200" cy="248" rx="9" ry="12" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M142 156q15-11 30-4M258 156q-15-11-30-4" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-sad"><g class="antargfx-panda-blink"><ellipse cx="160" cy="207" rx="18" ry="21" fill="#23245a"/><path d="M147 213Q160 230 173 213Q160 221 147 213Z" fill="#6f74d6"/><circle cx="166" cy="198" r="7.2" fill="#fff"/><circle cx="153" cy="212" r="3.2" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="240" cy="207" rx="18" ry="21" fill="#23245a"/><path d="M227 213Q240 230 253 213Q240 221 227 213Z" fill="#6f74d6"/><circle cx="246" cy="198" r="7.2" fill="#fff"/><circle cx="233" cy="212" r="3.2" fill="#fff"/></g><path d="M140 172q18-2 32-14M260 172q-18-2-32-14M187 251q13-13 26 0" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><g class="antargfx-panda-drop"><path d="M145 224q-11 16 0 21q11-5 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g><g class="antargfx-panda-drop antargfx-panda-d1"><path d="M255 224q-11 16 0 21q11-5 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-angry"><g class="antargfx-panda-blink"><ellipse cx="160" cy="207" rx="16" ry="19" fill="#23245a"/><path d="M149 213Q160 228 171 213Q160 219 149 213Z" fill="#6f74d6"/><circle cx="166" cy="198" r="6.4" fill="#fff"/><circle cx="153" cy="212" r="2.9" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="240" cy="207" rx="16" ry="19" fill="#23245a"/><path d="M229 213Q240 228 251 213Q240 219 229 213Z" fill="#6f74d6"/><circle cx="246" cy="198" r="6.4" fill="#fff"/><circle cx="233" cy="212" r="2.9" fill="#fff"/></g><path d="M136 165l40 18M264 165l-40 18" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M186 253Q200 230 214 253Z" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-sleepy"><path d="M144 205q16 13 32 0M224 205q16 13 32 0" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><ellipse class="antargfx-panda-pop" cx="200" cy="246" rx="6" ry="7" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-wink"><g class="antargfx-panda-blink"><ellipse cx="160" cy="203" rx="19" ry="22" fill="#23245a"/><path d="M146 209Q160 227 174 209Q160 218 146 209Z" fill="#6f74d6"/><circle cx="166" cy="194" r="7.6" fill="#fff"/><circle cx="153" cy="208" r="3.4" fill="#fff"/></g><path d="M224 206q16-14 32 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M184 238q8 10 16 0q8 10 16 0" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M195 244q5 14 10 0Z" fill="#ff7aa2" stroke="#27285c" stroke-width="4" stroke-linejoin="round"/></g><g class="antargfx-panda-cool"><path d="M78 191L118 193M282 193L322 191M190 194Q200 187 210 194" fill="none" stroke="#27285c" stroke-width="10" stroke-linecap="round"/><path d="M78 191L118 193M282 193L322 191M190 194Q200 187 210 194" fill="none" stroke="#ff6b35" stroke-width="5" stroke-linecap="round"/><rect x="118" y="177" width="72" height="47" rx="16" fill="#141530" stroke="#27285c" stroke-width="9"/><rect x="210" y="177" width="72" height="47" rx="16" fill="#141530" stroke="#27285c" stroke-width="9"/><rect x="118" y="177" width="72" height="47" rx="16" fill="#141530" stroke="#ff6b35" stroke-width="4.5"/><rect x="210" y="177" width="72" height="47" rx="16" fill="#141530" stroke="#ff6b35" stroke-width="4.5"/><path d="M132 212l18-24M148 214l14-18M224 212l18-24M240 214l14-18" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".75"/><path d="M187 244q14 9 27-5" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round"/></g><g class="antargfx-panda-laugh"><path d="M144 207q16-16 32 0M224 207q16-16 32 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M182 234Q200 241 218 234Q216 262 200 262Q184 262 182 234Z" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M190 252q10-8 20 0q-10 9-20 0Z" fill="#ff7aa2"/></g><g class="antargfx-panda-confused"><g class="antargfx-panda-blink"><ellipse cx="160" cy="202" rx="20" ry="23" fill="#23245a"/><path d="M145 208Q160 226 175 208Q160 217 145 208Z" fill="#6f74d6"/><circle cx="166" cy="193" r="7.8" fill="#fff"/><circle cx="153" cy="207" r="3.4" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="240" cy="205" rx="16" ry="17" fill="#23245a"/><path d="M229 210Q240 222 251 210Q240 216 229 210Z" fill="#6f74d6"/><circle cx="245" cy="198" r="6" fill="#fff"/><circle cx="235" cy="209" r="2.6" fill="#fff"/></g><path d="M142 158q16-10 30-2M226 168q16 4 30-6" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round"/><path d="M186 246q7-7 14 0t14 0" fill="none" stroke="#27285c" stroke-width="5.5" stroke-linecap="round"/></g><g class="antargfx-panda-starry"><ellipse cx="160" cy="203" rx="19" ry="22" fill="#23245a"/><ellipse cx="240" cy="203" rx="19" ry="22" fill="#23245a"/><g transform="translate(160,203)"><path class="antargfx-panda-pop" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ffd43b"/></g><g transform="translate(240,203)"><path class="antargfx-panda-pop antargfx-panda-d1" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ffd43b"/></g><circle cx="151" cy="191" r="3.2" fill="#fff"/><circle cx="231" cy="191" r="3.2" fill="#fff"/><path d="M185 236Q200 242 215 236Q213 258 200 258Q187 258 185 236Z" fill="#8a2d4a" stroke="#27285c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-shy"><g class="antargfx-panda-blink"><ellipse cx="165" cy="205" rx="17" ry="20" fill="#23245a"/><path d="M153 211Q165 225 177 211Q165 218 153 211Z" fill="#6f74d6"/><circle cx="171" cy="197" r="6.8" fill="#fff"/><circle cx="159" cy="210" r="3" fill="#fff"/></g><g class="antargfx-panda-blink"><ellipse cx="245" cy="205" rx="17" ry="20" fill="#23245a"/><path d="M233 211Q245 225 257 211Q245 218 233 211Z" fill="#6f74d6"/><circle cx="251" cy="197" r="6.8" fill="#fff"/><circle cx="239" cy="210" r="3" fill="#fff"/></g><ellipse cx="111" cy="243" rx="23" ry="13" fill="#ff7aa2" opacity=".45"/><ellipse cx="289" cy="243" rx="23" ry="13" fill="#ff7aa2" opacity=".45"/><path d="M190 242q5 7 10 0q5 7 10 0" fill="none" stroke="#27285c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="antargfx-panda-dizzy"><ellipse cx="160" cy="203" rx="19" ry="22" fill="#23245a"/><ellipse cx="240" cy="203" rx="19" ry="22" fill="#23245a"/><g transform="translate(160,203)"><path d="M0 0a3 3 0 1 1 5 2a7 7 0 1 1-11-3a11 11 0 1 1 18 4" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g><g transform="translate(240,203)"><path d="M0 0a3 3 0 1 1 5 2a7 7 0 1 1-11-3a11 11 0 1 1 18 4" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g><ellipse cx="200" cy="246" rx="7" ry="9" fill="#8a2d4a" stroke="#27285c" stroke-width="5"/></g></g></g></g><g class="antargfx-panda-happy"><g transform="translate(62,120)"><path class="antargfx-panda-pop" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ffd43b" stroke="#27285c" stroke-width="3"/></g><g transform="translate(345,92)"><path class="antargfx-panda-pop antargfx-panda-d1" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ffd43b" stroke="#27285c" stroke-width="3"/></g><g transform="translate(72,260)"><path class="antargfx-panda-pop antargfx-panda-d2" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ffd43b" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-love"><g class="antargfx-panda-rise"><g transform="translate(65,160) scale(1.3)"><g class=""><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff4d79" stroke="#27285c" stroke-width="3.5"/></g></g></g><g class="antargfx-panda-rise antargfx-panda-d1"><g transform="translate(340,130) scale(1.1)"><g class=""><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff4d79" stroke="#27285c" stroke-width="3.5"/></g></g></g><g class="antargfx-panda-rise antargfx-panda-d2"><g transform="translate(78,80) scale(0.9)"><g class=""><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff4d79" stroke="#27285c" stroke-width="3.5"/></g></g></g></g><g class="antargfx-panda-surprised"><g class="antargfx-panda-pop"><path d="M70 66l8 46M346 66l-8 46" fill="none" stroke="#ff8c1a" stroke-width="13" stroke-linecap="round"/><circle cx="81" cy="134" r="7" fill="#ff8c1a"/><circle cx="335" cy="134" r="7" fill="#ff8c1a"/></g></g><g class="antargfx-panda-sad"><g fill="#aab4c8" stroke="#27285c" stroke-width="4"><path d="M38 80a20 20 0 0 1 12-36a28 28 0 0 1 50 2a18 18 0 0 1 2 34Z"/></g><g class="antargfx-panda-drop"><path d="M50 86q-11 16 0 21q11-5 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g><g class="antargfx-panda-drop antargfx-panda-d1"><path d="M72 90q-11 16 0 21q11-5 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g><g class="antargfx-panda-drop"><path d="M94 86q-11 16 0 21q11-5 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-angry"><g transform="translate(78,88)"><path class="antargfx-panda-pop" d="M-20-7q13 0 13-13M7-20q0 13 13 13M20 7q-13 0-13 13M-7 20q0-13-13-13" fill="none" stroke="#f03e3e" stroke-width="8" stroke-linecap="round"/></g><g transform="translate(335,80)"><path class="antargfx-panda-pop" d="M-20-7q13 0 13-13M7-20q0 13 13 13M20 7q-13 0-13 13M-7 20q0-13-13-13" fill="none" stroke="#f03e3e" stroke-width="8" stroke-linecap="round"/></g></g><g class="antargfx-panda-sleepy"><g transform="translate(305,105) scale(0.8)"><g class="antargfx-panda-rise"><path d="M-9-10H9L-9 10H9" fill="none" stroke="#6c7ae0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(332,78) scale(1.1)"><g class="antargfx-panda-rise antargfx-panda-d1"><path d="M-9-10H9L-9 10H9" fill="none" stroke="#6c7ae0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(362,48) scale(1.4)"><g class="antargfx-panda-rise antargfx-panda-d2"><path d="M-9-10H9L-9 10H9" fill="none" stroke="#6c7ae0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g></g><g class="antargfx-panda-wink"><g class="antargfx-panda-rise"><g transform="translate(334,112)"><path d="M-8 14a7 6 0 1 0 0-12a7 6 0 1 0 0 12ZM-1 8V-18L15-24V2M15 8a7 6 0 1 0 0-12a7 6 0 1 0 0 12Z" fill="#ff6b9d" stroke="#27285c" stroke-width="3.5" stroke-linejoin="round"/></g></g><g transform="translate(68,124)"><path class="antargfx-panda-pop" d="M0-14Q3-3 14 0Q3 3 0 14Q-3 3-14 0Q-3-3 0-14Z" fill="#ffd43b" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-cool"><g transform="translate(342,102)"><path class="antargfx-panda-pop" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ff8c1a" stroke="#27285c" stroke-width="3"/></g><g transform="translate(64,132)"><path class="antargfx-panda-pop antargfx-panda-d1" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-laugh"><g class="antargfx-panda-pop"><path d="M58 122l-16-12M54 144l-18 0M342 122l16-12M346 144l18 0" fill="none" stroke="#ff8c1a" stroke-width="7" stroke-linecap="round"/></g><g class="antargfx-panda-drop"><path d="M126 218q-10 14 0 19q10-5 0-19Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g><g class="antargfx-panda-drop antargfx-panda-d1"><path d="M274 218q-10 14 0 19q10-5 0-19Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-confused"><g class="antargfx-panda-pop" transform="translate(336,92)"><path d="M-10-12a12 12 0 1 1 20 9c-4 3-8 6-8 12" fill="none" stroke="#ff8c1a" stroke-width="8" stroke-linecap="round"/><circle cx="2" cy="22" r="5" fill="#ff8c1a"/></g><g class="antargfx-panda-pop antargfx-panda-d1" transform="translate(68,108) scale(0.75)"><path d="M-10-12a12 12 0 1 1 20 9c-4 3-8 6-8 12" fill="none" stroke="#6c7ae0" stroke-width="8" stroke-linecap="round"/><circle cx="2" cy="22" r="5" fill="#6c7ae0"/></g></g><g class="antargfx-panda-starry"><g transform="translate(60,104)"><path class="antargfx-panda-pop" d="M0-18Q4-4 18 0Q4 4 0 18Q-4 4-18 0Q-4-4 0-18Z" fill="#ffd43b" stroke="#27285c" stroke-width="3.2"/></g><g transform="translate(348,88)"><path class="antargfx-panda-pop antargfx-panda-d1" d="M0-16Q3-3 16 0Q3 3 0 16Q-3 3-16 0Q-3-3 0-16Z" fill="#ff8c1a" stroke="#27285c" stroke-width="3"/></g><g transform="translate(332,248)"><path class="antargfx-panda-pop antargfx-panda-d2" d="M0-13Q3-3 13 0Q3 3 0 13Q-3 3-13 0Q-3-3 0-13Z" fill="#ffd43b" stroke="#27285c" stroke-width="3"/></g></g><g class="antargfx-panda-shy"><g class="antargfx-panda-drop"><path d="M312 122q-10 15 0 21q10-6 0-21Z" fill="#69c9ff" stroke="#27285c" stroke-width="3"/></g><g class="antargfx-panda-rise"><g transform="translate(68,148) scale(0.85)"><path d="M0 12C-22-2-18-22-7-20Q-2-19 0-13Q2-19 7-20C18-22 22-2 0 12Z" fill="#ff9fb8" stroke="#27285c" stroke-width="3.5"/></g></g></g><g class="antargfx-panda-dizzy"><ellipse cx="200" cy="40" rx="56" ry="12" fill="none" stroke="#6c7ae0" stroke-width="3.5" stroke-dasharray="8 8"/><g transform="translate(148,38)"><path class="antargfx-panda-pop" d="M0-11Q2-2 11 0Q2 2 0 11Q-2 2-11 0Q-2-2 0-11Z" fill="#ffd43b" stroke="#27285c" stroke-width="2.5"/></g><g transform="translate(252,42)"><path class="antargfx-panda-pop antargfx-panda-d1" d="M0-11Q2-2 11 0Q2 2 0 11Q-2 2-11 0Q-2-2 0-11Z" fill="#ffd43b" stroke="#27285c" stroke-width="2.5"/></g></g></svg></div></div></div>`;
  footer.insertBefore(pandaStage, footer.firstChild);

  const pandaActor = pandaStage.querySelector(".antargfx-panda-actor");
  const pandaBubble = pandaStage.querySelector(".antargfx-panda-bubble");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pandaEmotions = ["happy", "love", "surprised", "sad", "angry", "sleepy", "wink", "cool", "laugh", "confused", "starry", "shy", "dizzy"];
  const clickReactions = [
    { action: "fly", emotion: "starry", duration: 0, text: "Liftoff!" },
    { action: "dance", emotion: "cool", duration: 3.0, text: "Groovy!" },
    { action: "wave", emotion: "wink", duration: 2.6, text: "Hi there!" },
    { action: "spin", emotion: "dizzy", duration: 1.7, text: "Wheee!" },
    { action: "sit", emotion: "shy", duration: 3.2, text: "Hehe..." },
    { action: "idle", emotion: "laugh", duration: 2.6, text: "Haha!" },
    { action: "jump", emotion: "surprised", duration: 2.1, text: "Whoa!" },
    { action: "idle", emotion: "confused", duration: 2.8, text: "Hmm?" },
    { action: "idle", emotion: "angry", duration: 2.4, text: "Hmph!" },
    { action: "nap", emotion: "sleepy", duration: 4.0, text: "Zzz..." },
    { action: "hide", emotion: "happy", duration: 1.5, text: "" },
    { action: "idle", emotion: "sad", duration: 2.8, text: "Aww..." }
  ];

  if (pandaActor) {
    let stageWidth = pandaStage.clientWidth || window.innerWidth;
    let actorWidth = pandaActor.offsetWidth || 78;
    let bubbleTimer = null;

    function showBubble(msg, ms) {
      if (!pandaBubble || !msg) return;
      pandaBubble.textContent = msg;
      pandaBubble.classList.add("antargfx-panda-bubble-show");
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        pandaBubble.classList.remove("antargfx-panda-bubble-show");
      }, ms || 1900);
    }

    function getBounds() {
      stageWidth = pandaStage.clientWidth || window.innerWidth;
      actorWidth = pandaActor.offsetWidth || 78;
      const edgeBleed = Math.round(actorWidth * 0.12);
      const minX = -edgeBleed;
      const maxX = Math.max(minX, stageWidth - actorWidth + edgeBleed);
      return { minX, maxX };
    }

    let bounds = getBounds();
    let currentX = Math.min(bounds.maxX, Math.max(bounds.minX, bounds.minX + (bounds.maxX - bounds.minX) * 0.1));
    let currentY = 0;
    let currentVx = 0;
    let startX = currentX;
    let targetX = currentX;
    let flightPhase = 0;
    let action = "wave";
    let emotion = "happy";
    let modeTimer = 1.8;
    let clickIdx = 0;
    let isHovered = false;
    let savedBeforeHover = null;
    let lastCursorChase = 0;
    let lastTime = performance.now();

    function applyState(nextAction, nextEmotion) {
      action = nextAction;
      emotion = nextEmotion;
      if (nextEmotion === "sleepy" || nextEmotion === "confused" || nextAction === "wave" || nextAction === "nap" || nextAction === "sit" || nextAction === "dance" || nextAction === "spin") {
        pandaActor.classList.remove("antargfx-panda-facing-left");
      }
      pandaActor.setAttribute("data-action", nextAction);
      pandaActor.setAttribute("data-emotion", nextEmotion);
    }

    function renderPanda() {
      pandaActor.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0px)`;
    }

    function randomTargetX(preferFar) {
      bounds = getBounds();
      const span = bounds.maxX - bounds.minX;
      if (span <= 24) return currentX;
      if (preferFar || Math.random() < 0.45) {
        const goRight = currentX < bounds.minX + span * 0.5;
        return goRight
          ? bounds.minX + span * (0.76 + Math.random() * 0.24)
          : bounds.minX + span * (Math.random() * 0.24);
      }
      let candidate = bounds.minX + Math.random() * span;
      if (Math.abs(candidate - currentX) < Math.min(180, span * 0.35)) {
        candidate = currentX < bounds.minX + span * 0.5
          ? bounds.minX + span * (0.62 + Math.random() * 0.38)
          : bounds.minX + span * (Math.random() * 0.38);
      }
      return Math.min(bounds.maxX, Math.max(bounds.minX, candidate));
    }

    function startTravel(mode, customTargetX) {
      bounds = getBounds();
      if (bounds.maxX - bounds.minX <= 24) {
        pickStationaryBehavior();
        return;
      }
      startX = currentX;
      targetX = typeof customTargetX === "number"
        ? Math.min(bounds.maxX, Math.max(bounds.minX, customTargetX))
        : randomTargetX(mode === "fly");
      flightPhase = 0;
      pandaActor.classList.toggle("antargfx-panda-facing-left", targetX < currentX);
      if (mode === "fly") {
        const flyEmos = ["starry", "cool", "happy", "laugh"];
        applyState("fly", flyEmos[Math.floor(Math.random() * flyEmos.length)]);
        if (Math.random() < 0.65) showBubble("Zoom!", 1600);
      } else if (mode === "run") {
        const runEmos = ["happy", "surprised", "laugh", "starry"];
        applyState("run", runEmos[Math.floor(Math.random() * runEmos.length)]);
      } else {
        const walkEmos = ["happy", "love", "wink", "cool"];
        applyState("walk", walkEmos[Math.floor(Math.random() * walkEmos.length)]);
      }
    }

    function pickStationaryBehavior() {
      currentVx = 0;
      const roll = Math.random();
      if (roll < 0.16) {
        const sitEmos = ["happy", "love", "wink", "cool", "shy"];
        applyState("sit", sitEmos[Math.floor(Math.random() * sitEmos.length)]);
        modeTimer = 3.4 + Math.random() * 1.8;
      } else if (roll < 0.28) {
        applyState("hide", "happy");
        modeTimer = 1.4 + Math.random() * 1.1;
      } else if (roll < 0.38) {
        applyState("nap", "sleepy");
        if (Math.random() < 0.5) showBubble("Zzz...", 2000);
        modeTimer = 4.2 + Math.random() * 1.6;
      } else if (roll < 0.50) {
        const waveEmos = ["happy", "love", "wink", "laugh"];
        applyState("wave", waveEmos[Math.floor(Math.random() * waveEmos.length)]);
        if (Math.random() < 0.45) showBubble("Hi!", 1600);
        modeTimer = 2.5 + Math.random() * 1.1;
      } else if (roll < 0.62) {
        const danceEmos = ["cool", "laugh", "wink", "happy"];
        applyState("dance", danceEmos[Math.floor(Math.random() * danceEmos.length)]);
        if (Math.random() < 0.45) showBubble("Vibing!", 1700);
        modeTimer = 2.8 + Math.random() * 1.0;
      } else if (roll < 0.72) {
        applyState("spin", "starry");
        modeTimer = 1.65;
      } else if (roll < 0.82) {
        const jumpEmos = ["surprised", "starry", "laugh", "happy"];
        applyState("jump", jumpEmos[Math.floor(Math.random() * jumpEmos.length)]);
        modeTimer = 2.0 + Math.random() * 0.8;
      } else {
        const emo = pandaEmotions[Math.floor(Math.random() * pandaEmotions.length)];
        applyState("idle", emo);
        modeTimer = emo === "sleepy" ? 4.0 : 2.7 + Math.random() * 1.3;
      }
    }

    function advanceState() {
      if (action === "hide") {
        if (Math.random() < 0.72) {
          currentX = randomTargetX(false);
          renderPanda();
        }
        const peekEmos = ["happy", "surprised", "wink", "confused", "shy"];
        applyState("peek", peekEmos[Math.floor(Math.random() * peekEmos.length)]);
        if (Math.random() < 0.6) showBubble("Peek-a-boo!", 1700);
        modeTimer = 2.0 + Math.random() * 1.2;
        return;
      }

      if (action === "spin") {
        applyState("idle", Math.random() < 0.6 ? "dizzy" : "laugh");
        modeTimer = 2.2;
        return;
      }

      if (action === "peek") {
        const r = Math.random();
        if (r < 0.32) {
          startTravel("fly");
        } else if (r < 0.6) {
          applyState("jump", "surprised");
          modeTimer = 1.8;
        } else {
          startTravel(Math.random() < 0.3 ? "run" : "walk");
        }
        return;
      }

      const moveRoll = Math.random();
      if (moveRoll < 0.25) {
        startTravel("fly");
      } else if (moveRoll < 0.41) {
        startTravel("run");
      } else if (moveRoll < 0.75) {
        startTravel("walk");
      } else {
        pickStationaryBehavior();
      }
    }

    pandaActor.addEventListener("click", (e) => {
      e.stopPropagation();
      savedBeforeHover = null;
      if (action === "peek") {
        applyState("jump", "surprised");
        showBubble("Found me!", 1600);
        modeTimer = 2.0;
        return;
      }
      const next = clickReactions[clickIdx % clickReactions.length];
      clickIdx += 1;
      if (next.action === "fly") {
        startTravel("fly");
        applyState("fly", next.emotion);
        showBubble(next.text, 1700);
        return;
      }
      currentY = 0;
      renderPanda();
      applyState(next.action, next.emotion);
      if (next.text) showBubble(next.text, 1700);
      modeTimer = next.duration;
    });

    pandaActor.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      savedBeforeHover = null;
      startTravel("fly");
      applyState("fly", "starry");
      showBubble("Blast off!", 1800);
    });

    if (supportsHover) {
      pandaActor.addEventListener("mouseenter", () => {
        isHovered = true;
        if (action === "walk" || action === "run") {
          savedBeforeHover = { action, emotion };
          applyState("wave", "love");
          showBubble("Hi!", 1400);
        } else if (action === "peek") {
          savedBeforeHover = { action, emotion };
          applyState("peek", "wink");
          showBubble("Boo!", 1400);
        }
      });

      pandaActor.addEventListener("mouseleave", () => {
        isHovered = false;
        if (savedBeforeHover) {
          applyState(savedBeforeHover.action, savedBeforeHover.emotion);
          savedBeforeHover = null;
        }
      });

      footer.addEventListener("mousemove", (e) => {
        const now = performance.now();
        if (isHovered || now - lastCursorChase < 4500) return;
        if (action === "hide" || action === "fly" || action === "nap") return;
        const rect = pandaStage.getBoundingClientRect();
        const cursorX = e.clientX - rect.left - actorWidth * 0.5;
        if (Math.abs(cursorX - currentX) > 120) {
          lastCursorChase = now;
          startTravel("walk", cursorX);
        }
      }, { passive: true });
    }

    window.addEventListener("resize", () => {
      bounds = getBounds();
      currentX = Math.min(bounds.maxX, Math.max(bounds.minX, currentX));
      targetX = Math.min(bounds.maxX, Math.max(bounds.minX, targetX));
      renderPanda();
    }, { passive: true });

    renderPanda();

    if (!prefersReducedMotion) {
      function stepPanda(now) {
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        if (!document.hidden && !isHovered) {
          if (action === "walk" || action === "run" || action === "fly") {
            const baseSpeed = stageWidth < 768 ? 64 : 84;
            const maxSpeed = action === "fly" ? baseSpeed * 2.15 : action === "run" ? baseSpeed * 1.75 : baseSpeed;
            const diff = targetX - currentX;
            const dist = Math.abs(diff);
            const totalDist = Math.max(1, Math.abs(targetX - startX));
            const progress = Math.min(1, Math.max(0, 1 - dist / totalDist));

            const slowRadius = action === "fly" ? 95 : 54;
            const desiredSpeed = dist < slowRadius ? Math.max(24, maxSpeed * (dist / slowRadius)) : maxSpeed;
            const desiredVx = Math.sign(diff) * desiredSpeed;
            const accel = Math.min(1, dt * 6.5);
            currentVx += (desiredVx - currentVx) * accel;

            if (action === "fly") {
              flightPhase += dt * 5.2;
              const liftEnvelope = Math.sin(progress * Math.PI);
              const maxLift = stageWidth < 768 ? 44 : 58;
              const targetY = -liftEnvelope * maxLift + Math.sin(flightPhase) * 5 * liftEnvelope;
              currentY += (targetY - currentY) * Math.min(1, dt * 8);
            } else if (Math.abs(currentY) > 0.2) {
              currentY += (0 - currentY) * Math.min(1, dt * 10);
            } else {
              currentY = 0;
            }

            if (dist <= Math.max(3, Math.abs(currentVx) * dt)) {
              currentX = targetX;
              currentY = 0;
              currentVx = 0;
              renderPanda();
              if (action === "fly") {
                const landEmos = ["cool", "starry", "happy"];
                applyState("idle", landEmos[Math.floor(Math.random() * landEmos.length)]);
                modeTimer = 2.4 + Math.random() * 1.0;
              } else {
                pickStationaryBehavior();
              }
            } else {
              currentX += currentVx * dt;
              renderPanda();
            }
          } else {
            if (Math.abs(currentY) > 0.2) {
              currentY += (0 - currentY) * Math.min(1, dt * 10);
              renderPanda();
            } else if (currentY !== 0) {
              currentY = 0;
              renderPanda();
            }
            modeTimer -= dt;
            if (modeTimer <= 0) {
              advanceState();
            }
          }
        }

        requestAnimationFrame(stepPanda);
      }

      requestAnimationFrame(stepPanda);
    }
  }

});
