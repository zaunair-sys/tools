<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Editorial Policy - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Editorial Policy. Learn about our commitment to accurate, unbiased and high-quality free online developer tools and our editorial standards.' },
    { name: 'keywords', content: 'editorial policy, allinonekit editorial standards, content quality, unbiased tools, developer tools guidelines' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/editorial-policy' },
  ],
});

const editorialContent = `
# Editorial Policy

**Last Updated:** December 5, 2026

## Mission

Allinonekit's mission is to provide developers and IT professionals with a comprehensive, reliable, and privacy-respecting toolbox — free forever.

## Content Standards

### Accuracy

- Tools are tested against known inputs and edge cases
- Algorithms use well-established libraries and standards
- Known limitations are documented on each tool page
- Bugs are fixed promptly when reported

### Neutrality

- No tool promotes specific commercial products
- Multiple format/algorithm options provided where applicable
- No biased defaults that favor particular vendors
- Open standards preferred over proprietary formats

### Transparency

- All source code is publicly available on GitHub
- Third-party libraries are credited
- Tool behavior is deterministic and explainable
- No hidden processing or data collection

## Tool Selection Criteria

Tools are added based on:
1. **Developer Utility** — Solves a common development task
2. **Client-Side Feasibility** — Runs in browser without server
3. **Maintenance Burden** — Sustainable to maintain long-term
4. **License Compatibility** — Dependencies must be open-source friendly
5. **Community Demand** — Requested via GitHub issues

## Review Process

- New tools: Code review + functional testing + documentation
- Updates: Regression testing + version bump
- Removals: Announced in advance with migration path

## Corrections & Updates

- Bug fixes: Released as soon as verified
- Accuracy issues: Investigated and corrected promptly
- User-reported issues: Acknowledged within 48 hours
- Changelog maintained in GitHub releases

## Independence

Allinonekit has no corporate sponsors, investors, or advertisers influencing tool selection or implementation. Funding comes from voluntary donations only.

## Attribution

Third-party libraries used in tools are credited in:
- Individual tool pages (where applicable)
- package.json dependencies
- GitHub repository

## Feedback

We welcome feedback on tool accuracy, usability, and suggestions. Open a [GitHub issue](https://github.com/CorentinTh/it-tools/issues) or email **hello@allinonekit.com**.
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Editorial Policy</h1>
      <p>Our commitment to providing accurate, unbiased, and high-quality free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="editorialContent" />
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