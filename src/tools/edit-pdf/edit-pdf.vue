<script setup lang="ts">
import { PDFDocument, rgb } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const pageCount = ref(0);
const selectedPage = ref(1);
const annotationText = ref('');
const positionX = ref(10);
const positionY = ref(10);
const fontSize = ref(14);
const errorMessage = ref('');
const editedPdfBytes = ref<Uint8Array | null>(null);

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  editedPdfBytes.value = null;
  errorMessage.value = '';
  pageCount.value = 0;
  selectedPage.value = 1;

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

async function addAnnotation() {
  if (!file.value || !annotationText.value.trim()) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });
    const pages = doc.getPages();
    const pageIndex = selectedPage.value - 1;

    if (pageIndex < 0 || pageIndex >= pages.length) {
      throw new Error('Invalid page number');
    }

    const page = pages[pageIndex];
    const { width, height } = page.getSize();

    const x = (positionX.value / 100) * width;
    const y = height - (positionY.value / 100) * height;

    page.drawText(annotationText.value, {
      x,
      y,
      size: fontSize.value,
      color: rgb(0, 0, 0),
    });

    editedPdfBytes.value = await doc.save();
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to add annotation. Please ensure the file is a valid PDF.';
    status.value = 'error';
  }
}

function downloadEdited() {
  if (!editedPdfBytes.value || !file.value) return;
  const blob = new Blob([editedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `annotated_${file.value.name}`;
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
        <n-grid cols="2" x-gap="12" y-gap="12">
          <n-gi span="2">
            <n-form-item label="Page number">
              <n-input-number
                v-model:value="selectedPage"
                :min="1"
                :max="pageCount"
                placeholder="Page number"
              />
            </n-form-item>
          </n-gi>
          <n-gi span="2">
            <n-form-item label="Text to add">
              <n-input
                v-model:value="annotationText"
                type="textarea"
                placeholder="Enter text to add to the PDF page"
                rows="3"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="X position (%)">
              <n-input-number
                v-model:value="positionX"
                :min="0"
                :max="100"
                placeholder="X position as percentage"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="Y position (%)">
              <n-input-number
                v-model:value="positionY"
                :min="0"
                :max="100"
                placeholder="Y position as percentage"
              />
            </n-form-item>
          </n-gi>
          <n-gi span="2">
            <n-form-item label="Font size">
              <n-slider
                v-model:value="fontSize"
                :min="6"
                :max="72"
                :step="1"
              />
            </n-form-item>
          </n-gi>
        </n-grid>
      </n-form>

      <c-button
        :disabled="!annotationText.trim()"
        :loading="status === 'loading'"
        @click="addAnnotation"
      >
        Add annotation
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>Annotation added successfully!</span>
        <c-button @click="downloadEdited">
          Download edited PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
