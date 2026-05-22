<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const totalPages = ref(0);
const pageRange = ref('');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

function parsePageRange(range: string, max: number): number[] {
  const pages = new Set<number>();
  const parts = range.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const rangeMatch = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
    if (rangeMatch) {
      const start = Math.max(1, parseInt(rangeMatch[1], 10));
      const end = Math.min(max, parseInt(rangeMatch[2], 10));
      for (let i = start; i <= end; i++) {
        pages.add(i);
      }
    } else {
      const num = parseInt(trimmed, 10);
      if (!isNaN(num) && num >= 1 && num <= max) {
        pages.add(num);
      }
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
}

async function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  errorMessage.value = '';
  pageRange.value = '';

  try {
    const buffer = await uploadedFile.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    totalPages.value = doc.getPageCount();
  } catch (e) {
    errorMessage.value = 'Failed to read PDF file. Make sure it is a valid PDF.';
    status.value = 'error';
  }
}

async function onExtract() {
  if (!file.value || !pageRange.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const buffer = await file.value.arrayBuffer();
    const srcDoc = await PDFDocument.load(buffer);
    const pages = parsePageRange(pageRange.value, totalPages.value);

    if (pages.length === 0) {
      errorMessage.value = 'No valid pages in the specified range.';
      status.value = 'error';
      return;
    }

    const newDoc = await PDFDocument.create();
    const copiedPages = await newDoc.copyPages(srcDoc, pages.map(p => p - 1));
    copiedPages.forEach(page => newDoc.addPage(page));

    const pdfBytes = await newDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extracted-pages-${file.value.name}`;
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while extracting pages.';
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
        <n-form-item label="Page range (e.g. 1-3,5,7-9)">
          <n-input
            v-model:value="pageRange"
            placeholder="e.g. 1-3,5,7-9"
            :disabled="status === 'loading'"
          />
        </n-form-item>
      </n-form>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="!pageRange || status === 'loading'"
          @click="onExtract"
        >
          {{ status === 'loading' ? 'Processing...' : 'Extract pages' }}
        </c-button>
      </div>
    </div>
  </c-card>
</template>
