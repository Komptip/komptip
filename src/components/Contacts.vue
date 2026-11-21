<script setup>
import DocumentationIcon from './icons/IconDocumentation.vue'
import ToolingIcon from './icons/IconTooling.vue'
import EcosystemIcon from './icons/IconEcosystem.vue'
import CommunityIcon from './icons/IconCommunity.vue'
import SupportIcon from './icons/IconSupport.vue'
import Carousel from 'primevue/carousel';
</script>

<template>
  <section id="contacts">
    <p class="primary">Contacts</p>
    <div class="tiles">
      <div class="tile vertical">
        <div class="tile" style="flex: 7;">
          <a class="tile black filled" href="https://github.com/Komptip" target="_blank">
            <img src="/src/assets/github.svg" alt="">My Github
          </a>
            <div class="tile vertical">
            <a class="tile white filled contact-link" href="tel:+48-501-415-402" aria-label="Phone: +48 501 415 402">
              <span class="contact-text" aria-hidden="true">
                <span class="contact-label">Phone</span>
                <span class="contact-value">+48 501 415 402</span>
              </span>
            </a>
            <div class="tile" style="flex: 1;">
              <a class="tile white filled" href="https://www.linkedin.com/in/komptip/" target="_blank">
                <img src="/src/assets/linkedin.svg" width="50">LinkedIn
              </a>
            </div>
          </div>
        </div>
        <a class="tile black filled contact-link" href="mailto:komptip@gmail.com" aria-label="Email: komptip@gmail.com">
          <span class="contact-text" aria-hidden="true">
            <span class="contact-label">Email</span>
            <span class="contact-value">komptip@gmail.com</span>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
<script>
  export default {
    data() {
      return {
        toggled: {
          phone: false,
          email: false
        }
      }
    }
  };
</script>

<style lang="scss" scoped>
  section {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  p.primary {
    font-size: 3rem;
    text-align: center;
  }

  .tiles {
    display: flex;
    height: 600px;
  }

  .tile {
    display: flex;
    flex-grow: 1;

    gap: 2rem;

    transition: 0.6s;

    position: relative;

    &.filled {
      justify-content: center;
      align-items: center;
      cursor: pointer;

      font-size: 3rem;
    }

    &.vertical {
      flex-direction: column;
    }

    &.black {
      background-color: black;
      color: white;
    }

    &.white {
      background-color: white;
      color: black;
    }

    &.filled:not(.contact-link):hover {
      filter: invert(1);
    }

  }

  .tile.contact-link {
    min-width: 0;
    font-size: clamp(1.375rem, 4.5vw, 3rem);
    transition: background-color 220ms ease, color 220ms ease;

    &.black:is(:hover, :focus-visible) {
      background-color: white;
      color: black;
    }

    &.white:is(:hover, :focus-visible) {
      background-color: black;
      color: white;
    }

    &:focus-visible {
      outline: 2px solid #818cf8;
      outline-offset: 4px;
    }

    &:is(:hover, :focus-visible) {
      .contact-label { transform: translateY(-110%); }
      .contact-value { transform: translateY(0); }
    }
  }

  .contact-text {
    display: grid;
    overflow: hidden;
    padding-inline: 0.125em;
    line-height: 1.35;
    text-align: center;
    white-space: nowrap;

    > span {
      grid-area: 1 / 1;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  .contact-value { transform: translateY(110%); }

  @media (hover: none) {
    .contact-label { transform: translateY(-110%); }
    .contact-value { transform: translateY(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .tile.contact-link, .contact-text > span { transition: none; }
  }

  @media screen and (max-width: 1300px){
    .tiles {    
      height: auto;
    }

    .tile {
      flex-direction: column;

      &.filled {
        padding-top: 3rem;
        padding-bottom: 3rem;
      }
    }

  }
</style>


