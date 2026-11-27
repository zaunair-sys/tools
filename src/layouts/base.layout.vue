<script lang="ts" setup>
import { NIcon } from 'naive-ui';

import { RouterLink, useRoute } from 'vue-router';
import { Heart, Home2, Menu2 } from '@vicons/tabler';

import { storeToRefs } from 'pinia';
import MenuLayout from '../components/MenuLayout.vue';
import NavbarButtons from '../components/NavbarButtons.vue';
import { useStyleStore } from '@/stores/style.store';
import { config } from '@/config';
import type { ToolCategory } from '@/tools/tools.types';
import { formatToolName, useToolStore } from '@/tools/tools.store';
import { useTracker } from '@/modules/tracker/tracker.services';
import CollapsibleToolMenu from '@/components/CollapsibleToolMenu.vue';

const styleStore = useStyleStore();
const version = config.app.version;
const commitSha = config.app.lastCommitSha.slice(0, 7);

const { tracker } = useTracker();
const { t } = useI18n();
const route = useRoute();

const toolStore = useToolStore();
const { favoriteTools, toolsByCategory } = storeToRefs(toolStore);

const tools = computed<ToolCategory[]>(() => [
  ...(favoriteTools.value.length > 0 ? [{ name: t('tools.categories.favorite-tools'), components: favoriteTools.value }] : []),
  ...toolsByCategory.value,
]);

const topbarLabel = computed(() => {
  if (route.meta.isTool) {
    return formatToolName(String(route.meta.name));
  }

  return route.name === 'about' ? t('home.nav.aboutLabel') : t('home.workspace', 'Workspace');
});
</script>

<template>
  <MenuLayout class="menu-layout" :class="{ isSmallScreen: styleStore.isSmallScreen }">
    <template #sider>
      <div class="sidebar">
        <RouterLink to="/" class="brand">
          <span class="brand-mark">
            <icon-mdi:tools />
          </span>
          <span class="brand-copy">
            <strong>IT Tools</strong>
            <small>{{ $t('home.subtitle') }}</small>
          </span>
        </RouterLink>

        <div class="sidebar-scroll pretty-scrollbar">
          <div v-if="styleStore.isSmallScreen" class="mobile-actions">
            <locale-selector w="100%" />
            <div flex justify-center>
              <NavbarButtons />
            </div>
          </div>

          <div class="sidebar-label">
            <span>{{ $t('home.browse', 'Browse tools') }}</span>
            <span class="sidebar-count">{{ toolStore.tools.length }}</span>
          </div>

          <CollapsibleToolMenu :tools-by-category="tools" />
        </div>

        <footer class="sidebar-footer">
          <div class="footer-version">
            IT-Tools
            <c-link target="_blank" rel="noopener" :href="`https://github.com/CorentinTh/it-tools/tree/v${version}`">
              v{{ version }}
            </c-link>
            <template v-if="commitSha && commitSha.length > 0">
              <span class="footer-dot">·</span>
              <c-link
                target="_blank"
                rel="noopener"
                type="primary"
                :href="`https://github.com/CorentinTh/it-tools/tree/${commitSha}`"
              >
                {{ commitSha }}
              </c-link>
            </template>
          </div>
          <div class="footer-credit">
            © {{ new Date().getFullYear() }}
            <c-link target="_blank" rel="noopener" href="https://corentin.tech?utm_source=it-tools&utm_medium=footer">
              Corentin Thomasset
            </c-link>
          </div>
        </footer>
      </div>
    </template>

    <template #header>
      <div class="topbar">
        <div class="topbar-start">
          <c-button
            circle
            variant="text"
            class="icon-button"
            :aria-label="$t('home.toggleMenu')"
            @click="styleStore.isMenuCollapsed = !styleStore.isMenuCollapsed"
          >
            <NIcon size="21" :component="Menu2" />
          </c-button>

          <c-tooltip :tooltip="$t('home.home')" position="bottom">
            <c-button to="/" circle variant="text" class="icon-button" :aria-label="$t('home.home')">
              <NIcon size="21" :component="Home2" />
            </c-button>
          </c-tooltip>

          <span class="topbar-divider" />
          <span class="topbar-page">{{ topbarLabel }}</span>

          <c-tooltip v-if="config.app.env === 'development'" :tooltip="$t('home.uiLib')" position="bottom">
            <c-button to="/c-lib" circle variant="text" class="icon-button" :aria-label="$t('home.uiLib')">
              <icon-mdi:brush-variant text-19px />
            </c-button>
          </c-tooltip>
        </div>

        <div class="topbar-search">
          <command-palette />
        </div>

        <div class="topbar-end">
          <locale-selector v-if="!styleStore.isSmallScreen" />
          <NavbarButtons v-if="!styleStore.isSmallScreen" />

          <c-tooltip position="bottom" :tooltip="$t('home.support')">
            <c-button
              round
              href="https://www.buymeacoffee.com/cthmsst"
              rel="noopener"
              target="_blank"
              class="support-button"
              :bordered="false"
              @click="() => tracker.trackEvent({ eventName: 'Support button clicked' })"
            >
              <NIcon :component="Heart" size="17" />
              <span class="support-label">{{ $t('home.buyMeACoffee') }}</span>
            </c-button>
          </c-tooltip>
        </div>
      </div>
    </template>

    <slot />
  </MenuLayout>
</template>

<style lang="less" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: var(--app-surface);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 20px 18px;
  text-decoration: none;
  color: var(--app-text);
  border-bottom: 1px solid var(--app-border);

  .brand-mark {
    display: grid;
    place-items: center;
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    color: #fff;
    font-size: 22px;
    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 55%, #06b6d4 140%);
    box-shadow: 0 8px 18px -8px rgba(79, 70, 229, 0.75);
  }

  .brand-copy {
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.02em;
      line-height: 1.2;
    }

    small {
      margin-top: 2px;
      color: var(--app-text-muted);
      font-size: 11.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
}

.sidebar-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 14px 24px;
}

.mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--app-border);
}

.sidebar-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px 8px;
  color: var(--app-text-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  .sidebar-count {
    padding: 1px 7px;
    border-radius: 999px;
    background-color: var(--app-surface-2);
    color: var(--app-text-muted);
    font-size: 10px;
    letter-spacing: 0;
  }
}

.sidebar-footer {
  flex: none;
  padding: 14px 20px 18px;
  border-top: 1px solid var(--app-border);
  color: var(--app-text-muted);
  font-size: 11px;
  line-height: 1.7;
  text-align: center;

  .footer-dot {
    margin: 0 4px;
  }

  .footer-credit {
    margin-top: 2px;
    opacity: 0.85;
  }
}

.topbar {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 44px;
}

.topbar-start,
.topbar-end {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.topbar-start {
  min-width: 0;
}

.topbar-divider {
  width: 1px;
  height: 20px;
  margin: 0 8px;
  background-color: var(--app-border);
}

.topbar-page {
  color: var(--app-text-muted);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}

.topbar-search {
  flex: 1;
  min-width: 0;
  max-width: 560px;
  margin: 0 auto;
}

.topbar-end {
  gap: 6px;
}

.icon-button {
  color: var(--app-text-muted);
}

.support-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 16px;
  border: none;
  border-radius: 999px;
  color: #fff !important;
  font-weight: 600;
  font-size: 13px;
  background: linear-gradient(120deg, #4f46e5 0%, #6366f1 55%, #06b6d4 140%);
  box-shadow: 0 8px 20px -10px rgba(79, 70, 229, 0.8);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
    box-shadow: 0 12px 24px -10px rgba(79, 70, 229, 0.9);
  }
}

@media (max-width: 1100px) {
  .topbar-page,
  .topbar-divider {
    display: none;
  }
}

@media (max-width: 900px) {
  .support-label {
    display: none;
  }

  .support-button {
    width: 38px;
    padding: 0;
    justify-content: center;
  }
}
</style>
