<script setup lang="ts">
import { IconBrandX, IconInfoCircle, IconMoon, IconSun } from '@tabler/icons-vue';
import { useStyleStore } from '@/stores/style.store';

const styleStore = useStyleStore();
const { isDarkTheme } = toRefs(styleStore);
</script>

<template>
  <c-tooltip :tooltip="isDarkTheme ? 'Light mode' : 'Dark mode'" position="bottom">
    <c-button circle variant="text" class="icon-button" :aria-label="isDarkTheme ? 'Light mode' : 'Dark Mode'" @click="() => styleStore.toggleDark()">
      <n-icon v-if="isDarkTheme" size="20" :component="IconSun" />
      <n-icon v-else size="20" :component="IconMoon" />
    </c-button>
  </c-tooltip>

  <c-tooltip :tooltip="isDarkTheme ? 'Light mode' : 'Dark mode'" position="bottom">
    <c-button circle variant="text" class="icon-button" :aria-label="isDarkTheme ? 'Dark mode' : 'Light mode'" @click="() => styleStore.toggleDark()">
      <n-icon v-if="isDarkTheme" size="20" :component="IconSun" />
      <n-icon v-else size="20" :component="IconMoon" />
    </c-button>
  </c-tooltip>
</template>

<style lang="less" scoped>
.n-button {
  &:not(:last-child) {
    margin-right: 5px;
  }
}
</style>
