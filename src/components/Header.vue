<script setup>
import 'primeicons/primeicons.css'
</script>

<template>
  <header class="site-header">
    <a class="mobile-home" href="#intro" aria-label="Back to introduction">Andrii B.</a>

    <nav aria-label="Header navigation">
      <a href="#faq" class="faq-link">
        FAQ <i class="pi pi-question-circle" aria-hidden="true"></i>
      </a>
      <a href="#contacts" class="contact-link">
        <span>Contact<span class="desktop-only"> me</span></span>
        <i class="pi pi-phone" aria-hidden="true"></i>
      </a>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.site-header {
  position: absolute;
  inset: 0 0 auto;
  z-index: 20;
  display: flex;
  justify-content: flex-end;
  width: 100%;
  height: 5rem;
}

nav {
  display: flex;
  gap: 1.5rem;
}

a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  color: white;
  font-size: 1.3rem;
  white-space: nowrap;
  transition: color 160ms ease, background-color 160ms ease;

  &:focus-visible {
    outline: 2px solid #c7d2fe;
    outline-offset: 3px;
  }
}

.mobile-home { display: none; }

@media (max-width: 760px) {
  :global(html) {
    scroll-padding-top: calc(4.5rem + env(safe-area-inset-top, 0px));
  }

  .site-header {
    position: fixed;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    height: calc(4rem + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px) max(1rem, env(safe-area-inset-right, 0px)) 0 max(1rem, env(safe-area-inset-left, 0px));
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(36, 42, 56, 0.94);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    font-family: 'Geist', sans-serif;
  }

  nav {
    align-items: center;
    gap: 0.375rem;
  }

  a {
    min-height: 2.75rem;
    padding: 0.625rem 0.75rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25;

    i { font-size: 0.875rem; }
  }

  .mobile-home {
    display: inline-flex;
    justify-content: flex-start;
    padding-inline: 0;
    color: #f5f6f8;
    font-size: 1rem;
    letter-spacing: -0.025em;
  }

  .faq-link {
    color: #c4cbd6;

    &:hover { background: rgba(255, 255, 255, 0.06); color: white; }
  }

  .contact-link {
    color: #242a38;
    background: #e9edf3;

    &:hover { background: white; }
  }

  .desktop-only { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  a { transition: none; }
}
</style>
