<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Privacy Policy - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Privacy Policy. Learn how we protect privacy when using our free online developer tools. No tracking, no data collection; tools run locally.' },
    { name: 'keywords', content: 'privacy policy, allinonekit privacy, data protection, online tools privacy, GDPR, no tracking' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/privacy-policy' },
  ],
});

const privacyContent = `
# Privacy Policy

**Last updated:** 2024

## Overview

Allinonekit ("we", "our", or "us") operates the website allinonekit.com. This policy explains how we collect, use, and protect information when you use our services.

## Information We Collect

### No Personal Data Collection

**We do not collect any personal data.** Allinonekit is designed to operate entirely in your browser. All tools process data locally on your device - nothing is sent to our servers.

### Technical Data

Like most websites, our hosting provider (Vercel) automatically collects some technical information:
- IP address (anonymized)
- Browser type and version
- Operating system
- Referring page
- Date/time of access
- Pages visited

This data is aggregated and anonymized to help us analyze traffic and improve the service.

### Cookies and Local Storage

**We do not use tracking cookies.** Some tools may use your browser's \`localStorage\` or \`sessionStorage\` to remember preferences or configurations (e.g., favorite tools, theme options). This data never leaves your device and is not accessible to us.

## How We Use Your Information

The limited technical data we receive is used solely for:
- Monitoring service availability and performance
- Detecting and preventing abuse
- Improving user experience

## Data Security

Since we don't collect personal data, there is no personal information to be breached. All tool processing happens client-side in your browser.

## Third-Party Services

We use Vercel for hosting and deployment. Their privacy policy applies to the technical data they collect.

## Your Rights

Since we don't process personal data, data access, rectification, or deletion rights don't apply. You can clear your browser data (localStorage, cache) at any time in your browser settings.

## Children

Our service is not directed at children under 13. We do not knowingly collect data from children.

## Changes to This Policy

We may update this privacy policy from time to time. Changes will be posted on this page with an updated "Last updated" date.

## Contact Us

If you have questions about this policy, contact us at [support@allinonekit.com](mailto:support@allinonekit.com).
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Privacy Policy</h1>
      <p>Your privacy matters. Learn how Allinonekit protects your data when using our free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="privacyContent" />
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