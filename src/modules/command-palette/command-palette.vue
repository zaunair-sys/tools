<script setup lang="ts">
import { storeToRefs } from 'pinia';
import _ from 'lodash';
import { useCommandPaletteStore } from './command-palette.store';
import type { PaletteOption } from './command-palette.types';

const inputRef = ref();
const router = useRouter();
const isMac = computed(() => window.navigator.userAgent.toLowerCase().includes('mac'));

const commandPaletteStore = useCommandPaletteStore();
const { searchPrompt, filteredSearchResult, isOpen } = storeToRefs(commandPaletteStore);

const keys = useMagicKeys({
  passive: false,
  onEventFired(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && e.type === 'keydown') {
      e.preventDefault();
    }
  },
});

whenever(isOpen, () => inputRef.value?.focus());
whenever(keys.ctrl_k, open);
whenever(keys.meta_k, open);
whenever(keys.escape, close);

function open() {
  commandPaletteStore.openPalette();
}

function close() {
  commandPaletteStore.closePalette();
}

const selectedOptionIndex = ref(0);

function handleKeydown(event: KeyboardEvent) {
  const { key } = event;
  const isEnterPressed = key === 'Enter';
  const isArrowUpOrDown = ['ArrowUp', 'ArrowDown'].includes(key);
  const isArrowDown = key === 'ArrowDown';

  if (isArrowUpOrDown) {
    const increment = isArrowDown ? 1 : -1;
    const maxIndex = Math.max(_.chain(filteredSearchResult.value).values().flatten().size().value() - 1, 0);

    selectedOptionIndex.value = Math.min(Math.max(selectedOptionIndex.value + increment, 0), maxIndex);

    return;
  }

  if (isEnterPressed) {
    const option = _.chain(filteredSearchResult.value)
      .values()
      .flatten()
      .nth(selectedOptionIndex.value)
      .value();

    activateOption(option);
  }
}

function getOptionIndex(option: PaletteOption) {
  return _.chain(filteredSearchResult.value)
    .values()
    .flatten()
    .findIndex(o => o === option)
    .value();
}

function activateOption(option: PaletteOption) {
  if (!option) {
    return;
  }

  const { closeOnSelect } = option;

  if (option.action) {
    option.action();

    if (closeOnSelect) {
      close();
    }

    return;
  }

  const closeAfterNavigation = closeOnSelect || _.isUndefined(closeOnSelect);

  if (option.to) {
    router.push(option.to);

    if (closeAfterNavigation) {
      close();
    }
    return;
  }

  if (option.href) {
    window.open(option.href, '_blank');

    if (closeAfterNavigation) {
      close();
    }
  }
}
</script>

<template>
  <div flex-1>
    <button class="palette-trigger" type="button" @click="open">
      <icon-mdi-search class="palette-trigger-icon" />
      <span class="palette-trigger-label">{{ 'Search tools, commands...' }} tools, commands...</span>
      <kbd class="palette-kbd">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
    </button>

    <c-modal v-model:open="isOpen" class="palette-modal" shadow-xl important:max-w-650px important:pa-12px @keydown="handleKeydown">
      <c-input-text ref="inputRef" v-model:value="searchPrompt" raw-text placeholder="Type to search a tool or a command..." autofocus clearable />

      <div v-for="(options, category) in filteredSearchResult" :key="category" class="palette-group">
        <div class="palette-group-title">
          {{ category }}
        </div>
        <command-palette-option
          v-for="option in options"
          :key="option.name"
          :option="option"
          :selected="selectedOptionIndex === getOptionIndex(option)"
          @activated="activateOption"
        />
      </div>
    </c-modal>
  </div>
</template>

<style scoped lang="less">
.palette-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 40px;
  padding: 0 10px 0 14px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;
  text-align: left;
  font-size: 13px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: var(--app-primary);
    box-shadow: var(--app-shadow-sm);
  }

  .palette-trigger-icon {
    flex: none;
    font-size: 18px;
  }

  .palette-trigger-label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .palette-kbd {
    flex: none;
    padding: 3px 8px;
    border: 1px solid var(--app-border);
    border-radius: 6px;
    background-color: var(--app-surface-2);
    color: var(--app-text-muted);
    font-family: inherit;
    font-size: 11px;
    line-height: 1.2;
  }
}

.c-input-text {
  font-size: 18px;

  ::v-deep(.input-wrapper) {
    padding: 4px;
    padding-left: 18px;
  }
}

.palette-group {
  margin-top: 12px;
}

.palette-group-title {
  margin: 12px 12px 4px;
  color: var(--app-primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.c-modal--overlay {
  align-items: flex-start !important;
  padding-top: 90px;
}
</style>
