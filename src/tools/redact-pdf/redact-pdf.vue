<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { PDFDocument, rgb } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.js', import.meta.url).toString();

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const pageCount = ref(0);
const searchText = ref('');
const redactScope = ref<'all' | 'range'>('all');
const pageRange = ref('');
const errorMessage = ref('');
const redactedPdfBytes = ref<Uint8Array | null>(null);
const matchesFound = ref(0);

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  redactedPdfBytes.value = null;
  errorMessage.value = '';
  pageCount.value = 0;
  matchesFound.value = 0;

  const reader = new FileReader();
  reader.onload = () => {
    const arrayBuffer = reader.result as ArrayBuffer;
    PDFDocument.load(arrayBuffer, { ignoreEncryption: true }).then(doc => {
      pageCount.value = doc.getPageCount();
    }).catch(() => {
      errorMessage.value = 'Invalid PDF file.';
      status.value = 'error';
    });
  };
  reader.readAsArrayBuffer(uploadedFile);
}

function parsePageRange(): number[] {
  if (redactScope.value === 'all') {
    return Array.from({ length: pageCount.value }, (_, i) => i + 1);
  }
  const pages: number[] = [];
  const parts = pageRange.value.split(',');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.includes('-')) {
      const [start, end] = trimmed.split('-').map(s => parseInt(s.trim(), 10));
      if (!isNaN(start) && !isNaN(end)) {
        for (let i = start; i <= end; i++) pages.push(i);
      }
    }
    else {
      const num = parseInt(trimmed, 10);
      if (!isNaN(num)) pages.push(num);
    }
  }
  return [...new Set(pages)].filter(p => p >= 1 && p <= pageCount.value).sort((a, b) => a - b);
}

async function redactPdf() {
  if (!file.value || !searchText.value.trim()) {
    errorMessage.value = 'Please upload a PDF and enter text to search.';
    status.value = 'error';
    return;
  }

  const targetPages = parsePageRange();
  if (targetPages.length === 0) {
    errorMessage.value = 'No valid pages selected for redaction.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';
  matchesFound.value = 0;

  try {
    const fileBytes = await file.value.arrayBuffer();
    const pdfDoc = await pdfjsLib.getDocument({ data: fileBytes.slice(0) }).promise;
    const pdfLibDoc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });

    let totalMatches = 0;

    for (const pageNum of targetPages) {
      const pageIndex = pageNum - 1;
      const pdfjsPage = await pdfDoc.getPage(pageNum);
      const textContent = await pdfjsPage.getTextContent();
      const viewport = pdfjsPage.getViewport({ scale: 1 });
      const pageHeight = viewport.height;

      const textItems = textContent.items.filter((item: any) => item.str);
      const searchLower = searchText.value.toLowerCase();

      const matches: { x: number; y: number; width: number; height: number }[] = [];

      for (const item of textItems) {
        const str = (item as any).str;
        const itemText = str;
        const itemLower = itemText.toLowerCase();
        let idx = itemLower.indexOf(searchLower);
        if (idx === -1) continue;

        const transform = (item as any).transform;
        const fontSize = (item as any).height || (item as any).fontSize || 12;
        const charSpacing = (item as any).charSpacing || 0;
        const scale = (item as any).width || (item as any).transform?.[0] || fontSize;

        while (idx !== -1) {
          const prefix = itemText.slice(0, idx);
          const prefixWidth = prefix.length * (scale / itemText.length) || 0;
          const matchWidth = searchText.value.length * (scale / itemText.length) || fontSize * searchText.value.length * 0.5;

          const x = transform[4] + prefixWidth;
          const y = pageHeight - transform[5];

          matches.push({
            x,
            y: y - fontSize,
            width: matchWidth,
            height: fontSize + 2,
          });

          idx = itemLower.indexOf(searchLower, idx + 1);
        }
      }

      if (matches.length > 0) {
        const page = pdfLibDoc.getPages()[pageIndex];
        for (const match of matches) {
          page.drawRectangle({
            x: match.x,
            y: match.y,
            width: match.width,
            height: match.height,
            color: rgb(0, 0, 0),
          });
        }
        totalMatches += matches.length;
      }
    }

    matchesFound.value = totalMatches;

    if (totalMatches === 0) {
      errorMessage.value = `No matches found for "${searchText.value}".`;
      status.value = 'error';
      return;
    }

    redactedPdfBytes.value = await pdfLibDoc.save();
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to redact PDF. Ensure the file is a valid PDF.';
    status.value = 'error';
  }
}

function downloadRedacted() {
  if (!redactedPdfBytes.value || !file.value) return;
  const blob = new Blob([redactedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `redacted_${file.value.name}`;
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
        <n-form-item label="Text to search and redact">
          <n-input
            v-model:value="searchText"
            placeholder="Enter text to redact"
          />
        </n-form-item>

        <n-form-item label="Redact on pages">
          <n-radio-group v-model:value="redactScope">
            <n-space>
              <n-radio value="all">
                All pages
              </n-radio>
              <n-radio value="range">
                Specific pages
              </n-radio>
            </n-space>
          </n-radio-group>
        </n-form-item>

        <n-form-item v-if="redactScope === 'range'" label="Page range">
          <n-input
            v-model:value="pageRange"
            placeholder="e.g. 1,3,5-8"
          />
        </n-form-item>
      </n-form>

      <c-button
        :disabled="!searchText.trim()"
        :loading="status === 'loading'"
        @click="redactPdf"
      >
        Redact PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3 mb-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1 font-bold>Redaction complete!</span>
      </div>
      <div mb-3>
        <n-tag type="warning">
          {{ matchesFound }} occurrence{{ matchesFound > 1 ? 's' : '' }} redacted
        </n-tag>
      </div>
      <c-button @click="downloadRedacted">
        Download redacted PDF
      </c-button>
    </c-card>
  </div>
</template>
