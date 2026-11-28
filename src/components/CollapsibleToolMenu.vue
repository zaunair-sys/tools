<script setup lang="ts">
import { useStorage } from '@vueuse/core';
import { RouterLink, useRoute } from 'vue-router';
import MenuIconItem from './MenuIconItem.vue';
import type { Tool, ToolCategory } from '@/tools/tools.types';

const props = withDefaults(defineProps<{ toolsByCategory?: ToolCategory[] }>(), { toolsByCategory: () => [] });
const { toolsByCategory } = toRefs(props);
const route = useRoute();

const makeLabel = (tool: Tool) => () => h(RouterLink, { to: tool.path }, { default: () => tool.name });
const makeIcon = (tool: Tool) => () => h(MenuIconItem, { tool });

const collapsedCategories = useStorage<Record<string, boolean>>(
  'menu-tool-option:collapsed-categories',
  {},
  undefined,
  {
    deep: true,
    serializer: {
      read: v => (v ? JSON.parse(v) : null),
      write: v => JSON.stringify(v),
    },
  },
);

function toggleCategoryCollapse({ name }: { name: string }) {
  collapsedCategories.value[name] = !collapsedCategories.value[name];
}

const query = ref('');

const filteredCategories = computed(() => {
  const search = query.value.trim().toLowerCase();

  return toolsByCategory.value
    .map(({ name, components }) => ({
      name,
      components: search
        ? components.filter(tool =>
          tool.name.toLowerCase().includes(search)
          || tool.description.toLowerCase().includes(search)
          || tool.keywords.some(keyword => keyword.toLowerCase().includes(search)))
        : components,
    }))
    .filter(category => category.components.length > 0);
});

const menuOptions = computed(() =>
  filteredCategories.value.map(({ name, components }) => ({
    name,
    isCollapsed: query.value ? false : collapsedCategories.value[name],
    tools: components.map(tool => ({
      label: makeLabel(tool),
      icon: makeIcon(tool),
      key: tool.path,
    })),
  })),
);
</script>

<template>
  <div class="sidebar-filter">
    <icon-mdi-search class="filter-icon" />
    <input v-model="query" type="search" :placeholder="$t('home.filterTools', 'Filter tools...')" :aria-label="$t('home.filterTools', 'Filter tools')">
    <button v-if="query" type="button" class="filter-clear" :aria-label="$t('home.clearFilter', 'Clear filter')" @click="query = ''">
      <icon-mdi-close />
    </button>
  </div>

  <div v-if="menuOptions.length === 0" class="filter-empty">
    <icon-mdi-magnify />
    <span>{{ $t('home.noToolsFound', 'No tools found') }}</span>
  </div>

  <nav v-else class="tool-nav">
    <div v-for="{ name, tools, isCollapsed } of menuOptions" :key="name" class="nav-group">
      <button class="nav-group-header" type="button" @click="toggleCategoryCollapse({ name })">
        <span class="chevron" :class="{ open: !isCollapsed }">
          <icon-mdi-chevron-right />
        </span>
        <span class="nav-group-name">{{ name }}</span>
        <span class="nav-group-count">{{ tools.length }}</span>
      </button>

      <n-collapse-transition :show="!isCollapsed">
        <div class="nav-items">
          <n-menu
            class="menu"
            :value="route.path"
            :collapsed-width="64"
            :collapsed-icon-size="22"
            :options="tools"
            :indent="10"
            :default-expand-all="true"
          />
        </div>
      </n-collapse-transition>
    </div>
  </nav>
</template>

<style scoped lang="less">
.sidebar-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin-bottom: 16px;
  padding-left: 10px;
  border: 1px solid var(--app-border);
  border-radius: 10px;
  background-color: var(--app-surface-2);
  color: var(--app-text-muted);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus-within {
    border-color: var(--app-primary);
    box-shadow: 0 0 0 3px var(--app-primary-soft);
  }

  .filter-icon {
    flex: none;
    font-size: 16px;
  }

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--app-text);
    font-family: inherit;
    font-size: 12.5px;

    &::placeholder {
      color: var(--app-text-muted);
    }

    &::-webkit-search-cancel-button {
      display: none;
    }
  }

  .filter-clear {
    display: grid;
    place-items: center;
    flex: none;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--app-text-muted);
    cursor: pointer;
    font-size: 14px;

    &:hover {
      background-color: var(--app-surface);
      color: var(--app-text);
    }
  }
}

.filter-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 28px 8px;
  color: var(--app-text-muted);
  font-size: 12px;
  text-align: center;

  > svg {
    font-size: 24px;
    opacity: 0.5;
  }
}

.tool-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nav-group-header {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--app-text);
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  text-align: left;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: var(--app-surface-2);
  }

  .chevron {
    display: inline-flex;
    color: var(--app-text-muted);
    font-size: 15px;
    line-height: 1;
    transition: transform 0.2s ease;

    &.open {
      transform: rotate(90deg);
    }
  }

  .nav-group-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .nav-group-count {
    color: var(--app-text-muted);
    font-size: 10px;
    font-weight: 500;
    opacity: 0.8;
  }
}

.nav-items {
  margin: 4px 0 0 17px;
  padding-left: 8px;
  border-left: 1px solid var(--app-border);

  .menu {
    ::v-deep(.n-menu-item-content::before) {
      left: 0;
      right: 0;
      border-radius: 8px;
    }

    ::v-deep(.n-menu-item) {
      margin: 1px 0;
    }

    ::v-deep(.n-menu-item-content-header a) {
      font-size: 13px;
      text-decoration: none;
    }
  }
}
</style>
