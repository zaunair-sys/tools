<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const pagesToRemove = ref('');
const pageCount = ref(0);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const resultPdfBytes = ref<Uint8Array | null>(null);
const resultPageCount = ref(0);
const errorMessage = ref('');

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  resultPdfBytes.value = null;
  errorMessage.value = '';

  uploadedFile.arrayBuffer().then((buffer) => {
    PDFDocument.load(buffer).then((doc) => {
      pageCount.value = doc.getPageCount();
    });
  });
}

function parsePagesToRemove(): Set<number> {
  const pages = new Set<number>();
  const parts = pagesToRemove.value.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.includes('-')) {
      const [start, end] = trimmed.split('-').map(s => Number.parseInt(s.trim(), 10));
      if (!Number.isNaN(start) && !Number.isNaN(end)) {
        for (let i = start; i <= end; i++) {
          pages.add(i - 1);
        }
      }
    }
    else {
      const num = Number.parseInt(trimmed, 10);
      if (!Number.isNaN(num)) {
        pages.add(num - 1);
      }
    }
  }

  return new Set([...pages].filter(i => i >= 0 && i < pageCount.value));
}

async function removePages() {
  if (!file.value) return;

  if (!pagesToRemove.value) {
    errorMessage.value = 'Please specify pages to remove.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes);
    const pagesToKeep = doc.getPageIndices().filter(i => !parsePagesToRemove().has(i));

    if (pagesToKeep.length === 0) {
      errorMessage.value = 'Cannot remove all pages. The document must have at least one page.';
      status.value = 'error';
      return;
    }

    if (pagesToKeep.length === doc.getPageCount()) {
      errorMessage.value = 'No pages were removed. Check your page numbers.';
      status.value = 'error';
      return;
    }

    const newDoc = await PDFDocument.create();
    const copiedPages = await newDoc.copyPages(doc, pagesToKeep);
    copiedPages.forEach(page => newDoc.addPage(page));

    resultPdfBytes.value = await newDoc.save();
    resultPageCount.value = newDoc.getPageCount();
    status.value = 'done';
  }
  catch {
    errorMessage.value = 'Failed to remove pages from PDF.';
    status.value = 'error';
  }
}

function downloadResult() {
  if (!resultPdfBytes.value || !file.value) return;
  const blob = new Blob([resultPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `modified_${file.value.name}`;
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div>
    <c-card>
      <c-file-upload
        accept=".pdf"
        title="Drag and drop a PDF file here, or click to select a file"
        @file-upload="onFileUpload"
      />
    </c-card>

    <c-card v-if="file" mt-4>
      <div flex items-center gap-3 mb-4>
        <span class="i-ph-file-pdf-duotone text-xl" />
        <span flex-1 truncate>{{ file.name }}</span>
        <span op-60>{{ formatBytes(file.size) }}</span>
        <span op-60>· {{ pageCount }} pages</span>
      </div>

      <n-form>
        <n-form-item label="Pages to remove">
          <n-input
            v-model:value="pagesToRemove"
            placeholder="e.g. 1,3,5-7"
          />
        </n-form-item>
      </n-form>

      <c-button :loading="status === 'loading'" @click="removePages">
        Remove pages
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>Pages removed successfully! ({{ resultPageCount }} pages remaining)</span>
        <c-button @click="downloadResult">
          Download modified PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
