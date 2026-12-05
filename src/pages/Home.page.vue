<script setup lang="ts">
import { IconDragDrop, IconHeart } from '@tabler/icons-vue';
import { useHead } from '@vueuse/head';
import Draggable from 'vuedraggable';
import ColoredCard from '../components/ColoredCard.vue';
import ToolCard from '../components/ToolCard.vue';
import { useToolStore } from '@/tools/tools.store';
import { config } from '@/config';

const toolStore = useToolStore();

useHead({
  title: 'Allinonekit - Handy online tools for developers',
  meta: [
    { name: 'description', content: 'Allinonekit is a free collection of handy online tools for developers and IT professionals. Every tool runs locally in your browser with fast and great UX.' },
    { name: 'keywords', content: 'online tools, developer tools, it tools, free tools, web tools, allinonekit' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/' },
  ],
});

const favoriteTools = computed(() => toolStore.favoriteTools);
const activeCategory = ref<string | null>(null);
const categoryCount = computed(() => toolStore.toolsByCategory.length);

const filteredTools = computed(() =>
  activeCategory.value ? toolStore.tools.filter(tool => tool.category === activeCategory.value) : [],
);

const groupedTools = computed(() =>
  toolStore.toolsByCategory.map(category => ({
    name: category.name,
    tools: toolStore.tools.filter(tool => tool.category === category.name),
  })),
);

function selectCategory(category: string | null) {
  activeCategory.value = category;
}

function scrollToTools() {
  document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Update favorite tools order when drag is finished
function onUpdateFavoriteTools() {
  toolStore.updateFavoriteTools(favoriteTools.value); // Update the store with the new order
}
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span class="hero-dot" />
          Open source · {{ toolStore.tools.length }} tools · {{ categoryCount }} categories
        </div>

        <h1>
          Every tool you need.
          <span>Right at your fingertips.</span>
        </h1>

        <p class="hero-subtitle">
          Fast, private utilities for developers and IT professionals. No sign-up, no tracking, just tools that work — right in your browser.
        </p>

        <div class="hero-actions">
          <button class="hero-primary" type="button" @click="scrollToTools">
            Explore all tools
            <icon-mdi-arrow-right />
          </button>
          <router-link class="hero-secondary" to="/about">
            Learn more
          </router-link>
        </div>

        <div class="hero-features">
          <span><icon-mdi-check-circle-outline /> Runs locally</span>
          <span><icon-mdi-shield-check-outline /> Privacy first</span>
          <span>Open source</span>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="visual-orbit" />

        <div class="tool-window">
          <div class="window-bar">
            <div class="window-dots">
              <span /><span /><span />
            </div>
            <span class="window-title">base64-string-converter</span>
            <span class="window-menu">•••</span>
          </div>

          <div class="window-body">
            <div class="mock-pane">
              <span class="mock-label">Input</span>
              <div class="mock-lines">
                <i style="width: 78%" />
                <i style="width: 92%" />
                <i style="width: 61%" />
                <i style="width: 84%" />
              </div>
              <span class="mock-value">SGVsbG8sIHdvcmxkIQ==</span>
            </div>

            <div class="mock-convert">
              <icon-mdi-arrow-right />
            </div>

            <div class="mock-pane mock-output">
              <span class="mock-label">Output</span>
              <div class="mock-lines">
                <i style="width: 66%" />
                <i style="width: 88%" />
                <i style="width: 72%" />
                <i style="width: 45%" />
              </div>
              <span class="mock-value success">Hello, world!</span>
            </div>
          </div>

          <div class="window-footer">
            <span class="status-dot" />
            Ready · Runs in your browser
          </div>
        </div>

        <div class="visual-badge badge-private">
          <icon-mdi-shield-check-outline />
          <span>Privacy first</span>
        </div>
        <div class="visual-badge badge-instant">
          <icon-mdi-check-circle-outline />
          <span>Instant results</span>
        </div>
      </div>
    </section>

    <section id="tools" class="tools-section">
      <div class="section-heading">
        <div>
          <span class="section-label">Browse tools</span>
          <h2>Explore the toolbox</h2>
        </div>
        <span class="tools-count">{{ toolStore.tools.length }} tools</span>
      </div>

      <div class="category-filters pretty-scrollbar">
        <button
          class="category-chip"
          :class="{ active: activeCategory === null }"
          type="button"
          :aria-pressed="activeCategory === null"
          @click="selectCategory(null)"
        >
          All tools
        </button>
        <button
          v-for="category in toolStore.toolsByCategory"
          :key="category.name"
          class="category-chip"
          :class="{ active: activeCategory === category.name }"
          type="button"
          :aria-pressed="activeCategory === category.name"
          @click="selectCategory(category.name)"
        >
          {{ category.name }}
          <span>{{ category.components.length }}</span>
        </button>
      </div>

      <div v-if="config.showBanner && activeCategory === null" class="banner-wrapper">
        <ColoredCard title="Follow the project" :icon="IconHeart">
          Allinonekit is 100% free and open-source. We have no venture capital, no corporate sponsors, and no mandatory fees. The project is sustained by:
          <ul>
            <li>Voluntary donations — [Buy Me a Coffee](https://www.buymeacoffee.com/cthmsst), GitHub Sponsors</li>
            <li>Affiliate commissions — occasional affiliate links (disclosed below)</li>
            <li>Personal investment — maintainer's time and hosting costs</li>
          </ul>
          <a
            href="https://github.com/CorentinTh/it-tools"
            rel="noopener"
            target="_blank"
          >GitHub</a>
          Affiliate relationships help support development at no extra cost to you.
          <a
            href="https://x.com/ittoolsdottech"
            rel="noopener"
            target="_blank"
            aria-label="Twitter: @ittoolsdottech"
          >X</a>.
          Support the project.
        </ColoredCard>
      </div>

      <template v-if="activeCategory === null">
        <div v-if="toolStore.recentTools.length > 0" class="tool-section">
          <div class="tool-section-title">
            <h3>Recently used</h3>
            <c-button variant="text" size="small" class="clear-recent" @click="toolStore.clearRecentTools()">
              Clear
            </c-button>
          </div>
          <div class="tools-grid">
            <ToolCard v-for="tool in toolStore.recentTools" :key="tool.name" :tool="tool" />
          </div>
        </div>

        <transition name="height">
          <div v-if="toolStore.favoriteTools.length > 0" class="tool-section">
            <div class="tool-section-title">
              <h3>Favorite tools</h3>
              <c-tooltip tooltip="Toggle to reorder via drag and drop">
                <n-icon :component="IconDragDrop" size="17" />
              </c-tooltip>
            </div>
            <Draggable
              :list="favoriteTools"
              class="tools-grid"
              ghost-class="ghost-favorites-draggable"
              item-key="name"
              @end="onUpdateFavoriteTools"
            >
              <template #item="{ element: tool }">
                <ToolCard :tool="tool" />
              </template>
            </Draggable>
          </div>
        </transition>

        <div v-if="toolStore.newTools.length > 0" class="tool-section">
          <div class="tool-section-title">
            <h3>Newest tools</h3>
            <span class="section-pill">New</span>
          </div>
          <div class="tools-grid">
            <ToolCard v-for="tool in toolStore.newTools" :key="tool.name" :tool="tool" />
          </div>
        </div>

        <div v-for="category in groupedTools" :key="category.name" class="tool-section">
          <div class="tool-section-title">
            <h3>{{ category.name }}</h3>
            <span class="section-count">{{ category.tools.length }}</span>
          </div>
          <div class="tools-grid">
            <ToolCard v-for="tool in category.tools" :key="tool.name" :tool="tool" />
          </div>
        </div>
      </template>

      <div v-else class="tool-section">
        <div class="tool-section-title">
          <h3>{{ activeCategory }}</h3>
          <span class="section-count">{{ filteredTools.length }}</span>
        </div>
        <div class="tools-grid">
          <ToolCard v-for="tool in filteredTools" :key="tool.name" :tool="tool" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="less">
.home-page {
  width: 100%;
}

.hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 48px;
  overflow: hidden;
  margin-bottom: 30px;
  padding: 52px 48px;
  border: 1px solid var(--app-border);
  border-radius: 20px;
  background-color: var(--app-surface);
  background-image: radial-gradient(ellipse 45% 70% at 78% 0%, var(--app-primary-soft) 0%, transparent 70%);
  box-shadow: var(--app-shadow-sm);
}

.hero-copy {
  position: relative;
  z-index: 1;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface-2);
  color: var(--app-text-muted);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  .hero-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #10b981;
    box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.16);
  }
}

.hero h1 {
  margin: 20px 0 14px;
  color: var(--app-text);
  font-size: clamp(34px, 3.6vw, 50px);
  font-weight: 750;
  letter-spacing: -0.04em;
  line-height: 1.12;

  span {
    display: block;
    color: var(--app-primary);
  }
}

.hero-subtitle {
  max-width: 510px;
  color: var(--app-text-muted);
  font-size: 14px;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 26px;
}

.hero-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 18px;
  border: 1px solid transparent;
  border-radius: 11px;
  background-color: var(--app-primary);
  color: #fff;
  cursor: pointer;
  font-size: 13px;
  font-weight: 650;
  box-shadow: 0 12px 24px -14px var(--app-primary);
  transition: transform 0.2s ease, filter 0.2s ease;

  > svg {
    font-size: 17px;
    transition: transform 0.2s ease;
  }

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.05);
  }

  &:hover > svg {
    transform: translateX(3px);
  }
}

.hero-secondary {
  padding: 10px 4px;
  color: var(--app-text);
  font-size: 13px;
  font-weight: 600;
  text-decoration-color: var(--app-border);
  text-underline-offset: 4px;

  &:hover {
    color: var(--app-primary);
    text-decoration-color: var(--app-primary);
  }
}

.hero-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-top: 26px;
  color: var(--app-text-muted);
  font-size: 11.5px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  svg {
    color: var(--app-primary);
    font-size: 15px;
  }
}

.hero-visual {
  position: relative;
  z-index: 1;
  min-height: 320px;
}

.visual-orbit {
  position: absolute;
  inset: 10% 4% 4% 10%;
  border: 1px solid var(--app-border);
  border-radius: 28px;
  transform: rotate(-4deg);
  opacity: 0.7;
}

.tool-window {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--app-border);
  border-radius: 16px;
  background-color: var(--app-surface);
  box-shadow: var(--app-shadow-md);
}

.window-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--app-border);
  background-color: var(--app-surface-2);
}

.window-dots {
  display: flex;
  gap: 5px;

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: var(--app-border);

    &:first-child {
      background-color: #f87171;
    }

    &:nth-child(2) {
      background-color: #fbbf24;
    }

    &:nth-child(3) {
      background-color: #34d399;
    }
  }
}

.window-title {
  flex: 1;
  color: var(--app-text-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
}

.window-menu {
  color: var(--app-text-muted);
  font-size: 11px;
  letter-spacing: 1px;
}

.window-body {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 12px;
  padding: 18px 16px;
}

.mock-pane {
  padding: 12px;
  border: 1px solid var(--app-border);
  border-radius: 11px;
  background-color: var(--app-surface-2);
}

.mock-label {
  display: block;
  margin-bottom: 10px;
  color: var(--app-text-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.mock-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;

  i {
    height: 6px;
    border-radius: 999px;
    background-color: var(--app-border);
  }
}

.mock-output .mock-lines i {
  background-color: var(--app-primary-soft);
}

.mock-value {
  display: block;
  margin-top: 12px;
  color: var(--app-text-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &.success {
    color: #10b981;
  }
}

.mock-convert {
  display: flex;
  align-items: center;
  color: var(--app-primary);
  font-size: 20px;
}

.window-footer {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 14px;
  border-top: 1px solid var(--app-border);
  color: var(--app-text-muted);
  font-size: 10.5px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #10b981;
}

.visual-badge {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 11px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface);
  color: var(--app-text-muted);
  font-size: 10.5px;
  font-weight: 600;
  box-shadow: var(--app-shadow-sm);

  svg {
    color: var(--app-primary);
    font-size: 15px;
  }
}

.badge-private {
  top: 8px;
  right: -8px;
}

.badge-instant {
  bottom: 10px;
  left: -16px;
}

.tools-section {
  scroll-margin-top: 90px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;

  h2 {
    margin: 4px 0 0;
    color: var(--app-text);
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.03em;
  }
}

.section-label {
  display: block;
  color: var(--app-primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.tools-count {
  flex: none;
  padding: 5px 12px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface);
  color: var(--app-text-muted);
  font-size: 12px;
  font-weight: 600;
}

.category-filters {
  display: flex;
  gap: 8px;
  margin-bottom: 28px;
  padding-bottom: 6px;
  overflow-x: auto;
}

.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: none;
  padding: 7px 14px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s ease;

  span {
    color: var(--app-text-muted);
    font-size: 10px;
    opacity: 0.75;
  }

  &:hover {
    border-color: var(--app-primary);
    color: var(--app-primary);
  }

  &.active {
    border-color: var(--app-primary);
    background-color: var(--app-primary);
    color: #fff;
    box-shadow: 0 8px 18px -10px rgba(79, 70, 229, 0.8);

    span {
      color: rgba(255, 255, 255, 0.85);
    }
  }
}

.banner-wrapper {
  margin-bottom: 28px;
}

.tool-section {
  margin-bottom: 34px;
}

.tool-section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  color: var(--app-text-muted);

  h3 {
    margin: 0;
    color: var(--app-text);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
}

.clear-recent {
  color: var(--app-text-muted);
  font-size: 11px;
  font-weight: 600;

  &:hover {
    color: var(--app-primary);
  }
}

.section-pill,
.section-count {
  padding: 2px 8px;
  border-radius: 999px;
  background-color: var(--app-primary-soft);
  color: var(--app-primary);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.section-count {
  background-color: var(--app-surface-2);
  color: var(--app-text-muted);
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 14px;
}

@media (min-width: 640px) {
  .tools-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .tools-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1440px) {
  .tools-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 1180px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 40px 32px;
  }

  .hero-visual {
    width: 100%;
    max-width: 520px;
    min-height: 300px;
  }

  .visual-orbit {
    inset: 4% 2% 2% 4%;
  }
}

@media (max-width: 700px) {
  .hero {
    padding: 32px 18px;
    border-radius: 18px;
  }

  h1 {
    font-size: 34px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .hero-primary {
    justify-content: center;
  }

  .hero-secondary {
    text-align: center;
  }

  .hero-visual {
    min-height: 280px;
  }

  .visual-badge {
    display: none;
  }

  .window-body {
    gap: 8px;
    padding: 14px 12px;
  }
}

.height-enter-active,
.height-leave-active {
  transition: all 0.5s ease-in-out;
  overflow: hidden;
  max-height: 2000px;
}

.height-enter-from,
.height-leave-to {
  max-height: 42px;
  overflow: hidden;
  opacity: 0;
  margin-bottom: 0;
}

.ghost-favorites-draggable {
  opacity: 0.4;
  background-color: var(--app-primary-soft);
  border: 2px dashed var(--app-primary);
  border-radius: 14px;
  transform: scale(1.02);
}
</style>
