<script setup lang="ts">
import { useVModel } from '@vueuse/core';
import { useCopy } from '@/composable/copy';

const props = defineProps<{ value: string }>();
const emit = defineEmits(['update:value']);

const value = useVModel(props, 'value', emit);
const { copy, isJustCopied } = useCopy({ source: value, createToast: false });
const tooltipText = computed(() => isJustCopied.value ? 'Copied!' : 'Copy to clipboard');
</script>

<template>
  <c-input-text v-model:value="value">
    <template #suffix>
      <c-tooltip :tooltip="tooltipText">
        <c-button circle variant="text" size="small" class="copy-button" :class="{ copied: isJustCopied }" @click="copy()">
          <icon-mdi-check v-if="isJustCopied" />
          <icon-mdi-content-copy v-else />
        </c-button>
      </c-tooltip>
    </template>
  </c-input-text>
</template>

<style scoped lang="less">
.copy-button {
  transition: color 0.2s ease, background-color 0.2s ease;

  &.copied {
    color: #059669;
    background-color: var(--app-primary-soft);
  }
}
</style>
