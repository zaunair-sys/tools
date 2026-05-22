<script setup lang="ts">
import { PDFDocument, degrees } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const angle = ref(90);
const rotateAllPages = ref(true);
const pagesInput = ref('');
const pageCount = ref(0);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const rotatedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

const angleOptions = [
  { label: '90° clockwise', value: 90 },
  { label: '180°', value: 180 },
  { label: '270° clockwise', value: 270 },
];

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  rotatedPdfBytes.value = null;
  errorMessage.value = '';

  uploadedFile.arrayBuffer().then((buffer) => {
    PDFDocument.load(buffer).then((doc) => {
      pageCount.value = doc.getPageCount();
    });
  });
}

function parsePagesInput(): number[] {
  if (rotateAllPages.value) {
    return Array.from({ length: pageCount.value }, (_, i) => i);
  }

  const pages: number[] = [];
  const parts = pagesInput.value.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.includes('-')) {
      const [start, end] = trimmed.split('-').map(s => Number.parseInt(s.trim(), 10));
      if (!Number.isNaN(start) && !Number.isNaN(end)) {
        for (let i = start; i <= end; i++) {
          pages.push(i - 1);
        }
      }
    }
    else {
      const num = Number.parseInt(trimmed, 10);
      if (!Number.isNaN(num)) {
        pages.push(num - 1);
      }
    }
  }

  return [...new Set(pages)].filter(i => i >= 0 && i < pageCount.value);
}

async function rotatePdf() {
  if (!file.value) return;

  if (!rotateAllPages.value && !pagesInput.value) {
    errorMessage.value = 'Please specify pages to rotate or select "All pages".';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes);

    const pagesToRotate = parsePagesInput();

    if (pagesToRotate.length === 0) {
      errorMessage.value = 'No valid pages specified.';
      status.value = 'error';
      return;
    }

    for (const pageIndex of pagesToRotate) {
      const page = doc.getPage(pageIndex);
      page.setRotation(degrees(angle.value));
    }

    rotatedPdfBytes.value = await doc.save();
    status.value = 'done';
  }
  catch {
    errorMessage.value = 'Failed to rotate PDF.';
    status.value = 'error';
  }
}

function downloadRotated() {
  if (!rotatedPdfBytes.value || !file.value) return;
  const blob = new Blob([rotatedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rotated_${file.value.name}`;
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
        <n-form-item label="Rotation angle">
          <n-radio-group v-model:value="angle">
            <n-space>
              <n-radio v-for="opt in angleOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </n-radio>
            </n-space>
          </n-radio-group>
        </n-form-item>

        <n-form-item label="Pages">
          <n-space vertical>
            <n-checkbox v-model:checked="rotateAllPages">
              All pages
            </n-checkbox>
            <n-input
              v-if="!rotateAllPages"
              v-model:value="pagesInput"
              placeholder="e.g. 1,3,5-7"
              :disabled="rotateAllPages"
            />
          </n-space>
        </n-form-item>
      </n-form>

      <c-button :loading="status === 'loading'" @click="rotatePdf">
        Rotate PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>PDF rotated successfully!</span>
        <c-button @click="downloadRotated">
          Download rotated PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
