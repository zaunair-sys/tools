<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import { NGlobalStyle, NMessageProvider, NNotificationProvider, darkTheme } from 'naive-ui';
import { darkThemeOverrides, lightThemeOverrides } from './themes';
import { layouts } from './layouts';
import { useStyleStore } from './stores/style.store';

const route = useRoute();
const layout = computed(() => route?.meta?.layout ?? layouts.base);
const styleStore = useStyleStore();

const theme = computed(() => (styleStore.isDarkTheme ? darkTheme : null));
const themeOverrides = computed(() => (styleStore.isDarkTheme ? darkThemeOverrides : lightThemeOverrides));

const { locale } = useI18n();

syncRef(
  locale,
  useStorage('locale', locale),
);
</script>

<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides">
    <a href="#main-content" class="skip-link">Skip to content</a>
    <NGlobalStyle />
    <NMessageProvider placement="bottom">
      <NNotificationProvider placement="bottom-right">
        <component :is="layout">
          <RouterView />
        </component>
      </NNotificationProvider>
    </NMessageProvider>
  </n-config-provider>
</template>

<style>
:root {
  color-scheme: light;
  --app-bg: #f8fafc;
  --app-surface: #ffffff;
  --app-surface-2: #f1f5f9;
  --app-border: #e2e8f0;
  --app-text: #0f172a;
  --app-text-muted: #64748b;
  --app-primary: #4f46e5;
  --app-primary-soft: #eef2ff;
  --app-accent: #06b6d4;
  --app-header-bg: rgba(248, 250, 252, 0.82);
  --app-shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px -8px rgba(15, 23, 42, 0.16);
  --app-shadow-md: 0 18px 40px -18px rgba(15, 23, 42, 0.28), 0 4px 12px -6px rgba(15, 23, 42, 0.12);
}

html.dark {
  color-scheme: dark;
  --app-bg: #0b1120;
  --app-surface: #111827;
  --app-surface-2: #1e293b;
  --app-border: #243044;
  --app-text: #e2e8f0;
  --app-text-muted: #94a3b8;
  --app-primary: #818cf8;
  --app-primary-soft: #312e81;
  --app-accent: #22d3ee;
  --app-header-bg: rgba(11, 17, 32, 0.82);
  --app-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3), 0 6px 18px -12px rgba(0, 0, 0, 0.6);
  --app-shadow-md: 0 20px 48px -20px rgba(0, 0, 0, 0.7), 0 4px 12px -6px rgba(0, 0, 0, 0.5);
}

html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--app-bg);
  color: var(--app-text);
  font-family: Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  transition: background-color 0.25s ease, color 0.25s ease;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

::selection {
  background-color: var(--app-primary-soft);
  color: var(--app-primary);
}

:focus-visible {
  outline: 2px solid var(--app-primary);
  outline-offset: 2px;
}

:where(input, select, textarea):not([class*='n-']):not(.input):not(.search-input):not([type='checkbox']):not([type='radio']):not([type='range']):not([type='color']):not([type='file']):not([type='hidden']):not([type='submit']):not([type='button']) {
  min-height: 38px;
  padding: 8px 12px;
  border: 1.5px solid var(--app-border);
  border-radius: 10px;
  background-color: var(--app-surface);
  color: var(--app-text);
  box-shadow: inset 0 1px 1px rgba(15, 23, 42, 0.04);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

:where(input, select, textarea):not([class*='n-']):not(.input):not(.search-input)::placeholder {
  color: var(--app-text-muted);
  opacity: 0.75;
}

:where(input, select, textarea):not([class*='n-']):not(.input):not(.search-input):hover {
  border-color: var(--app-primary) !important;
}

:where(input, select, textarea):not([class*='n-']):not(.input):not(.search-input):focus-visible {
  outline: none !important;
  border-color: var(--app-primary) !important;
  box-shadow: 0 0 0 4px var(--app-primary-soft), inset 0 1px 1px rgba(15, 23, 42, 0.04) !important;
}

:where(input, select, textarea):not([class*='n-']):not(.input):not(.search-input):disabled {
  cursor: not-allowed;
  opacity: 0.6;
  background-color: var(--app-surface-2);
}

:where(select):not([class*='n-']):not(.input):not(.search-input) {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 36px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: right 12px center !important;
  background-size: 14px 14px !important;
  cursor: pointer;
}

html.dark :where(select):not([class*='n-']):not(.input):not(.search-input) {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") !important;
}

:where(textarea):not([class*='n-']):not(.input):not(.search-input) {
  min-height: 84px;
  line-height: 1.55;
  resize: vertical;
}

.n-input,
.n-base-selection {
  border-radius: 11px !important;
  box-shadow: inset 0 1px 1px rgba(15, 23, 42, 0.04) !important;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease !important;
}

.n-input:hover,
.n-base-selection:hover {
  border-color: var(--app-primary) !important;
}

.n-input--focus,
.n-input:focus-within,
.n-base-selection--focus,
.n-base-selection:focus-within,
.n-base-selection--active {
  border-color: var(--app-primary) !important;
  box-shadow: 0 0 0 4px var(--app-primary-soft), inset 0 1px 1px rgba(15, 23, 42, 0.04) !important;
}

.n-input__input-el,
.n-input__textarea-el,
.n-base-selection-input__input {
  font-size: 13.5px;
  font-weight: 500;
}

.n-base-select-menu {
  border-radius: 14px !important;
  box-shadow: var(--app-shadow-md) !important;
  padding: 6px !important;
}

.n-base-select-menu-option {
  border-radius: 9px !important;
}

input[type='checkbox']:not(.n-checkbox-input) {
  -webkit-appearance: none;
  appearance: none;
  display: inline-grid;
  place-content: center;
  flex: none;
  width: 18px;
  height: 18px;
  margin: 0;
  border: 1.5px solid var(--app-border);
  border-radius: 6px;
  background: var(--app-surface);
  box-shadow: inset 0 1px 1px rgba(15, 23, 42, 0.06);
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

input[type='checkbox']:not(.n-checkbox-input)::before {
  width: 10px;
  height: 6px;
  border-bottom: 2px solid #fff;
  border-left: 2px solid #fff;
  content: '';
  opacity: 0;
  transform: rotate(-45deg) scale(0.3);
  transition: opacity 0.16s ease, transform 0.16s ease;
}

input[type='checkbox']:not(.n-checkbox-input):checked {
  border-color: transparent;
  background: linear-gradient(135deg, var(--app-primary), var(--app-accent));
  box-shadow: 0 0 0 3px var(--app-primary-soft), 0 6px 14px -6px var(--app-primary);
}

input[type='checkbox']:not(.n-checkbox-input):checked::before {
  opacity: 1;
  transform: rotate(-45deg) scale(1);
}

input[type='checkbox']:not(.n-checkbox-input):hover {
  border-color: var(--app-primary);
  transform: scale(1.06);
}

input[type='checkbox']:not(.n-checkbox-input):focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--app-primary-soft);
}

label:has(> input[type='checkbox']) {
  cursor: pointer;
  user-select: none;
}

.n-checkbox {
  align-items: center;
}

.n-checkbox-box {
  border: 1.5px solid var(--app-border) !important;
  border-radius: 7px !important;
  background: var(--app-surface) !important;
  box-shadow: inset 0 1px 1px rgba(15, 23, 42, 0.06);
  transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

.n-checkbox-box__border {
  border: none !important;
}

.n-checkbox:hover .n-checkbox-box {
  border-color: var(--app-primary) !important;
  transform: scale(1.06);
}

.n-checkbox--checked .n-checkbox-box {
  border-color: transparent !important;
  background: linear-gradient(135deg, var(--app-primary), var(--app-accent)) !important;
  box-shadow: 0 0 0 3px var(--app-primary-soft), 0 6px 14px -6px var(--app-primary) !important;
}

.n-checkbox--checked .n-checkbox-icon {
  color: #fff !important;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35));
}

.n-checkbox__label {
  font-weight: 600;
  letter-spacing: -0.01em;
}

.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 1000;
  padding: 8px 14px;
  border-radius: 8px;
  background-color: var(--app-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-150%);
  transition: transform 0.2s ease;

  &:focus {
    transform: translateY(0);
  }
}

a {
  color: inherit;
}

button,
input,
textarea,
select {
  font: inherit;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-thumb {
  background-color: var(--app-border);
  border: 3px solid transparent;
  border-radius: 999px;
  background-clip: padding-box;
}

::-webkit-scrollbar-thumb:hover {
  background-color: var(--app-text-muted);
}

::-webkit-scrollbar-track {
  background: transparent;
}
</style>
