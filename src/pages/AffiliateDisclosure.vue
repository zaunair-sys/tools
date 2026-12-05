<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'Affiliate Disclosure - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit Affiliate Disclosure. We may earn commissions from affiliate links. This helps support the development and hosting of our free online tools.' },
    { name: 'keywords', content: 'affiliate disclosure, allinonekit affiliates, sponsorship, support development, free tools funding' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/affiliate-disclosure' },
  ],
});

const affiliateContent = `
# Affiliate Disclosure

**Last Updated:** December 5, 2026

## Our Funding Model

Allinonekit is **100% free and open-source**. We have no venture capital, no corporate sponsors, and no mandatory fees. The project is sustained by:

1. **Voluntary Donations** — [Buy Me a Coffee](https://www.buymeacoffee.com/cthmsst), GitHub Sponsors
2. **Affiliate Commissions** — Occasional affiliate links (disclosed below)
3. **Personal Investment** — Maintainer's time and hosting costs

## Current Affiliate Relationships

As of this date, Allinonekit participates in the following affiliate programs:

### Vercel (Hosting)

We host on Vercel's free tier. If you sign up for a paid Vercel plan via our referral link, we may earn a commission at no extra cost to you.

### Domain Registrars

Links to domain registrars (Namecheap, Cloudflare, etc.) may contain affiliate codes.

### Developer Tools & Services

Occasionally, tool pages or blog content may link to relevant paid services (e.g., code editors, CI/CD platforms, monitoring tools) with affiliate tracking.

## What This Means for You

- **No Extra Cost:** Affiliate commissions come from the vendor, not your pocket
- **No Obligation:** You never have to click or purchase through our links
- **Editorial Independence:** Affiliate status **never** influences tool selection, rankings, or recommendations
- **Transparency:** Affiliate links are marked with \`rel="sponsored"\` and/or visible disclosure

## What We Don't Do

- ❌ No paid tool placements or sponsored rankings
- ❌ No tracking of your purchases
- ❌ No pressure to use affiliate links
- ❌ No hidden affiliate networks

## FTC Compliance

This disclosure complies with the U.S. Federal Trade Commission's [Endorsement Guides](https://www.ftc.gov/legal-library/browse/guides/guides-concerning-use-endorsements-testimonials-advertising) and similar regulations worldwide.

## Open Source First

Our primary commitment is to the open-source community. All tools remain free, open-source, and privacy-respecting regardless of affiliate revenue.

## Questions?

Visit [Contact](/contact) or email **hello@allinonekit.com**.
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>Affiliate Disclosure</h1>
      <p>Transparency about affiliate relationships and how we fund Allinonekit's free online developer tools.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="affiliateContent" />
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