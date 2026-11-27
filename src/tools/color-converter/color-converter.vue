<script setup lang="ts">
import type { Colord } from 'colord';
import { colord, extend } from 'colord';
import _ from 'lodash';
import cmykPlugin from 'colord/plugins/cmyk';
import hwbPlugin from 'colord/plugins/hwb';
import namesPlugin from 'colord/plugins/names';
import lchPlugin from 'colord/plugins/lch';
import { buildColorFormat } from './color-converter.models';
import { useCopy } from '@/composable/copy';

extend([cmykPlugin, hwbPlugin, namesPlugin, lchPlugin]);

const formats = {
  picker: buildColorFormat({
    label: 'color picker',
    format: (v: Colord) => v.toHex(),
    type: 'color-picker',
  }),
  hex: buildColorFormat({
    label: 'hex',
    format: (v: Colord) => v.toHex(),
    placeholder: 'e.g. #ff0000',
  }),
  rgb: buildColorFormat({
    label: 'rgb',
    format: (v: Colord) => v.toRgbString(),
    placeholder: 'e.g. rgb(255, 0, 0)',
  }),
  hsl: buildColorFormat({
    label: 'hsl',
    format: (v: Colord) => v.toHslString(),
    placeholder: 'e.g. hsl(0, 100%, 50%)',
  }),
  hwb: buildColorFormat({
    label: 'hwb',
    format: (v: Colord) => v.toHwbString(),
    placeholder: 'e.g. hwb(0, 0%, 0%)',
  }),
  lch: buildColorFormat({
    label: 'lch',
    format: (v: Colord) => v.toLchString(),
    placeholder: 'e.g. lch(53.24, 104.55, 40.85)',
  }),
  cmyk: buildColorFormat({
    label: 'cmyk',
    format: (v: Colord) => v.toCmykString(),
    placeholder: 'e.g. cmyk(0, 100%, 100%, 0)',
  }),
  name: buildColorFormat({
    label: 'name',
    format: (v: Colord) => v.toName({ closest: true }) ?? 'Unknown',
    placeholder: 'e.g. red',
  }),
};

const { copy: copyHex, isJustCopied } = useCopy({ source: formats.hex.value, text: 'HEX copied to clipboard' });

const swatches = [
  { label: 'Indigo', value: '#6366f1' },
  { label: 'Sky', value: '#0ea5e9' },
  { label: 'Teal', value: '#14b8a6' },
  { label: 'Green', value: '#1ea54c' },
  { label: 'Amber', value: '#f59e0b' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Slate', value: '#475569' },
  { label: 'White', value: '#ffffff' },
];

updateColorValue(colord('#1ea54c'));

const previewStyle = computed(() => ({ '--picked-color': formats.picker.value.value || '#1ea54c' }));
const textFormatKeys = ['hex', 'rgb', 'hsl', 'hwb', 'lch', 'cmyk', 'name'] as const;

function updateColorValue(value: Colord | undefined, omitLabel?: string) {
  if (value === undefined || !value.isValid()) {
    return;
  }

  _.forEach(formats, ({ value: valueRef, format }, key) => {
    if (key !== omitLabel) {
      valueRef.value = format(value);
    }
  });
}

function applySwatch(value: string) {
  updateColorValue(colord(value));
}
</script>

<template>
  <div class="color-page" :style="previewStyle">
    <div class="color-workbench">
      <div class="color-preview">
        <div class="preview-meta">
          <span>Selected color</span>
          <span class="preview-name">{{ formats.name.value.value }}</span>
        </div>
        <strong>{{ formats.hex.value.value }}</strong>
        <div class="preview-swatch-row">
          <span
            v-for="swatch in swatches"
            :key="swatch.value"
            class="mini-swatch"
            :class="{ active: formats.hex.value.value.toLowerCase() === swatch.value.toLowerCase() }"
            :style="{ background: swatch.value }"
            :title="swatch.label"
          />
        </div>
      </div>

      <div class="color-controls">
        <span class="color-eyebrow">Color workspace</span>
        <h2>Pick, convert, copy.</h2>
        <p>Choose a color or paste any supported format. Every value updates instantly.</p>

        <div class="picker-row">
          <span>Pick a color</span>
          <n-color-picker
            v-model:value="formats.picker.value.value"
            placement="bottom-end"
            @update:value="(v: string) => updateColorValue(formats.picker.parse(v), 'picker')"
          />
        </div>

        <button type="button" class="copy-hex" @click="copyHex()">
          <icon-mdi-content-copy v-if="!isJustCopied" />
          <icon-mdi-check v-else />
          {{ isJustCopied ? 'HEX copied' : 'Copy HEX' }}
        </button>
      </div>
    </div>

    <div class="color-formats">
      <div class="formats-heading">
        <div>
          <span class="color-eyebrow">All formats</span>
          <h3>Converted values</h3>
        </div>
        <span class="format-count">{{ textFormatKeys.length }} formats</span>
      </div>

      <div class="format-grid">
        <div v-for="key in textFormatKeys" :key="key" class="format-row">
          <label :for="`color-${key}`">{{ formats[key].label }}</label>
          <input-copyable
            :id="`color-${key}`"
            v-model:value="formats[key].value.value"
            :test-id="`input-${key}`"
            :placeholder="formats[key].placeholder"
            :validation="formats[key].validation"
            raw-text
            clearable
            @update:value="(v: string) => updateColorValue(formats[key].parse(v), key)"
          />
        </div>
      </div>

      <div class="swatch-palette">
        <span>Quick start</span>
        <button
          v-for="swatch in swatches"
          :key="swatch.value"
          type="button"
          class="palette-button"
          @click="applySwatch(swatch.value)"
        >
          <i :style="{ background: swatch.value }" />
          {{ swatch.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.color-page {
  display: grid;
  gap: 18px;
  padding: 8px 0 40px;
}

.color-workbench {
  display: grid;
  grid-template-columns: minmax(280px, .85fr) minmax(0, 1.15fr);
  gap: 20px;
  padding: 24px;
  border: 1px solid color-mix(in srgb, #0ea5e9 24%, var(--app-border));
  border-radius: 20px;
  background:
    radial-gradient(520px circle at 0% 0%, color-mix(in srgb, var(--picked-color) 18%, transparent), transparent 55%),
    var(--app-surface);
  box-shadow: var(--app-shadow-md);
}

.color-preview {
  display: flex;
  min-height: 250px;
  flex-direction: column;
  justify-content: space-between;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 16px;
  background: var(--picked-color);
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
  color: #fff;
  text-shadow: 0 1px 8px rgba(15, 23, 42, 0.45);

  strong {
    font-size: clamp(28px, 3.4vw, 42px);
    font-weight: 750;
    letter-spacing: -0.04em;
  }
}

.preview-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.preview-name {
  max-width: 140px;
  overflow: hidden;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-swatch-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.mini-swatch {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.65);
  border-radius: 7px;

  &.active {
    outline: 2px solid rgba(255, 255, 255, 0.9);
    outline-offset: 2px;
  }
}

.color-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

.color-eyebrow {
  display: block;
  color: #0284c7;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.color-controls h2 {
  margin: 8px 0 0;
  color: var(--app-text);
  font-size: 30px;
  font-weight: 750;
  letter-spacing: -0.04em;
}

.color-controls p {
  max-width: 480px;
  margin: 8px 0 22px;
  color: var(--app-text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.picker-row {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 16px;
  border: 1px solid var(--app-border);
  border-radius: 13px;
  background: var(--app-surface-2);

  span {
    color: var(--app-text-muted);
    font-size: 12px;
    font-weight: 650;
  }
}

.copy-hex {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  padding: 10px 16px;
  border: 1px solid color-mix(in srgb, #0ea5e9 35%, transparent);
  border-radius: 11px;
  background: color-mix(in srgb, #0ea5e9 12%, var(--app-surface));
  color: #0284c7;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 750;

  &:hover {
    background: color-mix(in srgb, #0ea5e9 18%, var(--app-surface));
  }
}

.color-formats {
  padding: 24px;
  border: 1px solid var(--app-border);
  border-radius: 18px;
  background: var(--app-surface);
  box-shadow: var(--app-shadow-sm);
}

.formats-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;

  h3 {
    margin: 6px 0 0;
    color: var(--app-text);
    font-size: 18px;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
}

.format-count {
  padding: 4px 10px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  color: var(--app-text-muted);
  font-size: 10.5px;
  font-weight: 650;
}

.format-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.format-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 11px 13px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface-2);

  label {
    color: var(--app-text-muted);
    font-size: 11px;
    font-weight: 750;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
}

.swatch-palette {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid var(--app-border);

  > span {
    margin-right: 4px;
    color: var(--app-text-muted);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
  }
}

.palette-button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 650;

  i {
    width: 12px;
    height: 12px;
    border: 1px solid rgba(15, 23, 42, 0.15);
    border-radius: 4px;
  }

  &:hover {
    border-color: #0ea5e9;
    color: #0284c7;
  }
}

@media (max-width: 980px) {
  .color-workbench,
  .format-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .color-workbench,
  .color-formats {
    padding: 18px;
  }

  .color-preview {
    min-height: 210px;
  }
}
</style>
