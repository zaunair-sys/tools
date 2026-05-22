<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const totalPages = ref(0);
const newOrder = ref('');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

async function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  errorMessage.value = '';
  newOrder.value = '';

  try {
    const buffer = await uploadedFile.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    totalPages.value = doc.getPageCount();
    newOrder.value = Array.from({ length: totalPages.value }, (_, i) => i + 1).join(', ');
  } catch (e) {
    errorMessage.value = 'Failed to read PDF file. Make sure it is a valid PDF.';
    status.value = 'error';
  }
}

async function onRearrange() {
  if (!file.value || !newOrder.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const parts = newOrder.value.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n) && n >= 1 && n <= totalPages.value);
    const unique = [...new Set(parts)];

    if (unique.length !== totalPages.value || parts.length !== totalPages.value) {
      errorMessage.value = `Please enter all ${totalPages.value} page numbers in your desired order (e.g. 3, 1, 2, 4).`;
      status.value = 'error';
      return;
    }

    const buffer = await file.value.arrayBuffer();
    const srcDoc = await PDFDocument.load(buffer);
    const newDoc = await PDFDocument.create();
    const copiedPages = await newDoc.copyPages(srcDoc, parts.map(p => p - 1));
    copiedPages.forEach(page => newDoc.addPage(page));

    const pdfBytes = await newDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rearranged-${file.value.name}`;
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while rearranging pages.';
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
        <n-form-item label="New page order (comma-separated, e.g. 3, 1, 2, 4)">
          <n-input
            v-model:value="newOrder"
            :placeholder="Array.from({ length: totalPages }, (_, i) => i + 1).join(', ')"
            :disabled="status === 'loading'"
          />
        </n-form-item>
      </n-form>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="!newOrder || status === 'loading'"
          @click="onRearrange"
        >
          {{ status === 'loading' ? 'Processing...' : 'Rearrange pages' }}
        </c-button>
      </div>
    </div>
  </c-card>
</template>
