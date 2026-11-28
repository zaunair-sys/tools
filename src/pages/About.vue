<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({ title: 'About - Allinonekit' });
</script>

<template>
  <div class="about-page">
    <header class="about-header">
      <span class="section-label">{{ $t('home.workspace', 'Workspace') }}</span>
      <h1>{{ $t('about.heading', 'About Allinonekit') }}</h1>
      <p>{{ $t('about.subtitle', 'A free, open-source toolbox built for people who work with technology.') }}</p>
    </header>

    <c-card class="about-card">
      <c-markdown :markdown="$t('about.content')" />
    </c-card>
  </div>
</template>

<style scoped lang="less">
.about-page {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

.about-header {
  margin-bottom: 28px;
  text-align: center;

  h1 {
    margin: 6px 0 8px;
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 750;
    letter-spacing: -0.04em;
    line-height: 1.15;
  }

  p {
    margin: 0;
    color: var(--app-text-muted);
    font-size: 14px;
  }
}

.about-card {
  padding: 30px 34px;
}

.section-label {
  color: var(--app-primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

@media (max-width: 700px) {
  .about-card {
    padding: 20px;
  }
}
</style>
