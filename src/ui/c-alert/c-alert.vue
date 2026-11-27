<script lang="ts" setup>
import { useTheme } from './c-alert.theme';

const props = withDefaults(defineProps<{ type?: 'warning'; title?: string }>(), { type: 'warning', title: undefined });
const { type, title } = toRefs(props);

const theme = useTheme();
const variantTheme = computed(() => theme.value[type.value]);
</script>

<template>
  <div class="c-alert" flex items-center pa-4>
    <div class="c-alert--icon" mr-3 text-32px>
      <slot name="icon">
        <component :is="variantTheme.icon" />
      </slot>
    </div>

    <div class="c-alert--content">
      <div v-if="title" class="c-alert--title" text-14px fw-700>
        {{ title }}
      </div>
      <slot />
    </div>
  </div>
</template>

<style lang="less" scoped>
.c-alert {
  background-color: v-bind('variantTheme.backgroundColor');
  border: 1px solid v-bind('variantTheme.borderColor');
  border-left: 3px solid v-bind('variantTheme.borderColor');
  border-radius: 12px;
  color: v-bind('variantTheme.textColor');
  font-size: inherit;
  line-height: 1.6;
  padding-left: 16px;

  .c-alert--icon {
    opacity: 0.9;
  }

  .c-alert--title {
    margin-bottom: 2px;
  }
}
</style>
