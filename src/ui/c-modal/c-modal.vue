<script setup lang="ts">
import { useTheme } from './c-modal.theme';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<{ open?: boolean; centered?: boolean }>(), {
  open: false,
  centered: true,
});

const emit = defineEmits(['update:open']);

const isOpen = useVModel(props, 'open', emit, { passive: true });

const { centered } = toRefs(props);

function close() {
  isOpen.value = false;
}

function open() {
  isOpen.value = true;
}

function toggle() {
  isOpen.value = !isOpen.value;
}

defineExpose({
  close,
  open,
  toggle,
  isOpen,
});

const theme = useTheme();
const modal = ref();

onClickOutside(modal, () => {
  if (isOpen.value) {
    close();
  }
});
</script>

<template>
  <transition>
    <div v-if="isOpen" class="c-modal--overlay" fixed left-0 top-0 z-100 h-full w-full flex justify-center px-2 :class="{ 'items-center': centered }">
      <div ref="modal" class="c-modal--container" v-bind="$attrs" max-w-xl w-full flex-grow rounded-2xl pa-24px>
        <slot />
      </div>
    </div>
  </transition>
</template>

<style scoped lang="less">
.c-modal--overlay {
  background-color: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(6px);
  padding-top: 10vh;

  &.items-center {
    padding-top: 10px;
  }
}

.c-modal--container {
  background-color: v-bind('theme.background');
  border: 1px solid var(--app-border);
  box-shadow: 0 32px 80px -24px rgba(15, 23, 42, 0.5);
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
}

.v-enter-active .c-modal--container,
.v-leave-active .c-modal--container {
  transition: transform 0.2s ease-in-out;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}

.v-enter-from .c-modal--container,
.v-leave-to .c-modal--container {
  transform: translateY(-8px) scale(0.98);
}
</style>
