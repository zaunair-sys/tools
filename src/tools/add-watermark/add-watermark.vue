<script setup lang="ts">
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const POSITIONS = [
  { label: 'Center', value: 'center' },
  { label: 'Top left', value: 'top-left' },
  { label: 'Top right', value: 'top-right' },
  { label: 'Bottom left', value: 'bottom-left' },
  { label: 'Bottom right', value: 'bottom-right' },
];

const file = ref<File | null>(null);
const totalPages = ref(0);
const watermarkText = ref('');
const opacity = ref(0.3);
const rotation = ref(0);
const position = ref('center');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

async function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  errorMessage.value = '';

  try {
    const buffer = await uploadedFile.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    totalPages.value = doc.getPageCount();
  } catch (e) {
    errorMessage.value = 'Failed to read PDF file. Make sure it is a valid PDF.';
    status.value = 'error';
  }
}

function getPosition(size: [number, number], textWidth: number, textHeight: number): { x: number; y: number } {
  const margin = 40;
  switch (position.value) {
    case 'top-left':
      return { x: margin, y: size[1] - margin - textHeight };
    case 'top-right':
      return { x: size[0] - margin - textWidth, y: size[1] - margin - textHeight };
    case 'bottom-left':
      return { x: margin, y: margin };
    case 'bottom-right':
      return { x: size[0] - margin - textWidth, y: margin };
    default:
      return { x: (size[0] - textWidth) / 2, y: (size[1] - textHeight) / 2 };
  }
}

async function onAddWatermark() {
  if (!file.value || !watermarkText.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const buffer = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const fontSize = 60;

    const pages = doc.getPages();

    for (const page of pages) {
      const { width, height } = page.getSize();
      const textWidth = font.widthOfTextAtSize(watermarkText.value, fontSize);
      const textHeight = fontSize;

      const pos = getPosition([width, height], textWidth, textHeight);

      page.drawText(watermarkText.value, {
        x: pos.x,
        y: pos.y,
        size: fontSize,
        font,
        color: rgb(0, 0, 0),
        opacity: opacity.value,
        rotate: degrees(rotation.value),
      });
    }

    const pdfBytes = await doc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `watermarked-${file.value.name}`;
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while adding the watermark.';
    status.value = 'error';
  }
}
</script>

<template>
  <c-card>
    <c-file-upload
      title="Drag and drop a PDF file here, or click to select a file"
      accept=".pdf"
      @file-upload="onFileUpload"
    />

    <div v-if="file" mt-4>
      <div flex items-center gap-2 mb-2>
        <span font-bold>{{ file.name }}</span>
        <span text-sm text-gray-400>({{ formatBytes(file.size) }})</span>
      </div>

      <div v-if="totalPages > 0" mb-4>
        <span>Total pages: <strong>{{ totalPages }}</strong></span>
      </div>

      <n-form>
        <n-form-item label="Watermark text">
          <n-input
            v-model:value="watermarkText"
            placeholder="CONFIDENTIAL"
            :disabled="status === 'loading'"
          />
        </n-form-item>

        <n-grid cols="2" x-gap="12">
          <n-gi>
            <n-form-item label="Opacity">
              <n-slider v-model:value="opacity" :min="0" :max="1" :step="0.05" />
              <span ml-2 text-sm>{{ opacity }}</span>
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="Rotation (degrees)">
              <n-slider v-model:value="rotation" :min="-180" :max="180" :step="1" />
              <span ml-2 text-sm>{{ rotation }}°</span>
            </n-form-item>
          </n-gi>
        </n-grid>

        <n-form-item label="Position">
          <n-radio-group v-model:value="position">
            <n-space>
              <n-radio v-for="pos in POSITIONS" :key="pos.value" :value="pos.value">
                {{ pos.label }}
              </n-radio>
            </n-space>
          </n-radio-group>
        </n-form-item>
      </n-form>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="!watermarkText || status === 'loading'"
          @click="onAddWatermark"
        >
          {{ status === 'loading' ? 'Processing...' : 'Add watermark' }}
        </c-button>
      </div>
    </div>
  </c-card>
</template>
