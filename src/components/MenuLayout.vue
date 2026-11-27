<script setup lang="ts">
import { useStyleStore } from '@/stores/style.store';

const styleStore = useStyleStore();
const { isMenuCollapsed, isSmallScreen } = toRefs(styleStore);
const siderPosition = computed(() => (isSmallScreen.value ? 'absolute' : 'static'));
</script>

<template>
  <n-layout class="app-shell" has-sider>
    <n-layout-sider
      class="app-sider"
      bordered
      collapse-mode="width"
      :collapsed-width="0"
      :width="264"
      :collapsed="isMenuCollapsed"
      :show-trigger="false"
      :native-scrollbar="false"
      :position="siderPosition"
    >
      <slot name="sider" />
    </n-layout-sider>
    <n-layout class="app-main" :native-scrollbar="false">
      <header v-if="$slots.header" class="app-header">
        <slot name="header" />
      </header>
      <main id="main-content" class="app-content">
        <slot />
      </main>
      <div v-show="isSmallScreen && !isMenuCollapsed" class="overlay" @click="isMenuCollapsed = true" />
    </n-layout>
  </n-layout>
</template>

<style lang="less" scoped>
.app-shell,
.n-layout {
  height: 100vh;
}

.app-sider {
  z-index: 30;
  box-shadow: 1px 0 0 var(--app-border);
}

.overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  cursor: pointer;
  z-index: 25;
}

.app-main {
  background-color: var(--app-bg);

  ::v-deep(.n-layout-scroll-container) {
    display: flex;
    flex-direction: column;
  }
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  flex: none;
  padding: 12px 28px;
  background-color: var(--app-header-bg);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border-bottom: 1px solid var(--app-border);
}

.app-content {
  flex: 1;
  width: 100%;
  max-width: 1680px;
  margin: 0 auto;
  padding: 28px;
}

@media (max-width: 700px) {
  .app-header {
    padding: 10px 14px;
  }

  .app-content {
    padding: 18px 14px 32px;
  }
}
</style>
