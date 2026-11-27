<script lang="ts" setup>
import _ from 'lodash';
import type { CKeyValueListItems } from './c-key-value-list.types';

const props = withDefaults(defineProps<{ items?: CKeyValueListItems }>(), { items: () => [] });
const { items } = toRefs(props);

const formattedItems = computed(() => items.value.filter(item => !_.isNil(item.value) || !item.hideOnNil));
</script>

<template>
  <div class="c-key-value-list">
    <div v-for="item in formattedItems" :key="item.label" class="c-key-value-list__item">
      <div class="c-key-value-list__key">
        {{ item.label }}
      </div>

      <c-key-value-list-item :item="item" class="c-key-value-list__value" />
    </div>
  </div>
</template>

<style lang="less" scoped>
.c-key-value-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.c-key-value-list__item {
  display: grid;
  grid-template-columns: minmax(120px, 0.9fr) minmax(0, 1.6fr);
  align-items: baseline;
  gap: 16px;
  padding: 10px 14px;
  border: 1px solid var(--app-border);
  border-radius: 10px;
  background-color: var(--app-surface-2);
}

.c-key-value-list__key {
  color: var(--app-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}

.c-key-value-list__value {
  min-width: 0;
  color: var(--app-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

@media (max-width: 640px) {
  .c-key-value-list__item {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
