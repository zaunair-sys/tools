<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Cookie Policy - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Cookie Policy. Learn how cookies and local storage are used on our site. We only use essential storage for theme preferences and favorites.' },
    { name: 'keywords', content: 'cookie policy, allinonekit cookies, local storage, essential cookies, theme preferences, favorites storage' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/cookie-policy' },
  ],
});

const cookieContent = `
# Cookie Policy

**Last updated:** 2024

## No Tracking Cookies

**Allinonekit does not use cookies for tracking, analytics, or advertising.** We respect your privacy and believe tools should work without tracking you.

## What We Use

### LocalStorage / SessionStorage

Some tools use the browser's Web Storage API (\`localStorage\` and \`sessionStorage\`) to store:
- Your favorite tools (starred)
- Theme preferences (light/dark)
- Tool-specific settings and inputs

**Key points:**
- This data is stored **only in your browser**
- **Never sent** to our servers
- **We cannot access it**
- It **does not expire** automatically
- You can clear it anytime in browser dev tools or settings

### No Third-Party Cookies

We do not set third-party cookies from analytics providers (Google Analytics, Matomo, etc.), ad networks, or social media widgets.

## How to Manage Your Data

### Manage Favorites

Click the star icon next to a tool to add or remove from favorites. This data is stored in \`localStorage\`.

### Clear All Local Data

To clear all stored local data from Allinonekit:
1. Open browser dev tools (F12)
2. Go to "Application" tab
3. Select "Local Storage" > \`https://allinonekit.com\`
4. Click "Clear All" or delete specific keys

Or use browser settings to clear site data for allinonekit.com.

## Consent

Since we don't use non-essential cookies or tracking technologies, no cookie consent banner is required. By using Allinonekit, you consent to storing your preferences in your browser's local storage.

## Contact Us

If you have questions about this policy, contact us at [support@allinonekit.com](mailto:support@allinonekit.com).
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Cookie Policy</h1>
      <p>Learn about how we use cookies and local storage on Allinonekit to enhance your experience.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="cookieContent" />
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