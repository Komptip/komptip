<script setup>
import 'primeicons/primeicons.css';
import 'primevue/resources/themes/lara-dark-indigo/theme.css';
</script>

<template>
  <section id="stack" aria-labelledby="stack-heading">
    <h2 id="stack-heading" class="primary">My stack</h2>
    <div class="stack-toolbar">
      <label class="stack-search">
        <i class="pi pi-search" aria-hidden="true"></i>
        <input v-model="search" type="search" placeholder="Search stack…" aria-label="Search stack" />
      </label>
      <div class="categories" role="group" aria-label="Filter stack by category">
        <button
          type="button"
          class="category"
          :class="{ active: activeCategories.length === 0 }"
          :aria-pressed="activeCategories.length === 0"
          aria-controls="stack-items"
          @click="activeCategories = []"
        >
          All <span class="category-count" aria-hidden="true">{{ searchedTags.length }}</span>
        </button>
        <button
          v-for="(category, key) in categories"
          :key="key"
          type="button"
          class="category"
          :class="{ active: activeCategories.includes(key) }"
          :aria-pressed="activeCategories.includes(key)"
          aria-controls="stack-items"
          @click="toggleCategory(key)"
        >
          <i :class="category.icon" aria-hidden="true"></i>
          {{ category.text }}
          <span class="category-count" aria-hidden="true">{{ categoryCounts[key] }}</span>
        </button>
      </div>
    </div>
    <TransitionGroup id="stack-items" name="fade" tag="div" class="items">
      <div
        v-for="tag in filteredTags"
        :key="tag.text"
        class="item"
        :class="[tag.width, tag.height]"
        :style="{ backgroundColor: tag.bgColor, color: tag.color, fontSize: tag.fontSize }"
      >{{ tag.text }}</div>
    </TransitionGroup>
    <p v-if="filteredTags.length === 0" class="empty-state">No tools found. Try another search or filter.</p>
    <p class="sr-only" role="status">{{ filteredTags.length }} stack items shown.</p>
  </section>
</template>

<script>
export default {
  data() {
    return {
      activeCategories: [],
      search: '',
      categories: {
        backend: { text: 'Backend', icon: 'pi pi-server' },
        frontend: { text: 'Frontend', icon: 'pi pi-desktop' },
        tools: { text: 'Tools', icon: 'pi pi-wrench' },
        ai: { text: 'AI', icon: 'pi pi-bolt' }
      },
        tags: [
          {
            text: 'Laravel',
            color: '#17212f',
            bgColor: '#d5b08a',
            width: 'wide',
            height: 'tall',
            fontSize: '1.5rem',
            categories: ['backend']
          },
          {
            text: 'Vue 3',
            color: 'white',
            bgColor: '#41b883',
            width: 'wide',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'Vue 2',
            color: 'white',
            bgColor: '#34495e',
            width: '',
            height: '',
            fontSize: '1rem',
            categories: ['frontend']
          },
          {
            text: 'PHP',
            color: 'white',
            bgColor: '#777bb4',
            width: '',
            height: 'tall',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Python',
            color: 'white',
            bgColor: '#3572a5',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Symfony',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'HTMX',
            color: 'white',
            bgColor: '#e34c26',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'Nuxt',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Next',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'CSS',
            color: 'white',
            bgColor: '#067df7',
            width: 'wide',
            height: 'tall',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'SCSS',
            color: 'white',
            bgColor: '#cd6799',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'SASS',
            color: 'white',
            bgColor: '#cd6799',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'JavaScript',
            color: '#17212f',
            bgColor: '#f7df1e',
            width: 'wide',
            height: 'tall',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'Express',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'HTML',
            color: 'white',
            bgColor: '#e34c26',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'SQL',
            color: 'white',
            bgColor: '#00758f',
            width: 'wide',
            height: 'tall',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'SQL CTE',
            color: 'white',
            bgColor: '#00758f',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Git',
            color: 'white',
            bgColor: '#f05032',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Linux',
            color: '#17212f',
            bgColor: '#f9a602',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Opencart 2/3/4',
            color: 'white',
            bgColor: '#e96707',
            width: 'wide',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Wordpress',
            color: 'white',
            bgColor: '#21759b',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Netcat CMS',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Shopify',
            color: 'white',
            bgColor: '#00848e',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'jQuery',
            color: 'white',
            bgColor: '#0769ad',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'GLSL',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'Three.js',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'webGL',
            color: 'white',
            bgColor: '#000000',
            width: 'wide',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'React',
            color: '#17212f',
            bgColor: '#61dafb',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['frontend']
          },
          {
            text: 'Node.js',
            color: 'white',
            bgColor: '#339933',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'Apache jMeter',
            color: 'white',
            bgColor: '#f05032',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Postman',
            color: 'white',
            bgColor: '#f05032',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'VSCode',
            color: 'white',
            bgColor: '#007acc',
            width: 'wide',
            height: 'tall',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Obsidian',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Docker',
            color: 'white',
            bgColor: '#2496ed',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Github Actions',
            color: 'white',
            bgColor: '#24292e',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Github Copilot',
            color: 'white',
            bgColor: '#4285f4',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'ai']
          },
          {
            text: 'Augment Code',
            color: 'white',
            bgColor: '#007acc',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'ai']
          },
          {
            text: 'AWS',
            color: '#17212f',
            bgColor: '#ff9900',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'DBeaver',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'PHPMyAdmin',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'SourceTree',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'NPM',
            color: 'white',
            bgColor: '#cb3837',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'Rust',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'PHPUnit',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'backend']
          },
          {
            text: 'Expose.dev',
            color: 'white',
            bgColor: '#000000',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'PhpStorm',
            color: 'white',
            bgColor: '#7652be',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools']
          },
          {
            text: 'ChatGPT desktop (Codex)',
            color: 'white',
            bgColor: '#285b4c',
            width: 'wide',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'ai']
          },
          {
            text: 'Claude Code',
            color: '#241d19',
            bgColor: '#cc9278',
            width: 'wide',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'ai']
          },
          {
            text: 'OpenCode',
            color: 'white',
            bgColor: '#343b4a',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'ai']
          },
          {
            text: 'FastAPI',
            color: 'white',
            bgColor: '#087e70',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['backend']
          },
          {
            text: 'YOLO',
            color: 'white',
            bgColor: '#6336a5',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['ai']
          },
          {
            text: 'Tesseract',
            color: 'white',
            bgColor: '#385d88',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['ai']
          },
          {
            text: 'PaddleOCR',
            color: 'white',
            bgColor: '#224bb5',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['ai']
          },
          {
            text: 'Salesforce',
            color: 'white',
            bgColor: '#0875b9',
            width: '',
            height: '',
            fontSize: '0.875rem',
            categories: ['tools', 'backend']
          }
        ]
    };
  },
  computed: {
    searchedTags() {
      const query = this.search.trim().toLowerCase();
      return this.tags.filter(tag => tag.text.toLowerCase().includes(query));
    },
    categoryCounts() {
      return Object.fromEntries(Object.keys(this.categories).map(key => [
        key, this.searchedTags.filter(tag => tag.categories.includes(key)).length
      ]));
    },
    filteredTags() {
      return this.searchedTags.filter(tag => this.activeCategories.length === 0
        || tag.categories.some(category => this.activeCategories.includes(category)));
    }
  },
  methods: {
    toggleCategory(key) {
      this.activeCategories = this.activeCategories.includes(key)
        ? this.activeCategories.filter(category => category !== key)
        : [...this.activeCategories, key];
    }
  }
};
</script>

<style lang="scss" scoped>
section {
  min-height: 44rem;
  min-height: min(44rem, 100dvh);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.primary {
  margin: 0;
  font-size: 3rem;
  text-align: center;
}

.stack-toolbar {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1rem;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.category {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.625rem 0.875rem;
  border: 1px solid #465061;
  border-radius: 0.625rem;
  background: transparent;
  color: #cbd2dd;
  font: inherit;
  font-size: 0.875rem;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease;

  i { font-size: 0.875rem; }

  &:hover { background: #343e4f; border-color: #697487; color: #f5f6f8; }

  &.active { background: #e9edf3; border-color: #e9edf3; color: #242a38; }

  &:focus-visible { outline: 2px solid #c7d2fe; outline-offset: 3px; }
}

.category-count {
  font-size: 0.8125rem;
  opacity: 0.7;
  font-variant-numeric: tabular-nums;
}

.stack-search {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0 0.875rem;
  border: 1px solid #465061;
  border-radius: 0.625rem;
  color: #a9b4c6;
  background: #202735;

  &:focus-within { border-color: #c7d2fe; outline: 2px solid #c7d2fe; outline-offset: 3px; }

  i { font-size: 0.875rem; }

  input {
    width: 100%;
    min-width: 0;
    padding: 0.625rem 0;
    border: 0;
    outline: none;
    background: transparent;
    color: #eef0f4;
    font: inherit;
    font-size: 1rem;
    line-height: 1.4;
    color-scheme: dark;

    &::placeholder { color: #a9b4c6; opacity: 1; }
  }
}

.items {
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(5.25rem, 1fr));
  grid-auto-rows: 4.6875rem;
  grid-auto-flow: dense;

  .item {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding: 0.375rem;
    border-radius: 0.375rem;
    box-sizing: border-box;
    text-align: center;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  .wide { grid-column: span 2; }
  .tall { grid-row: span 2; }
}

.empty-state { padding: 2rem 0; color: #cbd2dd; text-align: center; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.fade-leave-active { display: none; }

@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active { transition: opacity 180ms ease, transform 180ms ease; }
  .fade-enter-from { opacity: 0; transform: translateY(3px); }
}

@media (max-width: 760px) {
  .stack-toolbar { gap: 0.75rem; }
  .category { padding: 0.625rem 0.75rem; }
}
@media (max-width: 480px) {
  .category-count { display: none; }
}
</style>
