<script lang="ts" setup>
import type { Component } from 'vue';
import type { HeadObject } from '@vueuse/head';
import { useHead } from '@vueuse/head';
import { useMessage } from 'naive-ui';
import { useRoute } from 'vue-router';
import BaseLayout from './base.layout.vue';
import FavoriteButton from '@/components/FavoriteButton.vue';
import ToolCard from '@/components/ToolCard.vue';
import { useCopy } from '@/composable/copy';
import { formatToolName, useToolStore } from '@/tools/tools.store';
import type { Tool } from '@/tools/tools.types';
import { buildToolMetaDescription } from '@/tools/tools.meta';

const route = useRoute();
const message = useMessage();
const { copy, isJustCopied } = useCopy({ createToast: false });

const head = computed<HeadObject>(() => ({
  title: `${route.meta.name} - Allinonekit`,
  meta: [
    {
      name: 'description',
      content: buildToolMetaDescription({
        name: String(route.meta.name),
        description: route.meta?.description as string,
        category: route.meta?.category as string,
      }),
    },
    {
      name: 'keywords',
      content: ((route.meta.keywords ?? []) as string[]).join(','),
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: `https://allinonekit.com${route.path}`,
    },
  ],
}));
useHead(head);
//

const toolStore = useToolStore();

const currentTool = computed(() => toolStore.tools.find(tool => tool.path === route.path));
const toolTitle = computed<string>(() => formatToolName(currentTool.value?.name ?? String(route.meta.name)));
const toolDescription = computed<string>(() => String(currentTool.value?.description ?? route.meta.description ?? ''));
const toolCategory = computed(() => formatToolName(currentTool.value?.category ?? ''));
const toolIcon = computed<Component | undefined>(() => (currentTool.value?.icon ?? route.meta.icon) as Component | undefined);
const favoriteTool = computed<Tool>(() => ({ name: String(route.meta.name), path: route.path } as Tool));
const normalizedCategory = computed(() => toolCategory.value.toLowerCase());
const isTextTool = computed(() => route.path.toLowerCase().includes('text') || normalizedCategory.value.includes('text'));
const isColorTool = computed(() => route.path.toLowerCase().includes('color'));
const workspaceLabel = computed(() => {
  if (isTextTool.value) {
    return 'Text workspace';
  }

  if (isColorTool.value) {
    return 'Color workspace';
  }

  return `${toolCategory.value || 'Tools'} workspace`;
});

const relatedTools = computed(() =>
  toolStore.tools
    .filter(tool => tool.category === toolCategory.value && tool.path !== route.path)
    .slice(0, 4),
);

// SEO Content section - category-specific content for search engines
const seoContent = computed(() => {
  const category = normalizedCategory.value;
  const toolName = toolTitle.value.toLowerCase();
  const baseUrl = 'https://allinonekit.com';

  // Category-specific SEO content
  const categoryContent: Record<string, { title: string; content: string; keywords: string[] }> = {
    'crypto': {
      title: 'Secure Cryptographic Tools',
      content: 'Allinonekit provides free, browser-based cryptographic tools for developers and security professionals. Generate secure tokens, hash passwords with bcrypt, create UUIDs/ULIDs, encrypt/decrypt data, generate BIP39 mnemonics, HMAC signatures, and RSA key pairs — all running locally in your browser with zero server-side processing.',
      keywords: ['cryptography', 'encryption', 'hashing', 'password security', 'token generation', 'UUID', 'RSA', 'HMAC', 'BIP39', 'bcrypt']
    },
    'pdf tools': {
      title: 'Free Online PDF Tools',
      content: 'Process PDFs entirely in your browser with our comprehensive suite of PDF tools. Merge, split, compress, protect, unlock, rotate, sign, redact, OCR, convert, and manipulate PDF documents — no uploads, no registration, complete privacy. All operations run locally using modern web APIs.',
      keywords: ['PDF editor', 'merge PDF', 'split PDF', 'compress PDF', 'PDF password', 'sign PDF', 'OCR PDF', 'PDF to images', 'images to PDF', 'redact PDF']
    },
    'converter': {
      title: 'Universal Format Converters',
      content: 'Convert between data formats instantly in your browser. Base64 encoding/decoding, color space conversions, case transformations, date/time formatting, YAML/JSON/TOML/XML interconversion, Markdown to HTML, number base conversions, and more. All conversions happen locally — your data never leaves your device.',
      keywords: ['format converter', 'base64', 'color converter', 'case converter', 'date converter', 'YAML to JSON', 'TOML to YAML', 'XML to JSON', 'Markdown to HTML', 'number base converter']
    },
    'web': {
      title: 'Web Development Utilities',
      content: 'Essential tools for web developers — URL encoding/parsing, HTML entity encoding, JWT debugging, MIME type reference, HTTP status codes, user agent parsing, meta tag generation, OTP codes, keycode reference, slugifier, and more. Built for developers, running entirely client-side.',
      keywords: ['URL encoder', 'URL parser', 'JWT decoder', 'HTML entities', 'HTTP status codes', 'user agent parser', 'meta tag generator', 'OTP generator', 'slugify', 'MIME types']
    },
    'images and videos': {
      title: 'Image & Video Processing Tools',
      content: 'Generate QR codes (text, URL, email, SMS, WiFi, vCard, WhatsApp), create SVG placeholders, convert media formats, and record from camera — all in your browser. No file uploads, no watermarks, complete privacy for your media processing needs.',
      keywords: ['QR code generator', 'SVG placeholder', 'media converter', 'camera recorder', 'video to image', 'image converter', 'video converter']
    },
    'development': {
      title: 'Developer Productivity Tools',
      content: 'Boost your development workflow with Git memo generator, random port generator, crontab expression builder, JSON viewer/minifier, CSV converter, SQL formatter, chmod calculator, Docker Compose converter, XML/YAML formatters, email normalizer, and regex tester/memo — all running locally.',
      keywords: ['Git tools', 'crontab generator', 'JSON viewer', 'SQL formatter', 'Docker Compose', 'chmod calculator', 'XML formatter', 'YAML viewer', 'regex tester', 'email normalizer']
    },
    'network': {
      title: 'Network Engineering Utilities',
      content: 'Calculate IPv4 subnets, convert IP addresses, expand IP ranges, generate MAC addresses, lookup MAC vendors, and create IPv6 ULAs. Essential tools for network administrators and developers working with network configurations.',
      keywords: ['IPv4 subnet calculator', 'IP address converter', 'IP range expander', 'MAC address generator', 'MAC address lookup', 'IPv6 ULA generator', 'network tools']
    },
    'math': {
      title: 'Mathematical Calculators',
      content: 'Evaluate complex mathematical expressions with functions (sqrt, cos, sin, abs, log, etc.), calculate ETAs, and compute percentages. A powerful math evaluator for developers, engineers, and students running entirely in the browser.',
      keywords: ['math evaluator', 'expression calculator', 'ETA calculator', 'percentage calculator', 'scientific calculator', 'math functions']
    },
    'measurement': {
      title: 'Measurement & Timing Tools',
      content: 'Precise chronometer/stopwatch, temperature unit converter, and benchmark builder for performance testing. Accurate timing and measurement utilities that run locally with no external dependencies.',
      keywords: ['chronometer', 'stopwatch', 'temperature converter', 'benchmark tool', 'performance testing', 'timer']
    },
    'text': {
      title: 'Text Processing & Manipulation Tools',
      content: 'Comprehensive text toolkit including lorem ipsum generator, text statistics, emoji picker, string obfuscation, text diff, ASCII art, split/join/repeat/reverse/truncate/slice/trim/pad/align/indent lines/words/sentences/paragraphs, find/replace, extract fragments, cleanup, formatting, n-grams, quotes, visual effects, font styles, palindrome checker, fake text, Morse code, shift/replace letters, vowels/consonants, random text, symbols, highlight, alphabet change, rotate/flip, letters/digits, regex text, printf formatting, and more.',
      keywords: ['text tools', 'lorem ipsum', 'text statistics', 'text diff', 'ASCII art', 'find replace', 'text formatting', 'string manipulation', 'text cleanup', 'Morse code', 'palindrome', 'regex text']
    },
    'data': {
      title: 'Data Validation & Parsing',
      content: 'Parse and validate phone numbers with international formatting, validate and parse IBAN numbers with country detection. Reliable data validation tools for developers working with international data formats.',
      keywords: ['phone parser', 'phone formatter', 'IBAN validator', 'IBAN parser', 'international phone numbers', 'bank account validation']
    },
  };

  // Find matching category content (case-insensitive partial match)
  const matchedCategory = Object.keys(categoryContent).find(cat =>
    category.includes(cat.toLowerCase()) || cat.toLowerCase().includes(category)
  ) || 'default';

  const defaultContent = {
    title: 'Free Online Developer Tools',
    content: `Allinonekit offers 100+ free online tools for developers, engineers, and IT professionals. All tools run entirely in your browser — no sign-up, no tracking, no server-side processing. Your data stays on your device. Categories include cryptography, PDF processing, format conversion, web development, image/video tools, development utilities, network tools, math calculators, measurement tools, text processing, and data validation.`,
    keywords: ['free online tools', 'developer tools', 'browser-based tools', 'privacy-first', 'no signup', 'allinonekit']
  };

  return categoryContent[matchedCategory] || defaultContent;
});

watch(
  () => route.path,
  () => {
    if (route.meta.isTool) {
      toolStore.recordToolVisit({ tool: favoriteTool.value });
    }
  },
  { immediate: true },
);

async function copyToolLink() {
  try {
    await copy(window.location.href);
    message.success('Tool link copied');
  }
  catch {
    message.error('Could not copy the tool link');
  }
}
</script>

<template>
  <BaseLayout>
    <div class="tool-page-shell">
      <section class="tool-hero">
        <div class="tool-hero-glow" />

        <div class="tool-hero-content">
          <div class="tool-breadcrumb">
            <router-link to="/">
              Workspace
            </router-link>
            <span>/</span>
            <span>{{ toolCategory || 'Tools' }}</span>
          </div>

          <div class="tool-title-row">
            <div class="tool-icon-badge">
              <n-icon v-if="toolIcon" :component="toolIcon" :size="28" />
              <icon-mdi-puzzle v-else />
            </div>

            <div class="tool-heading">
              <div class="tool-heading-top">
                <n-h1>{{ toolTitle }}</n-h1>
                <span v-if="route.meta.isNew" class="tool-new-badge">New</span>
              </div>
              <p class="tool-description">
                {{ toolDescription }}
              </p>
            </div>
          </div>

          <div class="tool-tags">
            <span class="tool-tag">
              <icon-mdi-shape-outline />
              {{ toolCategory || 'Tools' }}
            </span>
            <span class="tool-tag">
              <icon-mdi-lightning-bolt-outline />
              Runs in your browser
            </span>
          </div>
        </div>

        <div class="tool-hero-actions">
          <router-link to="/" class="tool-action-button">
            <icon-mdi-arrow-left />
            All tools
          </router-link>

          <button type="button" class="tool-action-button" @click="copyToolLink">
            <icon-mdi-content-copy v-if="!isJustCopied" />
            <icon-mdi-check v-else />
            {{ isJustCopied ? 'Copied' : 'Copy link' }}
          </button>

          <div class="tool-favorite">
            <FavoriteButton :tool="favoriteTool" />
          </div>
        </div>
      </section>

      <div
        class="workspace-strip"
        :class="{ 'workspace-strip-text': isTextTool, 'workspace-strip-color': isColorTool }"
      >
        <div class="workspace-strip-main">
          <span class="workspace-indicator" />
          <strong>{{ workspaceLabel }}</strong>
          <span>Interactive tools that run in your browser</span>
        </div>
        <span class="workspace-ready">
          <icon-mdi-check-circle-outline />
          Ready
        </span>
      </div>

      <div
        class="tool-content"
        :class="{ 'tool-content-text': isTextTool, 'tool-content-color': isColorTool }"
      >
        <slot />
      </div>

      <section v-if="relatedTools.length > 0" class="related-tools">
        <div class="related-heading">
          <div>
            <span class="section-label">Workspace</span>
            <h2>Related tools</h2>
          </div>
          <span class="related-count">{{ toolCategory }}</span>
        </div>
        <div class="related-grid">
          <ToolCard v-for="tool in relatedTools" :key="tool.path" :tool="tool" />
        </div>
      </section>

      <!-- SEO Content Section for Search Engines -->
      <section class="seo-content-section" aria-labelledby="seo-content-heading">
        <h2 id="seo-content-heading" class="seo-section-title">
          {{ seoContent.title }}
        </h2>
        <div class="seo-content" v-html="seoContent.content" />
      </section>
    </div>
  </BaseLayout>
</template>

<style lang="less" scoped>
.tool-page-shell {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
}

.tool-hero {
  position: relative;
  display: flex;
  gap: 32px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 28px;
  padding: 28px;
  overflow: hidden;
  border: 1px solid var(--app-border);
  border-radius: 20px;
  background:
    linear-gradient(135deg, var(--app-primary-soft) 0%, transparent 46%),
    var(--app-surface);
  box-shadow: var(--app-shadow-sm);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(520px circle at 80% -20%, rgba(99, 91, 255, 0.16), transparent 55%);
    pointer-events: none;
  }
}

.tool-hero-glow {
  position: absolute;
  top: -90px;
  right: -60px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.2), transparent 68%);
  pointer-events: none;
}

.tool-hero-content,
.tool-hero-actions {
  position: relative;
  z-index: 1;
}

.tool-hero-content {
  min-width: 0;
  flex: 1;
}

.tool-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  color: var(--app-text-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;

  a {
    color: var(--app-primary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  span:nth-child(2) {
    opacity: 0.45;
  }
}

.tool-title-row {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  min-width: 0;
}

.tool-icon-badge {
  display: grid;
  place-items: center;
  flex: none;
  width: 60px;
  height: 60px;
  border: 1px solid color-mix(in srgb, var(--app-primary) 30%, transparent);
  border-radius: 18px;
  background: var(--app-surface);
  color: var(--app-primary);
  font-size: 28px;
  box-shadow: var(--app-shadow-sm);
}

.tool-heading {
  min-width: 0;

  .tool-heading-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .n-h1 {
    margin: 0;
    color: var(--app-text);
    font-size: clamp(28px, 3vw, 38px);
    font-weight: 750;
    letter-spacing: -0.04em;
    line-height: 1.15;
  }
}

.tool-new-badge {
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--app-primary);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.tool-description {
  max-width: 720px;
  margin: 10px 0 0;
  color: var(--app-text-muted);
  font-size: 14px;
  line-height: 1.65;
}

.tool-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 0 78px;
}

.tool-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  font-size: 11.5px;
  font-weight: 600;

  svg {
    color: var(--app-primary);
    font-size: 14px;
  }
}

.tool-hero-actions {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 8px;
  align-items: stretch;
}

.tool-action-button {
  display: inline-flex;
  min-width: 124px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 14px;
  border: 1px solid var(--app-border);
  border-radius: 11px;
  background: var(--app-surface);
  color: var(--app-text);
  cursor: pointer;
  font: inherit;
  font-size: 12.5px;
  font-weight: 650;
  text-decoration: none;
  transition: border-color 0.18s ease, color 0.18s ease, transform 0.18s ease;

  svg {
    color: var(--app-primary);
    font-size: 16px;
  }

  &:hover {
    border-color: var(--app-primary);
    color: var(--app-primary);
    transform: translateY(-1px);
  }
}

.tool-favorite {
  display: grid;
  place-items: center;
  height: 38px;
}

.workspace-strip {
  --tool-workspace-accent: var(--app-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  padding: 11px 16px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--tool-workspace-accent) 9%, var(--app-surface)), var(--app-surface) 42%);
  box-shadow: var(--app-shadow-sm);

  &.workspace-strip-text {
    --tool-workspace-accent: #8b5cf6;
  }

  &.workspace-strip-color {
    --tool-workspace-accent: #0ea5e9;
  }
}

.workspace-strip-main {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 9px;
  color: var(--app-text-muted);
  font-size: 11.5px;

  strong {
    color: var(--app-text);
    font-weight: 700;
  }

  > span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.workspace-indicator {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--tool-workspace-accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--tool-workspace-accent) 14%, transparent);
}

.workspace-ready {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 4px 9px;
  border: 1px solid color-mix(in srgb, var(--tool-workspace-accent) 24%, var(--app-border));
  border-radius: 999px;
  background: var(--app-surface);
  color: var(--tool-workspace-accent);
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;

  svg {
    font-size: 14px;
  }
}

.tool-content {
  display: grid;
  width: 100%;
  gap: 16px;

  &.tool-content-text {
    --tool-workspace-accent: #8b5cf6;
  }

  &.tool-content-color {
    --tool-workspace-accent: #0ea5e9;
  }

  &.tool-content-text :deep(.c-card) {
    border-color: color-mix(in srgb, #8b5cf6 22%, var(--app-border));
  }

  &.tool-content-text :deep(.c-card::before) {
    background: linear-gradient(90deg, #8b5cf6, #ec4899);
  }

  &.tool-content-color :deep(.c-card) {
    border-color: color-mix(in srgb, #0ea5e9 22%, var(--app-border));
  }

  &.tool-content-color :deep(.c-card::before) {
    background: linear-gradient(90deg, #0ea5e9, #f59e0b);
  }

  > *,
  > :deep(.c-card),
  > :deep(.n-card),
  > * > :deep(.c-card),
  > * > :deep(.n-card),
  > * > :deep(.qr-tool-card),
  > * > :deep(.calculator-card),
  > * > :deep(.catalog-tool-card),
  > * > :deep(.text-tool-card),
  > * > :deep(.media-tool-card),
  > * > :deep(.password-tool-card),
  > * > :deep(.signature-tool-card),
  > * > :deep(.seo-tool-card),
  > * > :deep(.compiler-card) {
    width: 100%;
    max-width: none;
  }
}

.related-tools {
  margin-top: 42px;
  padding-top: 26px;
  border-top: 1px solid var(--app-border);
}

.related-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;

  h2 {
    margin: 4px 0 0;
    color: var(--app-text);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.025em;
  }
}

.section-label {
  color: var(--app-primary);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.related-count {
  padding: 4px 10px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background-color: var(--app-surface);
  color: var(--app-text-muted);
  font-size: 11px;
  font-weight: 600;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

/* SEO Content Section Styles */
.seo-content-section {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--app-border);
}

.seo-section-title {
  margin: 0 0 16px;
  color: var(--app-text);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.seo-content {
  color: var(--app-text-muted);
  font-size: 14.5px;
  line-height: 1.75;

  p {
    margin: 0 0 12px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  strong {
    color: var(--app-text);
    font-weight: 600;
  }

  a {
    color: var(--app-primary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  ul, ol {
    margin: 0 0 12px;
    padding-left: 24px;

    li {
      margin-bottom: 6px;
      line-height: 1.65;
    }
  }
}

@media (max-width: 980px) {
  .tool-hero {
    flex-direction: column;
  }

  .tool-hero-actions {
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .tool-hero {
    gap: 22px;
    padding: 20px;
    border-radius: 16px;
  }

  .tool-title-row {
    gap: 12px;
  }

  .tool-icon-badge {
    width: 48px;
    height: 48px;
    border-radius: 14px;
  }

  .tool-tags {
    margin-left: 0;
  }

  .tool-action-button {
    min-width: 0;
    flex: 1;
  }

  .tool-favorite {
    flex: none;
    width: 38px;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
