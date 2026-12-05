<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Page not found - Allinonekit',
  meta: [
    { name: 'description', content: 'Page not found. The page you are looking for could not be found. Browse the free online developer tools on the Allinonekit home page to find what you need.' },
    { name: 'keywords', content: 'page not found, 404, allinonekit, developer tools, free online tools' },
    { name: 'robots', content: 'noindex' },
  ],
});
</script>

<template>
  <div class="not-found">
    <c-card class="not-found-card">
      <div class="not-found-code">
        404
      </div>
      <div class="not-found-icon">
        <icon-mdi:kettle-steam-outline />
      </div>

      <h1>404 Not Found</h1>
      <p class="not-found-lead">
        Sorry, the page you're looking for doesn't exist.
      </p>
      <p class="not-found-hint">
        Maybe it was moved or removed?
      </p>

      <c-button type="primary" round class="not-found-button" to="/">
        Back to home
      </c-button>
    </c-card>
  </div>
</template>

<style scoped lang="less">
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.not-found-card {
  position: relative;
  overflow: hidden;
  max-width: 480px;
  width: 100%;
  padding: 44px 36px 40px;
  text-align: center;
}

.not-found-code {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--app-primary);
  font-size: 150px;
  font-weight: 800;
  letter-spacing: -0.08em;
  line-height: 1;
  opacity: 0.07;
  pointer-events: none;
}

.not-found-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin: 0 auto 18px;
  border-radius: 18px;
  background: linear-gradient(135deg, var(--app-primary-soft), var(--app-surface-2));
  color: var(--app-primary);
  font-size: 34px;
}

h1 {
  margin: 0 0 10px;
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.035em;
}

.not-found-lead {
  margin: 0 0 4px;
  color: var(--app-text-muted);
}

.not-found-hint {
  margin: 0 0 24px;
  color: var(--app-text-muted);
  font-size: 12px;
  opacity: 0.8;
}

.not-found-button {
  background-color: #4f46e5 !important;
  color: #fff !important;
}
</style>
