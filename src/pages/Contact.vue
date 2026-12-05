<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Contact Us - Allinonekit',
  meta: [
    { name: 'description', content: 'Get in touch with the Allinonekit team. We would love to hear your feedback, suggestions, or questions about our free online developer tools and services.' },
    { name: 'keywords', content: 'contact allinonekit, feedback, support, developer tools contact, bug report, feature request' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/contact' },
  ],
});

const contactContent = `
# Contact Us

We value your feedback, questions, and suggestions. Whether you want to report a bug, suggest a new feature, or just say hello, don't hesitate to reach out.

## Email

For general inquiries, support, or business requests, email us at:
[support@allinonekit.com](mailto:support@allinonekit.com)

We typically respond within 1-2 business days.

## GitHub

For bug reports and feature requests, visit [our GitHub repository](https://github.com/CorentinTh/it-tools/issues).

## Social Media

Follow us for updates and announcements:
- [X (Twitter)](https://x.com/allinonekit)
- [GitHub](https://github.com/CorentinTh/it-tools)

## About Allinonekit

Allinonekit is a free, open-source collection of 100+ web tools for developers and IT professionals. All tools run entirely in your browser - no data leaves your device.
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Contact Us</h1>
      <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="contactContent" />
    </c-card>
  </div>
</template>

<style scoped lang="less">
.legal-page {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

.legal-header {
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

.legal-card {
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
  .legal-card {
    padding: 20px;
  }
}
</style>