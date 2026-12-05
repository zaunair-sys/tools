<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'About - Allinonekit',
  meta: [
    { name: 'description', content: 'Learn about Allinonekit, a free and open-source collection of 100+ browser-based tools for developers and IT professionals. All tools run in your browser.' },
    { name: 'keywords', content: 'about allinonekit, free developer tools, open source tools, browser tools, privacy first tools' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/about' },
  ],
});

const aboutContent = `
# About Allinonekit

Allinonekit is a free, open-source collection of 100+ browser-based tools for developers and IT professionals. All tools run entirely in your browser - no installation required, no data leaves your device.

## What is Allinonekit?

Allinonekit provides a comprehensive toolbox of browser-based tools for developers and IT professionals. From text processing and image manipulation to cryptography and data validation, all tools are designed to run entirely in your browser without any installation.

## How does it work?

All tools run entirely in your browser using JavaScript. No data, inputs, or results are sent to any server. Your privacy is completely protected - everything stays on your device.

## Is it really free?

Yes, completely free. No hidden fees, no premium versions, no trial periods. All tools are free to use, including for commercial purposes.

## Who maintains it?

Allinonekit is developed by Corentin Thomasset and maintained by the open-source community. The project is hosted on GitHub.

## Support the project

Allinonekit is free, but hosting and domains cost money. You can support us via:
- [Patreon / Buy Me a Coffee](https://www.buymeacoffee.com/cthmsst)
- Starring on [GitHub](https://github.com/CorentinTh/it-tools)
- Sharing Allinonekit with colleagues
- Contributing code or translations
`;
</script>

<template>
  <div class="about-page">
    <header class="about-header">
      <span class="section-label">Workspace</span>
      <h1>About Allinonekit</h1>
      <p>A free, open-source toolbox built for people who work with technology.</p>
    </header>

    <c-card class="about-card">
      <c-markdown :markdown="aboutContent" />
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
