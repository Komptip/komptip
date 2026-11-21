<script setup>
import { computed, nextTick, ref } from 'vue';
import { portfolioCategories } from '../data/portfolio';
import 'primeicons/primeicons.css';

const expandedCategories = ref(['products']);
const selectedId = ref(portfolioCategories[0].items[0].id);
const imageIndex = ref(0);
const preview = ref(null);
const imageFailed = ref(false);
const projects = portfolioCategories.flatMap(category => category.items);
const selectedProject = computed(() => projects.find(project => project.id === selectedId.value));
const currentImage = computed(() => selectedProject.value.images[imageIndex.value]);

function toggleCategory(id) {
  expandedCategories.value = expandedCategories.value.includes(id)
    ? expandedCategories.value.filter(category => category !== id)
    : [...expandedCategories.value, id];
}

async function selectProject(id, scrollToPreview = true) {
  if (selectedId.value === id) return;
  selectedId.value = id;
  imageIndex.value = 0;
  imageFailed.value = false;
  if (scrollToPreview && window.matchMedia('(max-width: 760px)').matches) {
    await nextTick();
    preview.value?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }
}

async function openCategory(id) {
  const category = portfolioCategories.find(category => category.id === id);
  if (!category?.items.length) return;

  if (!expandedCategories.value.includes(id)) {
    expandedCategories.value.push(id);
  }
  await selectProject(category.items[0].id, false);
  await nextTick();

  const categoryButton = document.getElementById(`category-${id}`);
  categoryButton?.focus({ preventScroll: true });
  categoryButton?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}

defineExpose({ openCategory });

function changeImage(direction) {
  const count = selectedProject.value.images.length;
  imageIndex.value = (imageIndex.value + direction + count) % count;
  imageFailed.value = false;
}
</script>

<template>
  <section id="portfolio" aria-labelledby="portfolio-heading">
    <h2 id="portfolio-heading">Examples of my work</h2>

    <div class="project-browser">
      <nav class="project-navigation" aria-label="Project categories">
        <div v-for="category in portfolioCategories" :key="category.id" class="project-category">
          <h3>
            <button
              :id="`category-${category.id}`"
              type="button"
              class="category-toggle"
              :aria-expanded="expandedCategories.includes(category.id)"
              :aria-controls="`projects-${category.id}`"
              @click="toggleCategory(category.id)"
            >
              <i class="pi pi-chevron-right" :class="{ expanded: expandedCategories.includes(category.id) }" aria-hidden="true"></i>
              <span>{{ category.name }}</span>
              <span class="category-count">({{ category.items.length }})</span>
            </button>
          </h3>
          <div
            v-show="expandedCategories.includes(category.id)"
            :id="`projects-${category.id}`"
            class="project-list"
            role="region"
            :aria-labelledby="`category-${category.id}`"
          >
            <ul>
              <li v-for="project in category.items" :key="project.id">
                <button
                  :id="`project-${project.id}`"
                  type="button"
                  class="project-option"
                  :class="{ selected: selectedId === project.id }"
                  :aria-pressed="selectedId === project.id"
                  aria-controls="project-preview"
                  @click="selectProject(project.id)"
                >{{ project.name }}</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <article id="project-preview" ref="preview" class="project-preview" aria-labelledby="project-title">
        <div class="project-media" :style="{ aspectRatio: currentImage.aspectRatio || '16 / 10' }">
          <Transition name="project-image" mode="out-in">
            <img
              v-if="!imageFailed"
              :key="currentImage.src"
              :src="currentImage.src"
              :alt="currentImage.alt"
              :style="{ objectPosition: currentImage.position || 'center', objectFit: currentImage.fit || 'cover' }"
              class="preview-image"
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
              @error="imageFailed = true"
            />
            <div v-else class="image-fallback">{{ selectedProject.name }}</div>
          </Transition>
          <div v-if="selectedProject.images.length > 1" class="gallery-controls" role="group" aria-label="Project images">
            <button type="button" aria-label="Previous image" @click="changeImage(-1)"><i class="pi pi-chevron-left" aria-hidden="true"></i></button>
            <span aria-live="polite">{{ imageIndex + 1 }} / {{ selectedProject.images.length }}</span>
            <button type="button" aria-label="Next image" @click="changeImage(1)"><i class="pi pi-chevron-right" aria-hidden="true"></i></button>
          </div>
        </div>

        <div class="project-copy">
          <h3 id="project-title">{{ selectedProject.name }}</h3>
          <p v-for="paragraph in selectedProject.description" :key="paragraph">{{ paragraph }}</p>
          <template v-if="selectedProject.contribution">
            <h4>My contribution</h4>
            <p>{{ selectedProject.contribution }}</p>
          </template>
          <a v-if="selectedProject.url" :href="selectedProject.url" class="project-link" target="_blank" rel="noopener noreferrer">
            {{ selectedProject.linkLabel || 'Visit website' }} <i :class="selectedProject.linkIcon || 'pi pi-arrow-up-right'" aria-hidden="true"></i>
          </a>
        </div>
      </article>
    </div>
    <p class="sr-only" role="status">Selected project: {{ selectedProject.name }}</p>
  </section>
</template>

<style lang="scss" scoped>
#portfolio {
  font-family: 'Geist', sans-serif;
  scroll-margin-top: 2rem;
}

h2 {
  margin: 0 0 2.25rem;
  color: #f5f6f8;
  text-align: center;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.project-browser {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.5fr);
  align-items: start;
  gap: clamp(2.5rem, 3.5vw, 3.5rem);
}

.project-navigation {
  padding: 0.25rem 0.75rem 0.25rem 0;
}

.project-category + .project-category { margin-top: 1rem; }

button { font: inherit; }

.category-toggle {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.5rem 0;
  border: 0;
  background: transparent;
  color: #e4e7ee;
  cursor: pointer;
  text-align: left;
  font-size: 1.1875rem;
  line-height: 1.4;
  letter-spacing: -0.015em;

  > span:not(.category-count) { font-weight: 500; }

  > i {
    flex: 0 0 auto;
    font-size: 0.75rem;
    color: #a6b0c0;
    transition: transform 180ms ease;
    &.expanded { transform: rotate(90deg); }
  }

  &:hover { color: #fff; }
}

.category-count { flex-shrink: 0; color: #a1acbd; font-size: 0.9375rem; font-weight: 400; letter-spacing: 0; font-variant-numeric: tabular-nums; }

.project-list {
  margin: 0.25rem 0 0 1.125rem;
  padding: 0.125rem 0.5rem 0.125rem 0.125rem;

  ul { margin: 0; padding: 0; list-style: none; }
  li + li { margin-top: 0.125rem; }
}

.project-option {
  position: relative;
  display: block;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.5rem 0.875rem 0.5rem 1.125rem;
  border: 0;
  border-radius: 0 0.375rem 0.375rem 0;
  background: transparent;
  color: #b5bfd0;
  text-align: left;
  line-height: 1.5;
  font-size: 1.0625rem;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.625rem;
    bottom: 0.625rem;
    width: 2px;
    border-radius: 2px;
    background: #495365;
    transition: background-color 160ms ease;
  }

  &:hover { color: #fff; background: rgba(255, 255, 255, 0.035); }
  &.selected {
    color: #fff;
    font-weight: 500;
    background: rgba(255, 255, 255, 0.055);
    &::before { width: 3px; background: #edf2fb; }
  }
}

button:focus-visible, a:focus-visible {
  outline: 2px solid #c7d2fe;
  outline-offset: 3px;
}

.project-preview {
  min-width: 0;
  min-height: 36rem;
  scroll-margin-top: 1.5rem;
}

.project-media {
  position: relative;
  aspect-ratio: 16 / 10;
  width: 100%;
}

.preview-image, .image-fallback {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.5rem 0.5rem 0 0;
  clip-path: polygon(7% 0, 100% 0, 100% 100%, 0 100%);
  mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
}

.image-fallback {
  display: grid;
  place-items: center;
  background: #303e54;
  padding: 2rem;
  font-size: 1.75rem;
  text-align: center;
}

.gallery-controls {
  position: absolute;
  right: 0.75rem;
  bottom: 3.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.5rem;
  background: rgba(21, 29, 43, 0.9);
  color: #f5f6f8;

  button {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border: 0;
    border-radius: 0.5rem;
    background: transparent;
    color: inherit;
    cursor: pointer;
    &:hover { background: #414e63; }
  }

  span { font-size: 0.8125rem; font-variant-numeric: tabular-nums; }
  i { font-size: 0.75rem; }
}

.project-copy {
  position: relative;
  margin-top: -2.5rem;
  margin-left: -1.5rem;

  h3 {
    margin: 0 0 0.75rem;
    color: #f4f6fa;
    font-size: clamp(1.625rem, 2.5vw, 2.25rem);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  p {
    max-width: 65ch;
    margin: 0.625rem 0 0;
    color: #c3cbd8;
    font-size: 1.0625rem;
    line-height: 1.6;
  }

  h4 { margin-top: 1rem; font-size: 0.9375rem; font-weight: 500; color: #e9edf4; }
  h4 + p { margin-top: 0.375rem; }
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 2.75rem;
  margin-top: 1rem;
  color: #edf2fb;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: #6f7a8e;
  text-underline-offset: 0.3em;
  i { font-size: 0.75rem; transition: transform 160ms ease; }
  &:hover { color: #fff; text-decoration-color: #fff; }
}

.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: no-preference) {
  .project-image-enter-active, .project-image-leave-active { transition: opacity 140ms ease; }
  .project-image-enter-from, .project-image-leave-to { opacity: 0; }
  .project-link:hover i { transform: translate(2px, -2px); }
}

@media (prefers-reduced-motion: reduce) {
  .category-toggle > i, .project-option, .project-option::before { transition: none; }
}

@media (max-width: 1000px) and (min-width: 761px) {
  .project-browser { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 2.5rem; }
  .category-toggle { font-size: 1.0625rem; }
}

@media (max-width: 760px) {
  h2 { margin-bottom: 1.5rem; }
  .project-browser { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
  .project-navigation { padding-right: 0.375rem; }
  .project-preview { min-height: 0; }
  .preview-image, .image-fallback { clip-path: none; }
  .project-copy { margin-top: -1.25rem; margin-left: 0; }
  .project-copy p { font-size: 1rem; }
  .gallery-controls { bottom: 1.5rem; right: 0.375rem; }
}
</style>
