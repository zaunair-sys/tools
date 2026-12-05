<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Disclaimer - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Disclaimer. Free online developer tools are provided as-is without warranties. All tools run locally in your browser for privacy and safety.' },
    { name: 'keywords', content: 'disclaimer, allinonekit disclaimer, no warranty, as-is tools, free online tools disclaimer, developer tools legal' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/disclaimer' },
  ],
});

const disclaimerContent = `
# Disclaimer

**Last updated:** 2024

## General Disclaimer

The tools and information available on Allinonekit are provided for general informational and educational purposes only. While we strive to keep the information up-to-date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics for any purpose.

## Not Professional Advice

**Allinonekit tools do not constitute professional advice.** This includes, but is not limited to:
- **Legal advice** - Consult a qualified attorney
- **Financial advice** - Consult a licensed financial advisor
- **Medical advice** - Consult a physician
- **Security advice** - Consult a certified security professional
- **Technical advice** - Consult a licensed engineer

Tool results should be independently verified with reliable reference implementations before use in critical applications.

## Client-Side Processing

All tools run entirely in your browser (client-side). We have no access to data you input into tools, and we do not view, store, or process your inputs or results.

## Third-Party Libraries

Some tools use third-party open-source libraries. These libraries are provided "as-is" under their respective licenses. We do not warrant their accuracy, security, or fitness for any particular purpose.

## No Guarantee of Results

We do not guarantee that:
- Tool results are error-free, complete, or suitable for your use case
- Tools will be available without interruption or errors
- Defects in tools or libraries will be corrected
- The website or servers are free of viruses or harmful components

## External Links

The website may contain links to third-party websites. We have no control over the content, privacy policies, or practices of these sites and assume no responsibility for them.

## Limitation of Liability

**IN NO EVENT SHALL WE BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES** arising from the use of or inability to use the tools or information on this website, even if we have been advised of the possibility of such damage.

## Changes

We may update this disclaimer from time to time. Changes will be posted on this page with an updated date.

## Contact Us

For questions, contact us at [support@allinonekit.com](mailto:support@allinonekit.com).
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Disclaimer</h1>
      <p>Important legal disclaimers regarding the use of Allinonekit's free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="disclaimerContent" />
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