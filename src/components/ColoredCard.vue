<script setup lang="ts">
import type { Component } from 'vue';

const props = defineProps<{ icon: Component; title: string }>();
const { icon, title } = toRefs(props);
</script>

<template>
  <c-card class="colored-card">
    <n-icon class="icon" size="40" :component="icon" />
    <n-h3 class="title">
      <n-ellipsis>{{ title }}</n-ellipsis>
    </n-h3>

    <div class="description">
      <n-ellipsis :line-clamp="2" :tooltip="false">
        <slot />
      </n-ellipsis>
    </div>
  </c-card>
</template>

<style lang="less" scoped>
.colored-card {
  position: relative;
  overflow: hidden;
  border: none;
  border-radius: 14px;
  background: linear-gradient(125deg, #3730a3 0%, #4f46e5 48%, #0891b2 120%);
  color: #fff;
  box-shadow: 0 16px 36px -18px rgba(79, 70, 229, 0.75);

  &::before {
    content: '';
    position: absolute;
    width: 180px;
    height: 180px;
    right: -60px;
    top: -80px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    filter: blur(2px);
  }

  .icon {
    position: relative;
    opacity: 0.9;
  }

  .title {
    position: relative;
    color: #fff;
    margin: 6px 0;
    font-weight: 650;
  }

  .description {
    position: relative;
    opacity: 0.9;
    margin: 5px 0;
    line-height: 1.6;

    ::v-deep(a) {
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 2px;
      font-weight: 700;

      &:hover {
        opacity: 0.8;
      }
    }
  }
}
</style>
