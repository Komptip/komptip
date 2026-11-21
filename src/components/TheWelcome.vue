<script setup>
import portrait from '../assets/photo.webp'
</script>

<template>
  <section id="intro" class="hero" aria-labelledby="hero-heading">
    <img
      class="hero-photo"
      :src="portrait"
      alt="Andrii Bondarenko with his bicycle"
      width="640"
      height="640"
      fetchpriority="high"
    />

    <div class="hero-content">
      <h1 id="hero-heading">Hey! I'm Andrii Bondarenko</h1>
      <p>Full-stack web developer with 7+ years of experience.</p>

      <nav class="hero-actions" aria-label="Explore my portfolio">
        <a href="#stack">My stack</a>
        <a href="#expirience">My experience</a>
        <a href="#contacts" class="contact-link">Contact me</a>
      </nav>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@font-face {
  font-family: 'Geist';
  src: url('../assets/fonts/geist-latin.woff2') format('woff2');
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}

.hero {
  font-family: 'Geist', sans-serif;
  display: grid;
  grid-template-columns: min(40%, 27rem) minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.5rem, 3vw, 3rem);
  min-height: 100vh;
  min-height: 100dvh;
  padding: 7rem 0 5rem;
}

.hero-photo {
  display: block;
  width: 100%;
  max-width: 27rem;
  height: auto;
  border-radius: 1.5rem;
}

.hero-content {
  min-width: 0;
}

h1 {
  margin: 0;
  color: #f5f6f8;
  font-size: clamp(2rem, 3.4vw, 3.25rem);
  font-weight: 400;
  line-height: 1.22;
  letter-spacing: -0.035em;
}

p {
  margin-top: 1.25rem;
  color: #c4c9d2;
  font-size: 1.125rem;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 3rem;
    padding: 0.75rem 1.125rem;
    border-radius: 0.5rem;
    color: #eef0f4;
    background: #343c4b;
    font-size: 0.9375rem;
    font-weight: 500;
    line-height: 1.4;
    white-space: nowrap;
    transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;

    &:hover {
      background: #434d5e;
    }

    &:focus-visible {
      outline: 2px solid #e4e8f0;
      outline-offset: 4px;
    }
  }

  .contact-link {
    color: #242a38;
    background: #e9edf3;

    &:hover {
      background: #ffffff;
    }
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .hero-actions a:hover {
    transform: translateY(-2px);
  }

  .hero-actions a:active {
    transform: translateY(0);
  }
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    align-content: center;
    padding: 5rem 0 4rem;
  }

  .hero-photo {
    justify-self: center;
    max-width: 20rem;
  }

  .hero-content {
    text-align: center;
  }

  h1 {
    font-size: clamp(1.6rem, 7.5vw, 2.5rem);
  }

  p {
    margin-top: 1rem;
    font-size: 1rem;
  }

  .hero-actions {
    justify-content: center;
    margin-top: 1.5rem;
  }
}

@media (max-width: 480px) {
  .hero-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.625rem;

    a {
      padding: 0.75rem;
      font-size: 0.875rem;
    }

    .contact-link {
      grid-column: 1 / -1;
    }
  }
}
</style>
