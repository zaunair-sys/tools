<script setup lang="ts">
import { useCopy } from '@/composable/copy';

const input = ref('Bionic reading makes text easier to scan by emphasizing the first part of every word.');

const parts = computed(() => input.value.split(/(\s+)/).filter(Boolean).map((token) => {
  if (/^\s+$/.test(token)) {
    return { text: token, bold: false };
  }

  const splitAt = Math.max(1, Math.ceil(token.length * 0.45));
  return [
    { text: token.slice(0, splitAt), bold: true },
    { text: token.slice(splitAt), bold: false },
  ];
}).flat());

const plainOutput = computed(() => parts.value.map(part => part.text).join(''));
const wordCount = computed(() => input.value.trim() === '' ? 0 : input.value.trim().split(/\s+/).length);
const charCount = computed(() => input.value.length);
const readingTime = computed(() => Math.max(1, Math.ceil(wordCount.value / 200)));
const { copy, isJustCopied } = useCopy({ source: plainOutput, text: 'Bionic text copied to clipboard' });
</script>

<template>
  <div class="text-tool-page">
    <div class="text-tool-card">
      <div class="text-tool-heading">
        <div>
          <span class="text-tool-badge">Text tools</span>
          <h2>Bionic reading converter</h2>
          <p>Bold the first part of each word to make scanning faster and calmer.</p>
        </div>
        <div class="text-tool-mark">
          <icon-mdi-format-bold />
        </div>
      </div>

      <div class="text-tool-grid">
        <section class="text-panel">
          <div class="text-panel-heading">
            <span>Source text</span>
            <small>{{ charCount }} characters</small>
          </div>
          <textarea id="bionic-input" v-model="input" class="text-tool-input" rows="10" placeholder="Paste or type your text here..." />
        </section>

        <section class="text-panel output-panel">
          <div class="text-panel-heading">
            <span>Bionic result</span>
            <button type="button" class="text-tool-button" @click="copy()">
              <icon-mdi-content-copy v-if="!isJustCopied" />
              <icon-mdi-check v-else />
              {{ isJustCopied ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <div class="text-tool-output">
            <template v-for="(part, index) in parts" :key="index">
              <strong v-if="part.bold">{{ part.text }}</strong>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </div>
        </section>
      </div>

      <div class="text-tool-stats">
        <div>
          <span>Words</span>
          <strong>{{ wordCount }}</strong>
        </div>
        <div>
          <span>Characters</span>
          <strong>{{ charCount }}</strong>
        </div>
        <div>
          <span>Reading time</span>
          <strong>{{ readingTime }} min</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.text-tool-page {
  display: flex;
  justify-content: center;
  padding: 8px 0 40px;
}

.text-tool-card {
  width: 100%;
  padding: 28px;
  border: 1px solid color-mix(in srgb, #8b5cf6 24%, var(--app-border));
  border-radius: 20px;
  background:
    radial-gradient(520px circle at 100% 0%, rgba(139, 92, 246, 0.12), transparent 55%),
    var(--app-surface);
  box-shadow: var(--app-shadow-md);
}

.text-tool-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;

  h2 {
    margin: 12px 0 0;
    color: var(--app-text);
    font-size: 25px;
    font-weight: 750;
    letter-spacing: -0.035em;
  }

  p {
    max-width: 620px;
    margin: 7px 0 0;
    color: var(--app-text-muted);
    font-size: 13px;
    line-height: 1.6;
  }
}

.text-tool-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, #8b5cf6 12%, var(--app-surface));
  color: #7c3aed;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.text-tool-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border: 1px solid color-mix(in srgb, #8b5cf6 30%, transparent);
  border-radius: 15px;
  background: color-mix(in srgb, #8b5cf6 10%, var(--app-surface));
  color: #7c3aed;
  font-size: 22px;
}

.text-tool-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.text-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid var(--app-border);
  border-radius: 15px;
  background: var(--app-surface-2);
}

.text-panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--app-text-muted);
  font-size: 11.5px;
  font-weight: 700;

  small {
    font-size: 10.5px;
    font-weight: 600;
  }
}

.text-tool-button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border: 1px solid var(--app-border);
  border-radius: 9px;
  background: var(--app-surface);
  color: var(--app-text);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 700;

  svg {
    color: #7c3aed;
    font-size: 14px;
  }

  &:hover {
    border-color: #8b5cf6;
    color: #7c3aed;
  }
}

.text-tool-input {
  width: 100%;
  min-height: 220px;
  padding: 14px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface);
  color: var(--app-text);
  font: inherit;
  font-size: 14px;
  line-height: 1.75;
  outline: none;
  resize: vertical;

  &:focus {
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px color-mix(in srgb, #8b5cf6 12%, transparent);
  }
}

.text-tool-output {
  min-height: 220px;
  padding: 14px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface);
  color: var(--app-text);
  font-size: 14px;
  line-height: 1.9;
  white-space: pre-wrap;

  strong {
    color: #7c3aed;
    font-weight: 750;
  }
}

.text-tool-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 18px;

  div {
    padding: 12px 14px;
    border: 1px solid var(--app-border);
    border-radius: 12px;
    background: var(--app-surface-2);
  }

  span {
    display: block;
    color: var(--app-text-muted);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    margin-top: 4px;
    color: var(--app-text);
    font-size: 18px;
    font-weight: 750;
  }
}

@media (max-width: 900px) {
  .text-tool-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .text-tool-card {
    padding: 20px;
  }

  .text-tool-stats {
    grid-template-columns: 1fr;
  }
}
</style>
