<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Terms & Conditions - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Terms and Conditions of Use. By using our free online developer tools, you agree to these terms. All tools are provided as-is and run locally.' },
    { name: 'keywords', content: 'terms and conditions, terms of use, allinonekit terms, legal terms, free tools terms, developer tools terms' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/terms-conditions' },
  ],
});

const termsContent = `
# Terms and Conditions

**Last updated:** 2024

## Acceptance of Terms

By accessing and using Allinonekit ("the Service", "website", "we", "us", "our"), you agree to be bound by these Terms and Conditions. If you disagree with any part, please do not use the Service.

## Description of Service

Allinonekit is a free, open-source, browser-based collection of tools for developers and IT professionals. All tools run client-side in your browser - no data is sent to our servers.

## License

Allinonekit is released under the **GPL-3.0 license**. The source code is available on [GitHub](https://github.com/CorentinTh/it-tools).

You may:
- Use the Service for free
- View, modify, and distribute the source code (per GPL-3.0)
- Use for personal or commercial purposes

You may not:
- Use the Service for illegal activities
- Attempt to compromise the Service security
- Overload the Service (DoS, bulk scraping)
- Misrepresent affiliation with Allinonekit

## No Warranty

THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE", **WITHOUT WARRANTIES OF ANY KIND**, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.

WE **DO NOT WARRANT** THAT:
- The Service will be uninterrupted, timely, secure, or error-free
- Results obtained from using the Service will be accurate or reliable
- Errors in the Service will be corrected

## Limitation of Liability

**IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES**, including but not limited to loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of or inability to use the Service.

## Indemnification

You agree to indemnify and hold us harmless from any claims, damages, losses, liabilities, and expenses (including reasonable attorneys' fees) arising from your use of the Service or violation of these Terms.

## Changes to Terms

We may modify these Terms at any time. Material changes will be posted on this page with an updated date. Your continued use after changes constitutes acceptance of the new Terms.

## Governing Law

These Terms are governed by the laws of the jurisdiction where the operator resides, without regard to its conflict of law provisions.

## Contact Us

If you have questions about these Terms, contact us at [support@allinonekit.com](mailto:support@allinonekit.com).
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Terms & Conditions</h1>
      <p>Please read these terms and conditions carefully before using Allinonekit's free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="termsContent" />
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