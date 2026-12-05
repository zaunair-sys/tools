<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Frequently Asked Questions - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit FAQ. Find answers to common questions about our free online developer tools, privacy, features, and how to get the most out of the toolbox.' },
    { name: 'keywords', content: 'FAQ, frequently asked questions, allinonekit help, how to use tools, free developer tools questions, privacy questions' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/faq' },
  ],
});

const faqContent = `
# Frequently Asked Questions

## General

### What is Allinonekit?

Allinonekit is a free, open-source collection of 100+ browser-based tools for developers and IT professionals. All tools run entirely in your browser - no installation required, no data leaves your device.

### Is Allinonekit really free?

Yes, completely free. No hidden fees, no premium versions, no trial periods. All tools are free to use, including for commercial purposes.

### Do I need to create an account?

No. Allinonekit requires no registration, no login, and no personal data. Just open the website and start using the tools.

### Who maintains Allinonekit?

Allinonekit is developed by [Corentin Thomasset](https://corentin.tech) and maintained by the open-source community. The project is hosted on [GitHub](https://github.com/CorentinTh/it-tools).

## Privacy & Data

### Is my data sent to your servers?

**No.** All tools process data locally in your browser using JavaScript. No inputs, files, or results leave your device. We don't see or store your data.

### Do you track me?

No. We don't use tracking cookies, Google Analytics, fingerprinting, or any monitoring technology. See our [Cookie Policy](/cookie-policy) and [Privacy Policy](/privacy-policy) for details.

### What about my favorites?

Your favorites are stored in your browser's \`localStorage\`. They never leave your device and we cannot access them.

## Tool Usage

### Can I use tools offline?

Most tools work offline after loading once (thanks to Service Worker / PWA). Some tools requiring external resources (e.g., CDN libraries) may not work offline.

### Are tool results accurate?

We strive for accuracy, but **all tools are provided "as-is" with no warranty**. For critical applications (cryptography, financial, medical, engineering), verify results independently with trusted reference implementations.

### Can I use Allinonekit in my company?

Yes. Allinonekit is open-source (GPL-3.0) and free for commercial use. You can also self-host - see the GitHub repo for instructions.

### Why doesn't tool X work?

Common reasons:
- Outdated browser (use modern Chrome, Firefox, Safari, or Edge)
- JavaScript disabled (required for all tools)
- Browser extension blocking scripts
- Private/incognito mode blocking localStorage

Try reloading, clearing cache, or using a different browser.

## Contributing & Support

### How do I report a bug or suggest a feature?

Visit our [GitHub Issues](https://github.com/CorentinTh/it-tools/issues/new/choose) to report bugs or suggest new tools.

### How can I contribute to the project?

We welcome contributions! See the [GitHub repository](https://github.com/CorentinTh/it-tools) for:
- Code contributions (new tools, bug fixes, improvements)
- Translations (we support 9+ languages)
- Documentation
- Bug reports and testing

### How can I support the project?

Allinonekit is free, but hosting and domains cost money. You can support us via:
- [Patreon / Buy Me a Coffee](https://www.buymeacoffee.com/cthmsst)
- Starring on [GitHub](https://github.com/CorentinTh/it-tools)
- Sharing Allinonekit with colleagues
- Contributing code or translations

## Technical

### What technologies are used?

- **Frontend:** Vue 3, Naive UI, TypeScript, Vite
- **Routing:** Vue Router
- **State:** Pinia
- **i18n:** English only (hardcoded strings)
- **SEO:** @vueuse/head
- **Hosting:** Vercel
- **PWA:** Vite PWA Plugin

### Can I self-host Allinonekit?

Yes! The project is open-source under GPL-3.0. Clone the repo, install dependencies with \`pnpm install\`, and build with \`pnpm build\`. See README for details.
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Frequently Asked Questions</h1>
      <p>Find answers to common questions about Allinonekit's free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="faqContent" />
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