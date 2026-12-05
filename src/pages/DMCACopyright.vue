<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({
  title: 'DMCA & Copyright - Allinonekit',
  meta: [
    { name: 'description', content: 'Allinonekit DMCA and Copyright Policy. Learn how to report copyright infringement and how we handle takedown requests for all of our free online tools.' },
    { name: 'keywords', content: 'DMCA, copyright policy, allinonekit DMCA, copyright infringement, takedown request, intellectual property' },
  ],
  link: [
    { rel: 'canonical', href: 'https://allinonekit.com/dmca-copyright' },
  ],
});

const dmcaContent = `
# DMCA & Copyright Policy

**Effective Date:** December 5, 2026

## Copyright Respect

Allinonekit respects the intellectual property rights of others. We comply with the Digital Millennium Copyright Act (DMCA) and applicable international copyright laws.

## What This Policy Covers

This policy applies to:
- User-generated content submitted via tools (if any future feature allows this)
- Third-party content linked or referenced
- The Allinonekit website code, design, and original content

## DMCA Takedown Notices

If you believe your copyrighted work has been infringed on Allinonekit, please send a written notification to our Designated Agent with the following information (per 17 U.S.C. § 512(c)(3)):

1. **Signature** — Physical or electronic signature of the copyright owner or authorized agent
2. **Identification** — Description of the copyrighted work claimed to be infringed
3. **Location** — Identification of the infringing material on our site (specific URL(s))
4. **Contact Info** — Your name, address, phone number, and email
5. **Good Faith Statement** — Statement that you believe in good faith the use is not authorized
6. **Accuracy Statement** — Statement that the information is accurate, under penalty of perjury, that you are the copyright owner or authorized agent

## Designated Agent

**Allinonekit DMCA Agent**
Email: **dmca@allinonekit.com**
Subject Line: **DMCA Takedown Notice**

## Counter-Notification

If you believe material was removed in error, you may send a counter-notification with:
1. Your signature
2. Identification of removed material and its previous location
3. Statement under penalty of perjury that you believe it was removed by mistake
4. Your name, address, phone, email
5. Consent to jurisdiction of your local federal court (or France if outside US)
6. Acceptance of service of process from the original complainant

## Repeat Infringers

We terminate access for repeat infringers in appropriate circumstances.

## Allinonekit's Own Content

Allinonekit's original code, design, and documentation are licensed under **GPL-3.0**. You are free to copy, modify, and distribute per the license terms. See [GitHub](https://github.com/CorentinTh/it-tools/blob/main/LICENSE).

Third-party libraries used in tools retain their own licenses.

## Misrepresentation Warning

Under 17 U.S.C. § 512(f), any person who knowingly materially misrepresents that material is infringing may be liable for damages, costs, and attorney's fees.

## Contact

For copyright questions: **dmca@allinonekit.com** or see [Contact](/contact).

---

*This policy is not legal advice. Consult an attorney for specific legal questions.*
`;
</script>

<template>
  <div class="legal-page">
    <header class="legal-header">
      <span class="section-label">Workspace</span>
      <h1>DMCA & Copyright Policy</h1>
      <p>Our policy for handling copyright infringement claims and DMCA takedown requests.</p>
    </header>

    <c-card class="legal-card">
      <c-markdown :markdown="dmcaContent" />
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