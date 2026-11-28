<script setup lang="ts">
import type { CornerDotType, CornerSquareType, DotType, ErrorCorrectionLevel, FileExtension, Options, ShapeType } from 'qr-code-styling';
import QRCodeStyling from 'qr-code-styling';
import { onBeforeUnmount, onMounted } from 'vue';
import { useRoute } from 'vue-router';

type FieldType = 'text' | 'textarea' | 'select';

interface QrField {
  key: string
  label: string
  type?: FieldType
  default?: string
  options?: string[]
  placeholder?: string
}

interface QrConfig {
  title: string
  fields: QrField[]
  payload: (values: Record<string, string>) => string
}

const configs: Record<string, QrConfig> = {
  '/email-qrcode': {
    title: 'Email QR code',
    fields: [
      { key: 'email', label: 'Email address', type: 'text', placeholder: 'hello@example.com' },
      { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Hello' },
      { key: 'body', label: 'Message', type: 'textarea', placeholder: 'Write your message...' },
    ],
    payload: values => `mailto:${values.email ?? ''}?subject=${encodeURIComponent(values.subject ?? '')}&body=${encodeURIComponent(values.body ?? '')}`,
  },
  '/link-qrcode': {
    title: 'Link QR code',
    fields: [{ key: 'url', label: 'URL', type: 'text', default: 'https://it-tools.tech', placeholder: 'https://example.com' }],
    payload: values => values.url ?? '',
  },
  '/sms-qrcode': {
    title: 'SMS QR code',
    fields: [
      { key: 'phone', label: 'Phone number', type: 'text', placeholder: '+15550000000' },
      { key: 'message', label: 'Message', type: 'textarea', placeholder: 'Write your message...' },
    ],
    payload: values => `SMSTO:${values.phone ?? ''}:${values.message ?? ''}`,
  },
  '/text-qrcode': {
    title: 'Text QR code',
    fields: [{ key: 'text', label: 'Text', type: 'textarea', default: 'Hello from Allinonekit', placeholder: 'Enter any text...' }],
    payload: values => values.text ?? '',
  },
  '/vcard-qrcode': {
    title: 'vCard QR code',
    fields: [
      { key: 'name', label: 'Full name', type: 'text', placeholder: 'Jane Doe' },
      { key: 'phone', label: 'Phone', type: 'text', placeholder: '+15550000000' },
      { key: 'email', label: 'Email', type: 'text', placeholder: 'jane@example.com' },
      { key: 'company', label: 'Company', type: 'text', placeholder: 'Acme Inc.' },
    ],
    payload: values => [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${values.name ?? ''}`,
      `ORG:${values.company ?? ''}`,
      `TEL:${values.phone ?? ''}`,
      `EMAIL:${values.email ?? ''}`,
      'END:VCARD',
    ].join('\n'),
  },
  '/whatsapp-qrcode': {
    title: 'WhatsApp QR code',
    fields: [
      { key: 'phone', label: 'Phone number', type: 'text', placeholder: '15550000000' },
      { key: 'message', label: 'Message', type: 'textarea', placeholder: 'Hi there!' },
    ],
    payload: values => `https://wa.me/${(values.phone ?? '').replace(/\D/g, '')}?text=${encodeURIComponent(values.message ?? '')}`,
  },
  '/wifi-qrcode': {
    title: 'WiFi QR code',
    fields: [
      { key: 'ssid', label: 'Network name', type: 'text', placeholder: 'My WiFi' },
      { key: 'password', label: 'Password', type: 'text', placeholder: 'Network password' },
      { key: 'encryption', label: 'Encryption', type: 'select', default: 'WPA', options: ['WPA', 'WEP', 'nopass'] },
      { key: 'hidden', label: 'Hidden network', type: 'select', default: 'false', options: ['false', 'true'] },
    ],
    payload: values => `WIFI:T:${values.encryption ?? 'WPA'};S:${values.ssid ?? ''};P:${values.password ?? ''};H:${values.hidden ?? 'false'};;`,
  },
};

const dotTypes: { label: string; value: DotType }[] = [
  { label: 'Square', value: 'square' },
  { label: 'Dots', value: 'dots' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Extra rounded', value: 'extra-rounded' },
  { label: 'Classy', value: 'classy' },
  { label: 'Classy rounded', value: 'classy-rounded' },
];

const cornerSquareTypes: { label: string; value: CornerSquareType }[] = [
  { label: 'Square', value: 'square' },
  { label: 'Dot', value: 'dot' },
  { label: 'Extra rounded', value: 'extra-rounded' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Classy', value: 'classy' },
];

const cornerDotTypes: { label: string; value: CornerDotType }[] = [
  { label: 'Dot', value: 'dot' },
  { label: 'Square', value: 'square' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Classy', value: 'classy' },
];

const errorCorrectionLevels: { label: string; value: ErrorCorrectionLevel }[] = [
  { label: 'High · 30%', value: 'H' },
  { label: 'Quartile · 25%', value: 'Q' },
  { label: 'Medium · 15%', value: 'M' },
  { label: 'Low · 7%', value: 'L' },
];

const exportFormats: { label: string; value: FileExtension }[] = [
  { label: 'PNG', value: 'png' },
  { label: 'JPEG', value: 'jpeg' },
  { label: 'WebP', value: 'webp' },
  { label: 'SVG', value: 'svg' },
];

type CanvasShape = 'square' | 'soft-square' | 'rounded-square' | 'extra-rounded' | 'circle' | 'custom';

const canvasShapeOptions: { label: string; value: Exclude<CanvasShape, 'custom'>; shape: ShapeType; round: number }[] = [
  { label: 'Square', value: 'square', shape: 'square', round: 0 },
  { label: 'Soft square', value: 'soft-square', shape: 'square', round: 18 },
  { label: 'Rounded square', value: 'rounded-square', shape: 'square', round: 36 },
  { label: 'Extra rounded', value: 'extra-rounded', shape: 'square', round: 50 },
  { label: 'Circle', value: 'circle', shape: 'circle', round: 100 },
];

const route = useRoute();
const config = computed(() => configs[route.path]);
const values = ref<Record<string, string>>({});
const payload = computed(() => config.value?.payload(values.value) ?? '');

const dotType = ref<DotType>('square');
const cornerSquareType = ref<CornerSquareType>('square');
const cornerDotType = ref<CornerDotType>('square');
const dotColor = ref('#111827');
const cornerSquareColor = ref('#111827');
const cornerDotColor = ref('#111827');
const backgroundColor = ref('#ffffff');
const shape = ref<ShapeType>('square');
const errorCorrectionLevel = ref<ErrorCorrectionLevel>('H');
const size = ref(256);
const margin = ref(16);
const backgroundRound = ref(0);
const logoSize = ref(0.18);
const logoDataUrl = ref('');
const dragActive = ref(false);
const downloading = ref(false);
const fileName = ref('qr-code');
const exportFormat = ref<FileExtension>('png');

const canvasShape = computed<CanvasShape>(() => {
  const exact = canvasShapeOptions.find(option => option.shape === shape.value && option.round === backgroundRound.value);
  return exact?.value ?? 'custom';
});

function onCanvasShapeChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  const option = canvasShapeOptions.find(item => item.value === value);

  if (!option) {
    return;
  }

  shape.value = option.shape;
  backgroundRound.value = option.round;
}

const qrContainer = ref<HTMLElement | null>(null);
let qrCode: QRCodeStyling | undefined;
let logoObjectUrl = '';

const effectiveSize = computed(() => size.value || 640);

const styledQrOptions = computed<Options>(() => ({
  type: 'svg',
  shape: shape.value,
  width: effectiveSize.value,
  height: effectiveSize.value,
  margin: margin.value,
  data: payload.value || ' ',
  qrOptions: { errorCorrectionLevel: errorCorrectionLevel.value },
  dotsOptions: { type: dotType.value, color: dotColor.value, roundSize: true },
  cornersSquareOptions: { type: cornerSquareType.value, color: cornerSquareColor.value },
  cornersDotOptions: { type: cornerDotType.value, color: cornerDotColor.value },
  backgroundOptions: { color: backgroundColor.value, round: backgroundRound.value / 100 },
  image: logoDataUrl.value || undefined,
  imageOptions: {
    crossOrigin: 'anonymous',
    hideBackgroundDots: true,
    imageSize: logoSize.value,
    margin: 6,
  },
}));

const safeFileName = computed(() => fileName.value.trim().replace(/[^\w-]+/g, '-') || 'qr-code');

watch(config, () => {
  values.value = Object.fromEntries(config.value?.fields.map(field => [field.key, field.default ?? '']) ?? []);
}, { immediate: true });

watch(styledQrOptions, (options) => {
  qrCode?.update(options);
}, { deep: true });

onMounted(() => {
  qrCode = new QRCodeStyling(styledQrOptions.value);
  if (qrContainer.value) {
    qrCode.append(qrContainer.value);
  }
});

onBeforeUnmount(() => {
  if (logoObjectUrl) {
    URL.revokeObjectURL(logoObjectUrl);
  }
});

function setLogo(file?: File) {
  if (!file?.type.startsWith('image/')) {
    return;
  }

  if (logoObjectUrl) {
    URL.revokeObjectURL(logoObjectUrl);
  }

  logoObjectUrl = URL.createObjectURL(file);
  logoDataUrl.value = logoObjectUrl;
}

function onLogoInput(event: Event) {
  const input = event.target as HTMLInputElement;
  setLogo(input.files?.[0]);
  input.value = '';
}

function onLogoDrop(event: DragEvent) {
  dragActive.value = false;
  setLogo(event.dataTransfer?.files?.[0]);
}

function removeLogo() {
  if (logoObjectUrl) {
    URL.revokeObjectURL(logoObjectUrl);
    logoObjectUrl = '';
  }

  logoDataUrl.value = '';
}

async function downloadQRCode() {
  if (!qrCode) {
    return;
  }

  downloading.value = true;

  try {
    await qrCode.download({ name: safeFileName.value, extension: exportFormat.value });
  }
  catch (error) {
    console.error('QR download failed', error);
  }
  finally {
    downloading.value = false;
  }
}
</script>

<template>
  <div class="qr-tool-page">
    <div v-if="config" class="qr-tool-card">
      <div class="qr-tool-heading">
        <span class="qr-tool-badge">QR Studio</span>
        <h2>{{ config.title }}</h2>
        <p>Create the code, style it, then export it in the format you need.</p>
      </div>

      <div class="qr-tool-grid">
        <div class="qr-controls">
          <section class="qr-section">
            <div class="qr-section-title">
              <span>1</span>
              <div>
                <h3>Content</h3>
                <p>These values are encoded into the QR code.</p>
              </div>
            </div>

            <label v-for="field in config.fields" :key="field.key" class="qr-field">
              <span>{{ field.label }}</span>

              <select v-if="field.type === 'select'" v-model="values[field.key]" class="qr-input">
                <option v-for="option in field.options" :key="option" :value="option">{{ option }}</option>
              </select>

              <textarea
                v-else-if="field.type === 'textarea'"
                v-model="values[field.key]"
                class="qr-input qr-textarea"
                rows="3"
                :placeholder="field.placeholder"
              />

              <input v-else v-model="values[field.key]" class="qr-input" type="text" :placeholder="field.placeholder">
            </label>
          </section>

          <section class="qr-section">
            <div class="qr-section-title">
              <span>2</span>
              <div>
                <h3>Shape & pattern</h3>
                <p>Choose how the modules and finder squares are drawn.</p>
              </div>
            </div>

            <div class="qr-option-grid">
              <label class="qr-field">
                <span>Canvas shape</span>
                <select class="qr-input" :value="canvasShape" @change="onCanvasShapeChange">
                  <option v-if="canvasShape === 'custom'" value="custom" disabled>Custom</option>
                  <option v-for="option in canvasShapeOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </label>

              <label class="qr-field">
                <span>Dot style</span>
                <select v-model="dotType" class="qr-input">
                  <option v-for="option in dotTypes" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </label>

              <label class="qr-field">
                <span>Corner square</span>
                <select v-model="cornerSquareType" class="qr-input">
                  <option v-for="option in cornerSquareTypes" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </label>

              <label class="qr-field">
                <span>Corner dot</span>
                <select v-model="cornerDotType" class="qr-input">
                  <option v-for="option in cornerDotTypes" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </label>

              <label class="qr-field">
                <span>Error correction</span>
                <select v-model="errorCorrectionLevel" class="qr-input">
                  <option v-for="option in errorCorrectionLevels" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </label>

              <label class="qr-field">
                <span>Export size · {{ size }}px</span>
                <input v-model.number="size" class="qr-range" type="range" min="256" max="1024" step="32">
              </label>

              <label class="qr-field">
                <span>Quiet zone · {{ margin }}</span>
                <input v-model.number="margin" class="qr-range" type="range" min="0" max="16" step="1">
              </label>

              <label class="qr-field">
                <span>Background radius · {{ backgroundRound }}%</span>
                <input v-model.number="backgroundRound" class="qr-range" type="range" min="0" max="100" step="1">
              </label>
            </div>
          </section>

          <section class="qr-section">
            <div class="qr-section-title">
              <span>3</span>
              <div>
                <h3>Colors</h3>
                <p>Pick colors that keep enough contrast to scan reliably.</p>
              </div>
            </div>

            <div class="qr-color-grid">
              <label class="qr-color-field">
                <span>Dots</span>
                <input v-model="dotColor" type="color">
                <code>{{ dotColor }}</code>
              </label>
              <label class="qr-color-field">
                <span>Corner squares</span>
                <input v-model="cornerSquareColor" type="color">
                <code>{{ cornerSquareColor }}</code>
              </label>
              <label class="qr-color-field">
                <span>Corner dots</span>
                <input v-model="cornerDotColor" type="color">
                <code>{{ cornerDotColor }}</code>
              </label>
              <label class="qr-color-field">
                <span>Background</span>
                <input v-model="backgroundColor" type="color">
                <code>{{ backgroundColor }}</code>
              </label>
            </div>
          </section>

          <section class="qr-section">
            <div class="qr-section-title">
              <span>4</span>
              <div>
                <h3>Logo</h3>
                <p>Add a center image and adjust how much space it takes.</p>
              </div>
            </div>

            <label
              class="qr-upload"
              :class="{ active: dragActive }"
              @dragover.prevent="dragActive = true"
              @dragleave.prevent="dragActive = false"
              @drop.prevent="onLogoDrop"
            >
              <input type="file" accept="image/*" @change="onLogoInput">
              <strong>{{ logoDataUrl ? 'Replace logo' : 'Drop a logo here or click to upload' }}</strong>
              <span>PNG, JPG, JPEG, GIF or SVG</span>
            </label>

            <div v-if="logoDataUrl" class="qr-logo-row">
              <img :src="logoDataUrl" alt="QR logo preview">
              <div>
                <label class="qr-field">
                  <span>Logo size · {{ Math.round(logoSize * 100) }}%</span>
                  <input v-model.number="logoSize" class="qr-range" type="range" min="0.08" max="0.32" step="0.01">
                </label>
                <button type="button" class="qr-remove-logo" @click="removeLogo">
                  Remove logo
                </button>
              </div>
            </div>
          </section>
        </div>

        <aside class="qr-preview">
          <div class="qr-preview-stage">
            <div ref="qrContainer" class="qr-canvas" data-testid="styled-qr" />
          </div>

          <div class="qr-export">
            <div class="qr-export-heading">
              <h3>Export</h3>
              <span>{{ exportFormat.toUpperCase() }}</span>
            </div>

            <label class="qr-field">
              <span>File name</span>
              <input v-model="fileName" class="qr-input" type="text" placeholder="qr-code">
            </label>

            <div class="qr-format-row">
              <button
                v-for="option in exportFormats"
                :key="option.value"
                type="button"
                class="qr-format"
                :class="{ active: exportFormat === option.value }"
                @click="exportFormat = option.value"
              >
                {{ option.label }}
              </button>
            </div>

            <button type="button" class="qr-download" :disabled="downloading" @click="downloadQRCode">
              {{ downloading ? 'Preparing...' : `Download ${exportFormat.toUpperCase()}` }}
            </button>

            <code class="qr-payload">{{ payload || 'Enter details to generate a QR code' }}</code>
          </div>
        </aside>
      </div>
    </div>

    <div v-else class="qr-tool-card">
      <h2>QR tool not found</h2>
    </div>
  </div>
</template>

<style scoped lang="less">
.qr-tool-page { display: flex; justify-content: center; padding: 8px 0 40px; }
.qr-tool-card { width: 100%; max-width: 1180px; padding: 28px; border: 1px solid var(--app-border); border-radius: 16px; background: var(--app-surface); box-shadow: var(--app-shadow-sm); }
.qr-tool-heading { margin-bottom: 24px; }
.qr-tool-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.qr-tool-card h2 { margin: 12px 0 6px; color: var(--app-text); font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
.qr-tool-heading p { margin: 0; color: var(--app-text-muted); font-size: 13px; }
.qr-tool-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(300px, .65fr); gap: 24px; align-items: start; }
.qr-controls { display: flex; flex-direction: column; gap: 16px; }
.qr-section { padding: 20px; border: 1px solid var(--app-border); border-radius: 14px; background: var(--app-surface-2); }
.qr-section-title { display: flex; gap: 12px; align-items: center; margin-bottom: 18px; span { display: grid; width: 28px; height: 28px; flex: 0 0 28px; place-items: center; border-radius: 8px; background: var(--app-primary); color: #fff; font-size: 12px; font-weight: 700; } h3 { margin: 0; color: var(--app-text); font-size: 14px; font-weight: 700; } p { margin: 3px 0 0; color: var(--app-text-muted); font-size: 11.5px; } }
.qr-field { display: flex; flex-direction: column; gap: 7px; span { color: var(--app-text-muted); font-size: 12px; font-weight: 600; } }
.qr-input { width: 100%; padding: 10px 12px; border: 1px solid var(--app-border); border-radius: 10px; background: var(--app-surface); color: var(--app-text); font: inherit; font-size: 13px; outline: none; &:focus { border-color: var(--app-primary); box-shadow: 0 0 0 3px var(--app-primary-soft); } }
.qr-textarea { min-height: 76px; resize: vertical; }
.qr-controls > .qr-section > .qr-field + .qr-field { margin-top: 14px; }
.qr-option-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.qr-range { width: 100%; height: 38px; margin: 0; accent-color: var(--app-primary); }
.qr-color-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.qr-color-field { display: grid; grid-template-columns: auto 44px 1fr; gap: 10px; align-items: center; padding: 10px; border: 1px solid var(--app-border); border-radius: 10px; background: var(--app-surface); span { color: var(--app-text-muted); font-size: 12px; font-weight: 600; } input { width: 44px; height: 30px; padding: 0; border: 1px solid var(--app-border); border-radius: 7px; background: transparent; cursor: pointer; } code { color: var(--app-text); font-size: 11px; } }
.qr-upload { display: flex; min-height: 108px; flex-direction: column; gap: 5px; align-items: center; justify-content: center; border: 1px dashed var(--app-border); border-radius: 12px; background: var(--app-surface); color: var(--app-text-muted); cursor: pointer; text-align: center; transition: .18s ease; &:hover, &.active { border-color: var(--app-primary); background: var(--app-primary-soft); } input { display: none; } strong { color: var(--app-text); font-size: 12.5px; } span { font-size: 11px; } }
.qr-logo-row { display: flex; gap: 14px; align-items: center; margin-top: 14px; img { width: 56px; height: 56px; border: 1px solid var(--app-border); border-radius: 10px; object-fit: contain; } > div { flex: 1; } }
.qr-remove-logo { margin-top: 8px; padding: 6px 10px; border: 1px solid var(--app-border); border-radius: 8px; background: transparent; color: var(--app-text-muted); cursor: pointer; font: inherit; font-size: 11.5px; }
.qr-preview { position: sticky; top: 18px; display: flex; flex-direction: column; gap: 16px; }
.qr-preview-stage { display: grid; min-height: 320px; place-items: center; padding: 24px; border: 1px solid var(--app-border); border-radius: 14px; background: var(--app-surface-2); }
.qr-canvas { display: grid; width: 100%; place-items: center; :deep(svg), :deep(canvas) { width: 100% !important; max-width: 280px; height: auto !important; border-radius: 10px; } }
.qr-export { display: flex; flex-direction: column; gap: 14px; padding: 20px; border: 1px solid var(--app-border); border-radius: 14px; background: var(--app-surface-2); }
.qr-export-heading { display: flex; align-items: center; justify-content: space-between; h3 { margin: 0; color: var(--app-text); font-size: 14px; font-weight: 700; } span { padding: 4px 8px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10px; font-weight: 700; } }
.qr-format-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.qr-format { padding: 8px 4px; border: 1px solid var(--app-border); border-radius: 8px; background: var(--app-surface); color: var(--app-text-muted); cursor: pointer; font: inherit; font-size: 11px; font-weight: 700; &.active { border-color: var(--app-primary); background: var(--app-primary-soft); color: var(--app-primary); } }
.qr-download { width: 100%; padding: 11px; border: 1px solid transparent; border-radius: 10px; background: var(--app-primary); color: #fff; cursor: pointer; font: inherit; font-size: 13px; font-weight: 700; &:disabled { cursor: wait; opacity: .7; } }
.qr-payload { display: block; max-height: 90px; padding: 10px; overflow: auto; border-radius: 8px; background: var(--app-surface); color: var(--app-text-muted); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; overflow-wrap: anywhere; }
@media (max-width: 980px) { .qr-tool-grid { grid-template-columns: 1fr; } .qr-preview { position: static; } }
@media (max-width: 640px) { .qr-tool-card { padding: 18px; } .qr-option-grid, .qr-color-grid { grid-template-columns: 1fr; } }
</style>
