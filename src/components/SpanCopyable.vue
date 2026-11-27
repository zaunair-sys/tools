<script setup lang="ts">
import { useCopy } from '@/composable/copy';

const props = withDefaults(defineProps<{ value?: string }>(), { value: '' });
const { value } = toRefs(props);

const initialText = 'Copy to clipboard';

const { copy, isJustCopied } = useCopy({ source: value, createToast: false });
const tooltipText = computed(() => isJustCopied.value ? 'Copied!' : initialText);
</script>

<template>
  <c-tooltip :tooltip="tooltipText">
    <span class="span-copyable" :class="{ copied: isJustCopied }" @click="copy()">
      {{ value }}
      <icon-mdi-check v-if="isJustCopied" class="copy-indicator" />
      <icon-mdi-content-copy v-else class="copy-indicator" />
    </span>
  </c-tooltip>
</template>

<style scoped lang="less">
.span-copyable {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 6px;
  margin: -2px -6px;
  border-radius: 6px;
  cursor: pointer;
  font-family: "JetBrains Mono", "SFMono-Regular", Consolas, monospace;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: var(--app-surface-2);
  }

  &.copied {
    color: #059669;
    background-color: var(--app-primary-soft);
  }

  .copy-indicator {
    font-size: 13px;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &:hover .copy-indicator,
  &.copied .copy-indicator {
    opacity: 0.75;
  }
}
</style>
