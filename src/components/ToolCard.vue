<script setup lang="ts">
import { useThemeVars } from 'naive-ui';
import FavoriteButton from './FavoriteButton.vue';
import type { Tool } from '@/tools/tools.types';

const props = defineProps<{ tool: Tool & { category: string } }>();
const { tool } = toRefs(props);
const theme = useThemeVars();
</script>

<template>
  <router-link :to="tool.path" class="tool-card-link">
    <c-card class="tool-card">
      <div class="tool-card-top">
        <span class="tool-icon">
          <n-icon :component="tool.icon" size="24" />
        </span>

        <div class="tool-card-actions">
          <span v-if="tool.isNew" class="new-badge" :style="{ 'background-color': theme.primaryColor }">
            {{ $t('toolCard.new') }}
          </span>
          <FavoriteButton :tool="tool" />
        </div>
      </div>

      <div class="tool-name">
        {{ tool.name }}
      </div>
      <div class="tool-description">
        {{ tool.description }}
      </div>

      <span class="tool-card-arrow" aria-hidden="true">↗</span>
    </c-card>
  </router-link>
</template>

<style scoped lang="less">
.tool-card-link {
  display: block;
  height: 100%;
  text-decoration: none;
  color: inherit;
  border-radius: 14px;
}

.tool-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 168px;
  padding: 18px 18px 20px;
  overflow: hidden;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(600px circle at 100% 0%, var(--app-primary-soft), transparent 45%);
    opacity: 0;
    transition: opacity 0.22s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: var(--app-primary);
    box-shadow: var(--app-shadow-md);

    &::after {
      opacity: 0.7;
    }

    .tool-icon {
      color: var(--app-primary);
      background-color: var(--app-primary-soft);
    }

    .tool-card-arrow {
      opacity: 1;
      transform: translate(0, 0);
    }
  }

  .tool-card-top {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  .tool-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 11px;
    background-color: var(--app-surface-2);
    color: var(--app-text-muted);
    transition: color 0.22s ease, background-color 0.22s ease;
  }

  .tool-card-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .new-badge {
    padding: 2px 9px;
    border-radius: 999px;
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .tool-name {
    position: relative;
    z-index: 1;
    margin-top: 16px;
    color: var(--app-text);
    font-size: 15px;
    font-weight: 650;
    letter-spacing: -0.015em;
    line-height: 1.35;
  }

  .tool-description {
    position: relative;
    z-index: 1;
    margin-top: 6px;
    color: var(--app-text-muted);
    font-size: 12.5px;
    line-height: 1.55;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .tool-card-arrow {
    position: absolute;
    right: 18px;
    bottom: 14px;
    color: var(--app-primary);
    font-size: 16px;
    opacity: 0;
    transform: translate(-4px, 4px);
    transition: opacity 0.22s ease, transform 0.22s ease;
  }
}
</style>
