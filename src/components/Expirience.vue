<script setup>
import Timeline from 'primevue/timeline';
import Card from 'primevue/card';
import Button from 'primevue/button';
import 'primevue/resources/themes/lara-dark-indigo/theme.css'
import '/node_modules/primeflex/primeflex.css'

import freelancephoto from '/src/assets/freelancehunt-photo.webp';
import zentixlogo from '/src/assets/zentix-logo.webp';
import owlweblogo from '/src/assets/owlweb-logo.webp';
import outsoftlogo from '/src/assets/outsoft-logo.webp';
import dilizylogo from '/src/assets/dilizy-logo.webp';
import iceflogo from '/src/assets/icef-logo.jpg';

</script>

<template>
  <section id="expirience">
    <p class="primary">My experience</p>
    <Timeline :value="events" align="alternate" class="customized-timeline">
      <template #marker="slotProps">
        <span class="flex w-2rem h-2rem align-items-center justify-content-center text-white border-circle z-1 shadow-1"
          :style="{ backgroundColor: slotProps.item.color }">
          <i :class="slotProps.item.icon"></i>
        </span>
      </template>
      <template #content="slotProps">
        <Card class="mt-3">
          <template #title>
            {{ slotProps.item.status }}
          </template>
          <template #subtitle>
            {{ slotProps.item.date }}
          </template>
          <template #content>
            <img v-if="slotProps.item.images" v-for="image in slotProps.item.images" :src="image.src" :alt="image.alt"
              class="w-10rem border-circle" />
            <p>
              {{ slotProps.item.text }}
            </p>
            <div class="mt-3" :class="{ 'flex flex-wrap gap-2': slotProps.item.buttons.length > 1 }">
              <a v-for="button in slotProps.item.buttons" :href="button.link" target="_blank" class="experience-link">
                <Button :label="button.text" :icon="button.icon || 'pi pi-arrow-up-right'" iconPos="right" :key="button.text" class="experience-button gap-2" :class="button.classes"></Button>
              </a>
            </div>
          </template>
        </Card>
      </template>
    </Timeline>
  </section>
</template>
<script>
  export default {
    data() {
      return {
        events: [
          {
            status: 'Freelance Web Developer', date: 'Sep 2019 - Jan 2022',
            icon: 'pi pi-map',
            color: 'orange',
            images: [
              { src: freelancephoto, alt: 'Freelancehunt' }
            ],
            text: 'Delivered 40+ client projects, including e-commerce platforms and document-management systems. Built integrations with payment gateways, 1C business software and government services, connecting client applications with external systems.',
            buttons: [
              { text: 'Profile on freelancehunt', link: 'https://freelancehunt.com/en/freelancer/komptip.html#reviews', classes: 'text-sm text-white bg-orange-500 border-yellow-800' }
            ]
          },
          {
            status: 'Full-stack Developer at Zenetix Digital Production',
            date: 'Feb 2022 - Mar 2023',
            icon: 'pi pi-briefcase',
            color: '#3f51b5',
            images: [
              { src: zentixlogo, alt: 'Zenetix' }
            ],
            text: 'Developed Laravel and Vue.js applications as part of a team delivering custom web projects. Maintained existing applications and contributed to backend and frontend implementation across the full development lifecycle.',
            buttons: [
              { text: 'Zenetix website', link: 'https://zenetix.com.ua/', classes: 'text-sm text-white bg-indigo-500 border-indigo-800' }
            ]
          },
          {
            status: 'Back-end Web Developer at OwlWeb',
            date: 'Apr 2023 - Apr 2024',
            icon: 'pi pi-wrench',
            color: '#e677b9',
            images: [
              { src: owlweblogo, alt: 'OwlWeb' }
            ],
            text: 'Developed e-commerce backends and internal tools for Pipl.eu, D2 Interier and Zernyatko, with frontend contributions in Vue, React and jQuery. Integrated external business services, including Vchasno for electronic signatures and Checkbox for fiscal documents.',
            buttons: [
              { text: 'OwlWeb website', link: 'https://owlweb.com.ua/en', classes: 'text-sm text-white bg-pink-500 border-pink-800' }
            ]
          },
          {
            status: 'Web Developer at Outsoft',
            date: 'May 2024 - Jun 2025',
            icon: 'pi pi-briefcase',
            color: '#3f51b5',
            images: [
              { src: outsoftlogo, alt: 'Outsoft' }
            ],
            text: 'Supported a major e-commerce platform through feature development, bug fixes and performance improvements. Served as lead developer on a new internal project, collaborating with the Product Owner to clarify requirements and propose improvements.',
            buttons: [
              { text: 'Outsoft website', link: 'https://outsoft.com/', classes: 'text-sm text-white bg-indigo-500 border-indigo-800' }
            ]
          },
          {
            status: 'Laravel Developer at Dilizy',
            date: 'Jul 2025 - Nov 2025',
            icon: 'pi pi-briefcase',
            color: '#9C27B0',
            images: [
              { src: dilizylogo, alt: 'Dilizy' }
            ],
            text: 'Maintained and improved interconnected Laravel monoliths within a car-dealership platform for vehicle inventory, listings, customers and documents. Worked with large datasets and registry information, supporting backend processing and regular data exchange between applications.',
            buttons: [
              { text: 'Dilizy website', link: 'https://dilizy.ai/', icon: 'pi pi-arrow-up-right', classes: 'text-sm dilizy-website-button' }
            ]
          },
          {
            status: 'Full Stack Developer at ICEF',
            date: 'Dec 2025 - Dec 2026',
            icon: 'pi pi-briefcase',
            color: '#0ea5e9',
            images: [
              { src: iceflogo, alt: 'ICEF' }
            ],
            text: 'Maintained and extended the internal API that all internal company systems depended on. Worked on a RegTech product, helping decide how features should work and making them easier to use. Was the main developer of a separate identity verification product, bringing the full process together across several independent systems running on separate servers. Improved learning and CRM tools, automated routine tasks and explored new product ideas. Helped set up and improve a shared AI workspace that became part of everyday work across the company, including for non-IT staff.',
            buttons: [
              { text: 'ICEF website', link: 'https://www.icef.com/', icon: 'pi pi-arrow-up-right', classes: 'text-sm text-white bg-teal-700 border-teal-800' },
              { text: 'ICEF on LinkedIn', link: 'https://www.linkedin.com/company/icef/', icon: 'pi pi-linkedin', classes: 'text-sm text-white bg-blue-600 border-blue-800' }
            ]
          }
        ].reverse()
      }
    }
  };
</script>

<style>
@media screen and (max-width: 1300px) {
  .p-timeline-event-opposite {
    display: none;
  }

  .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) {
    flex-direction: row;
  }
}
</style>

<style lang="scss" scoped>
.experience-link {
  display: inline-flex;
}

.experience-button {
  transition: transform 180ms ease, box-shadow 180ms ease,
    background-color 180ms ease, border-color 180ms ease, color 180ms ease;

  :deep(.p-button-icon-right) {
    order: 1;
    margin: 0;
    transition: transform 180ms ease;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .experience-link:hover .experience-button {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);

    :deep(.pi-arrow-up-right) {
      transform: translate(2px, -2px);
    }

    :deep(.pi-linkedin) {
      transform: translateX(2px);
    }
  }

  .experience-link:active .experience-button {
    transform: translateY(0);
    box-shadow: none;
  }
}

.dilizy-website-button {
  color: #171717;
  background: #ffeb00;
  border-color: #e6d300;

  &:enabled:hover {
    color: #171717;
    background: #fff52e;
    border-color: #ffeb00;
  }

  &:enabled:active {
    color: #171717;
    background: #e6d300;
    border-color: #ccbc00;
  }

  &:focus-visible {
    outline: 2px solid #ffeb00;
    outline-offset: 3px;
    box-shadow: none;
  }
}

:root {
  --text-color: red;
}

section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.split {
  display: flex;
  gap: 3rem;

  .p-chart {
    min-height: 40vh;
  }
}

.p-chart {
  width: 100%;
  min-height: 30vh;
}

p.primary {
  font-size: 3rem;
  text-align: center;
}

@media screen and (max-width: 1300px) {
  .split {
    flex-direction: column;
  }
}
</style>
