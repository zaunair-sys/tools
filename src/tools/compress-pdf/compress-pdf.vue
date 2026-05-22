<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const originalSize = ref(0);
const compressedSize = ref(0);
const compressedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  compressedPdfBytes.value = null;
  errorMessage.value = '';
  originalSize.value = 0;
  compressedSize.value = 0;
}

async function compressPdf() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  originalSize.value = file.value.size;

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });
    const saved = await doc.save({ useObjectStreams: false });
    compressedPdfBytes.value = saved;
    compressedSize.value = saved.length;
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to compress PDF. The file may be corrupted or encrypted.';
    status.value = 'error';
  }
}

function downloadCompressed() {
  if (!compressedPdfBytes.value || !file.value) return;
  const blob = new Blob([compressedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `compressed_${file.value.name}`;
  a.click();
  URL.revokeObjectURL(url);
}

const compressionRatio = computed(() => {
  if (!originalSize.value || !compressedSize.value) return 0;
  return Math.round((1 - compressedSize.value / originalSize.value) * 100);
});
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
      </div>

      <n-alert type="info" mb-4>
        Browser-based PDF compression is limited. PDF re-saving can reduce file size by removing redundant data. For best results, use dedicated desktop software.
      </n-alert>

      <c-button :loading="status === 'loading'" @click="compressPdf">
        Compress PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3 mb-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1 font-bold>PDF compressed successfully!</span>
      </div>
      <div flex items-center gap-4 flex-wrap>
        <n-tag>
          Original: {{ formatBytes(originalSize) }}
        </n-tag>
        <n-tag type="success">
          Compressed: {{ formatBytes(compressedSize) }}
        </n-tag>
        <n-tag v-if="compressionRatio > 0" type="info">
          Saved {{ compressionRatio }}%
        </n-tag>
        <n-tag v-else type="warning">
          Size increased by {{ Math.abs(compressionRatio) }}%
        </n-tag>
      </div>
      <div mt-4>
        <c-button @click="downloadCompressed">
          Download compressed PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
