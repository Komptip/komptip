<script setup>
import { ref } from 'vue'
import TheWelcome from './components/TheWelcome.vue'
import Portfolio from './components/Portfolio.vue'
import Header from './components/Header.vue'
import Contacts from './components/Contacts.vue'
import FAQ from './components/FAQ.vue'
import Stack from './components/Stack.vue'
import Expirience from './components/Expirience.vue'

const portfolio = ref(null)
</script>

<template>
  <Header/>
  <main>
    <TheWelcome />
    <Stack />
    <Expirience />
    <Portfolio ref="portfolio" />
    <FAQ @open-pet-projects="portfolio?.openCategory('pet-projects')" />
    <Contacts/>
  </main>
</template>

<style scoped>
main {
  --section-gap: clamp(4.5rem, 8vw, 7rem);
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  padding-bottom: var(--section-gap);
}
</style>
