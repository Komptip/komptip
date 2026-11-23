<script setup>
import Accordion from 'primevue/accordion';
import AccordionTab from 'primevue/accordiontab';

defineEmits(['open-pet-projects']);

</script>

<template>
  <section id="faq">
    <p class="primary">FAQ</p>
    <Accordion :activeIndex="0">
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">Are you open to <span class="faq-title-ending">work? 🕐</span></span>
            </template>
            <p class="m-0">
              Yes, my contract with ICEF recently ended. I’m now fully open to new opportunities, including full-time positions.
            </p>
        </AccordionTab>
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">What is your primary <span class="faq-title-ending">stack? 🪚🛠️</span></span>
            </template>
            <p class="m-0">
              Mainly <span class="font-bold underline">Laravel and its ecosystem</span>, though with AI now widely used in software development, I don’t think switching stacks would be too difficult. (View my <a href="#stack">stack</a>.)
            </p>
        </AccordionTab>
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">What role are you looking <span class="faq-title-ending">for? 🫂</span></span>
            </template>
            <p class="m-0">
              My main focus over the past few years has been <span class="font-bold underline">back-end development</span>, with increasing independence and responsibility for decision-making. I’d also be interested in a leadership role if the opportunity arises.
            </p>
        </AccordionTab>
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">What is your <span class="faq-title-ending">availability? 🕰️</span></span>
            </template>
            <p class="m-0">
              I currently live in Lublin, Poland, and plan to relocate to Warsaw around March 2027. For remote work, I prefer UTC/CET working hours, but I’m open to other time zones if needed.
            </p>
        </AccordionTab>
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">What languages do you <span class="faq-title-ending">speak? 🗣️</span></span>
            </template>
            <p class="m-0">
              I speak <span class="font-bold underline">English</span> and <span class="font-bold underline">Russian</span>, <span class="font-bold underline">Ukrainian</span> fluently. My level of <span class="font-bold underline">Polish</span> is intermediate.
            </p>
        </AccordionTab>
        <AccordionTab>
            <template #header>
                <span class="p-accordion-header-text">Have you worked in <span class="faq-title-ending">teams? 🧑‍🤝‍🧑</span></span>
            </template>
          <p class="m-0">
              Yes, I’ve worked in <span class="font-bold underline">cross-functional teams</span> of various sizes using <span class="font-bold underline">Agile/Scrum</span> methodologies. I’m also comfortable mentoring junior developers and taking ownership of key features. At ICEF, I worked closely with a multicultural team, including colleagues from the UK, the US, Germany, Spain, Romania, India, and Indonesia.
          </p>
      </AccordionTab>
      <AccordionTab>
          <template #header>
              <span class="p-accordion-header-text">Do you have any open-source or side <span class="faq-title-ending">projects? 🌱</span></span>
          </template>
          <p class="m-0">
              Yes, plenty. You can find them on my <a href="https://github.com/Komptip" target="_blank" rel="noopener noreferrer">GitHub</a> or in the <a href="#category-pet-projects" @click.exact="$emit('open-pet-projects')">My pet projects</a> section.
          </p>
      </AccordionTab>
      <AccordionTab>
          <template #header>
              <span class="p-accordion-header-text">How good are you at stress <span class="faq-title-ending">management? 🤯</span></span>
          </template>
          <p class="m-0">
              I was born in Sumy, Ukraine, so I’ve had plenty of experience with stress management.
          </p>
      </AccordionTab>
      <AccordionTab>
          <template #header>
              <span class="p-accordion-header-text">What bike do you <span class="faq-title-ending">ride? 🚲</span></span>
          </template>
          <p class="m-0">
            Its <span class="font-bold underline">Rockrider ST 540</span> 😁
          </p>
      </AccordionTab>
    </Accordion>
  </section>
</template>
<style lang="scss" scoped>

  section {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    align-items: center;
  }

  p.primary {
      font-size: 3rem;
  }

  .p-accordion {
    width: 100%;
  }

  :deep(.p-accordion-header-text) {
    color: var(--color-text);
    margin-left: 1rem;
    line-height: 1.5;
  }

  .faq-title-ending {
    white-space: nowrap;
  }

  :deep(.p-accordion-toggle-icon path){
    fill: var(--color-text);
  }

  a {
    color: #818cf8;
  }
</style>
