<script setup lang="ts">
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const POSITIONS = [
  { label: 'Bottom center', value: 'bottom-center' },
  { label: 'Bottom left', value: 'bottom-left' },
  { label: 'Bottom right', value: 'bottom-right' },
  { label: 'Top center', value: 'top-center' },
  { label: 'Top left', value: 'top-left' },
  { label: 'Top right', value: 'top-right' },
];

const FORMATS = [
  { label: 'Page X of Y', value: 'page-x-of-y' },
  { label: 'X', value: 'x' },
  { label: 'Page X', value: 'page-x' },
];

const file = ref<File | null>(null);
const totalPages = ref(0);
const position = ref('bottom-center');
const format = ref('page-x-of-y');
const startNumber = ref(1);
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

function getPositionCoords(width: number, height: number, fontSize: number, textWidth: number): { x: number; y: number } {
  const margin = 40;
  switch (position.value) {
    case 'bottom-left':
      return { x: margin, y: margin };
    case 'bottom-right':
      return { x: width - margin - textWidth, y: margin };
    case 'top-center':
      return { x: (width - textWidth) / 2, y: height - margin - fontSize };
    case 'top-left':
      return { x: margin, y: height - margin - fontSize };
    case 'top-right':
      return { x: width - margin - textWidth, y: height - margin - fontSize };
    default:
      return { x: (width - textWidth) / 2, y: margin };
  }
}

async function onAddPageNumbers() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const buffer = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const fontSize = 12;
    const pages = doc.getPages();

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const { width, height } = page.getSize();
      const pageNum = startNumber.value + i;

      let text: string;
      switch (format.value) {
        case 'page-x-of-y':
          text = `Page ${pageNum} of ${startNumber.value + totalPages.value - 1}`;
          break;
        case 'page-x':
          text = `Page ${pageNum}`;
          break;
        default:
          text = `${pageNum}`;
      }

      const textWidth = font.widthOfTextAtSize(text, fontSize);
      const pos = getPositionCoords(width, height, fontSize, textWidth);

      page.drawText(text, {
        x: pos.x,
        y: pos.y,
        size: fontSize,
        font,
        color: rgb(0, 0, 0),
      });
    }

    const pdfBytes = await doc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `numbered-${file.value.name}`;
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while adding page numbers.';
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
        <n-grid cols="2" x-gap="12">
          <n-gi>
            <n-form-item label="Position">
              <n-select v-model:value="position" :options="POSITIONS" />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="Format">
              <n-select v-model:value="format" :options="FORMATS" />
            </n-form-item>
          </n-gi>
        </n-grid>

        <n-form-item label="Starting number">
          <n-input-number v-model:value="startNumber" :min="1" />
        </n-form-item>
      </n-form>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="status === 'loading'"
          @click="onAddPageNumbers"
        >
          {{ status === 'loading' ? 'Processing...' : 'Add page numbers' }}
        </c-button>
      </div>
    </div>
  </c-card>
</template>
