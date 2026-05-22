<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const uploadedFiles = ref<File[]>([]);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const mergedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

function onFilesUpload(files: File[]) {
  uploadedFiles.value = files;
  status.value = 'idle';
  mergedPdfBytes.value = null;
  errorMessage.value = '';
}

function removeFile(index: number) {
  uploadedFiles.value.splice(index, 1);
  if (uploadedFiles.value.length === 0) {
    status.value = 'idle';
  }
}

async function mergePdfs() {
  if (uploadedFiles.value.length < 2) {
    errorMessage.value = 'Please upload at least 2 PDF files to merge.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const mergedDoc = await PDFDocument.create();

    for (const file of uploadedFiles.value) {
      const fileBytes = await file.arrayBuffer();
      const sourceDoc = await PDFDocument.load(fileBytes);
      const pages = await mergedDoc.copyPages(sourceDoc, sourceDoc.getPageIndices());
      pages.forEach(page => mergedDoc.addPage(page));
    }

    mergedPdfBytes.value = await mergedDoc.save();
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to merge PDFs. Please ensure all files are valid PDFs.';
    status.value = 'error';
  }
}

function downloadMerged() {
  if (!mergedPdfBytes.value) return;
  const blob = new Blob([mergedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'merged.pdf';
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div>
    <c-card>
      <c-file-upload
        multiple
        accept=".pdf"
        title="Drag and drop PDF files here, or click to select files"
        @files-upload="onFilesUpload"
      />
    </c-card>

    <c-card v-if="uploadedFiles.length > 0" mt-4>
      <div mb-2 font-bold>
        Selected files ({{ uploadedFiles.length }})
      </div>
      <div v-for="(file, index) in uploadedFiles" :key="index" flex items-center gap-3 py-1>
        <span class="i-ph-file-pdf-duotone text-xl" />
        <span flex-1 truncate>{{ file.name }}</span>
        <span op-60>{{ formatBytes(file.size) }}</span>
        <c-button size="small" @click="removeFile(index)">
          Remove
        </c-button>
      </div>
      <div v-if="uploadedFiles.length >= 2" mt-3>
        <c-button :loading="status === 'loading'" @click="mergePdfs">
          Merge PDFs
        </c-button>
      </div>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>PDFs merged successfully!</span>
        <c-button @click="downloadMerged">
          Download merged PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
