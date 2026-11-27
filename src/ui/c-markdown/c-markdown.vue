<script setup lang="ts">
import { marked } from 'marked';
import DomPurify from 'dompurify';

const props = withDefaults(defineProps<{ markdown?: string }>(), { markdown: '' });
const { markdown } = toRefs(props);

marked.use({
  renderer: {
    link(href, title, text) {
      return `<a class="c-markdown-link" href="${href}" target="_blank" rel="noopener">${text}</a>`;
    },
  },
});

const html = computed(() => DomPurify.sanitize(marked(markdown.value), { ADD_ATTR: ['target', 'class'] }));
</script>

<template>
  <div class="c-markdown" v-html="html" />
</template>

<style lang="less" scoped>
.c-markdown {
  color: var(--app-text);
  font-size: 14px;
  line-height: 1.75;

  ::v-deep(h1),
  ::v-deep(h2),
  ::v-deep(h3),
  ::v-deep(h4) {
    margin: 28px 0 12px;
    color: var(--app-text);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.3;
  }

  ::v-deep(h1) {
    font-size: 26px;
  }

  ::v-deep(h2) {
    font-size: 20px;
  }

  ::v-deep(h3) {
    font-size: 16px;
  }

  ::v-deep(> :first-child) {
    margin-top: 0;
  }

  ::v-deep(p) {
    margin: 0 0 14px;
    color: var(--app-text-muted);
  }

  ::v-deep(a),
  ::v-deep(.c-markdown-link) {
    color: var(--app-primary);
    font-weight: 600;
    text-decoration: none;
    text-underline-offset: 3px;
    transition: opacity 0.2s ease;

    &:hover {
      text-decoration: underline;
      opacity: 0.85;
    }
  }

  ::v-deep(ul),
  ::v-deep(ol) {
    margin: 0 0 14px;
    padding-left: 22px;
    color: var(--app-text-muted);

    li {
      margin: 4px 0;
    }
  }

  ::v-deep(blockquote) {
    margin: 16px 0;
    padding: 8px 16px;
    border-left: 3px solid var(--app-primary);
    border-radius: 0 8px 8px 0;
    background-color: var(--app-primary-soft);
    color: var(--app-text);
  }

  ::v-deep(code) {
    padding: 2px 6px;
    border-radius: 6px;
    background-color: var(--app-surface-2);
    color: var(--app-text);
    font-family: "JetBrains Mono", "SFMono-Regular", Consolas, monospace;
    font-size: 0.88em;
  }

  ::v-deep(pre) {
    margin: 16px 0;
    padding: 16px;
    overflow-x: auto;
    border: 1px solid var(--app-border);
    border-radius: 12px;
    background-color: var(--app-surface-2);

    code {
      padding: 0;
      background-color: transparent;
    }
  }

  ::v-deep(table) {
    width: 100%;
    margin: 16px 0;
    border-collapse: collapse;
    overflow: hidden;
    border: 1px solid var(--app-border);
    border-radius: 12px;

    th,
    td {
      padding: 10px 14px;
      border-bottom: 1px solid var(--app-border);
      text-align: left;
    }

    th {
      background-color: var(--app-surface-2);
      color: var(--app-text);
      font-weight: 700;
    }
  }

  ::v-deep(hr) {
    height: 1px;
    margin: 24px 0;
    border: 0;
    background-color: var(--app-border);
  }
}
</style>
