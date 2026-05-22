<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const pageCount = ref(0);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const splitPages = ref<{ pageNumber: number; bytes: Uint8Array }[]>([]);
const errorMessage = ref('');
const pdfBytes = ref<ArrayBuffer | null>(null);

async function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  splitPages.value = [];
  errorMessage.value = '';
  pdfBytes.value = null;

  try {
    const bytes = await uploadedFile.arrayBuffer();
    pdfBytes.value = bytes;
    const doc = await PDFDocument.load(bytes);
    pageCount.value = doc.getPageCount();
  }
  catch {
    errorMessage.value = 'Invalid PDF file.';
    status.value = 'error';
  }
}

async function splitPdf() {
  if (!pdfBytes.value || !file.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const sourceDoc = await PDFDocument.load(pdfBytes.value);
    const totalPages = sourceDoc.getPageCount();
    const pages: { pageNumber: number; bytes: Uint8Array }[] = [];

    for (let i = 0; i < totalPages; i++) {
      const newDoc = await PDFDocument.create();
      const [copiedPage] = await newDoc.copyPages(sourceDoc, [i]);
      newDoc.addPage(copiedPage);
      const pageBytes = await newDoc.save();
      pages.push({ pageNumber: i + 1, bytes: pageBytes });
    }

    splitPages.value = pages;
    status.value = 'done';
  }
  catch {
    errorMessage.value = 'Failed to split PDF.';
    status.value = 'error';
  }
}

function downloadPage(page: { pageNumber: number; bytes: Uint8Array }) {
  const blob = new Blob([page.bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${file.value!.name.replace('.pdf', '')}_page_${page.pageNumber}.pdf`;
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
      <div flex items-center gap-3>
        <span class="i-ph-file-pdf-duotone text-xl" />
        <span flex-1 truncate>{{ file.name }}</span>
        <span op-60>{{ formatBytes(file.size) }}</span>
        <span op-60>· {{ pageCount }} pages</span>
        <c-button :loading="status === 'loading'" @click="splitPdf">
          Split into single pages
        </c-button>
      </div>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <div v-if="status === 'done'" mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4>
      <c-card v-for="page in splitPages" :key="page.pageNumber">
        <div flex flex-col items-center gap-2>
          <span class="i-ph-file-pdf-duotone text-3xl" />
          <span font-bold>Page {{ page.pageNumber }}</span>
          <c-button size="small" @click="downloadPage(page)">
            Download
          </c-button>
        </div>
      </c-card>
    </div>
  </div>
</template>
