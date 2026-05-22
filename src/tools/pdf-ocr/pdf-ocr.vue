<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { formatBytes } from '@/utils/convert';
import { useCopy } from '@/composable/copy';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const file = ref<File | null>(null);
const language = ref('eng');
const status = ref<'idle' | 'loading' | 'done' | 'error' | 'no-text'>('idle');
const errorMessage = ref('');
const extractedText = ref('');
const progress = ref(0);

// Since we're extracting text from text-based PDFs (not scanning OCR),
// we use pdfjs-dist's getTextContent. For scanned PDFs, we show a message.
const isScannedPdf = ref(false);

const { copy } = useCopy({ source: extractedText, text: 'Extracted text copied to clipboard' });

async function extractText() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  extractedText.value = '';
  isScannedPdf.value = false;
  progress.value = 0;

  try {
    const arrayBuffer = await file.value.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      if (content.items.length === 0) {
        isScannedPdf.value = true;
      }

      const pageText = content.items.map((item: any) => item.str).join(' ');
      fullText += pageText + '\n';
      progress.value = Math.round((i / pdf.numPages) * 100);
    }

    if (!fullText.trim() && isScannedPdf.value) {
      status.value = 'no-text';
      extractedText.value = fullText;
      return;
    }

    extractedText.value = fullText.trim();
    status.value = fullText.trim() ? 'done' : 'no-text';
  } catch (e) {
    status.value = 'error';
    errorMessage.value = e instanceof Error ? e.message : 'Failed to extract text from PDF';
  }
}

async function copyText() {
  copy(extractedText.value);
}
</script>

<template>
  <div flex flex-col gap-4>
    <c-card title="Upload PDF">
      <c-file-upload
        title="Drag and drop a PDF file here, or click to select a file"
        accept=".pdf"
        @file-upload="file = $event"
      />
      <div v-if="file" mt-2 flex gap-2 items-center>
        <span font-bold>{{ file.name }}</span>
        <span text-sm text-gray-400>{{ formatBytes(file.size) }}</span>
      </div>
    </c-card>

    <c-card title="Language">
      <c-select
        v-model:value="language"
        :options="[
          { label: 'English', value: 'eng' },
          { label: 'French', value: 'fra' },
          { label: 'German', value: 'deu' },
          { label: 'Spanish', value: 'spa' },
          { label: 'Italian', value: 'ita' },
          { label: 'Portuguese', value: 'por' },
          { label: 'Dutch', value: 'nld' },
          { label: 'Russian', value: 'rus' },
          { label: 'Chinese (Simplified)', value: 'chi_sim' },
          { label: 'Japanese', value: 'jpn' },
          { label: 'Korean', value: 'kor' },
        ]"
      />
    </c-card>

    <div flex justify-center>
      <c-button
        :disabled="!file || status === 'loading'"
        :loading="status === 'loading'"
        @click="extractText"
      >
        Extract Text
      </c-button>
    </div>

    <div v-if="status === 'loading'" flex justify-center>
      <n-progress type="line" :percentage="progress" indicator-placement="inside" w-full max-w-600px />
    </div>

    <c-alert v-if="status === 'error'" type="error">
      {{ errorMessage || 'Failed to extract text from the PDF. Make sure the file is a valid PDF.' }}
    </c-alert>

    <c-alert v-if="status === 'no-text'" type="warning">
      <p>No text content was found in this PDF.</p>
      <p v-if="isScannedPdf" mt-2>
        This PDF appears to be a scanned document (image-based). Full OCR requires a server-side solution or Tesseract.js WASM, which cannot be loaded in this browser environment.
      </p>
      <p v-else mt-2>
        The PDF may be empty or corrupted.
      </p>
    </c-alert>

    <c-card v-if="extractedText && (status === 'done')" title="Extracted Text">
      <c-input-text
        :value="extractedText"
        multiline
        readonly
        rows="12"
        mb-2
      />
      <div flex justify-center>
        <c-button @click="copyText">
          Copy to Clipboard
        </c-button>
      </div>
    </c-card>
  </div>
</template>
