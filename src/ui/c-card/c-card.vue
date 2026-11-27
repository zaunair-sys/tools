<script lang="ts" setup>
import { useTheme } from './c-card.theme';

const props = defineProps<{
  title?: string
}>();

const { title } = toRefs(props);

const theme = useTheme();
</script>

<template>
  <div class="c-card">
    <div v-if="title" class="c-card-title">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<style lang="less" scoped>
.c-card {
  position: relative;
  background-color: v-bind('theme.backgroundColor');
  border: 1px solid var(--app-border);
  border-radius: 18px;
  padding: 24px;
  box-shadow: var(--app-shadow-sm);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

  &::before {
    position: absolute;
    top: -1px;
    right: 22px;
    left: 22px;
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--app-primary), var(--app-accent));
    content: '';
    opacity: 0.7;
  }

  &:hover {
    border-color: color-mix(in srgb, var(--app-primary) 28%, var(--app-border));
    box-shadow: var(--app-shadow-md);
  }

  &-title {
    color: v-bind('theme.titleColor');
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.01em;
    margin-bottom: 18px;
  }
}
</style>
