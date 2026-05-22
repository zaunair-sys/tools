<script setup lang="ts">
import { PDFDocument, PageSizes } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const PAGE_SIZES = [
  { label: 'A4', value: 'A4' },
  { label: 'Letter', value: 'Letter' },
  { label: 'Legal', value: 'Legal' },
  { label: 'Tabloid', value: 'Tabloid' },
  { label: 'A3', value: 'A3' },
  { label: 'A5', value: 'A5' },
];

const images = ref<File[]>([]);
const pageSize = ref('A4');
const orientation = ref<'portrait' | 'landscape'>('portrait');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

function onFilesUpload(uploadedFiles: FileList | File[]) {
  const files = Array.from(uploadedFiles).filter(f => f.type.startsWith('image/'));
  images.value = files;
  status.value = 'idle';
  errorMessage.value = '';
}

function removeImage(index: number) {
  images.value.splice(index, 1);
}

async function onConvert() {
  if (images.value.length === 0) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const doc = await PDFDocument.create();
    const sizeKey = pageSize.value as keyof typeof PageSizes;
    const size = PageSizes[sizeKey];
    const [width, height] = orientation.value === 'landscape' ? [size[1], size[0]] : size;

    for (const img of images.value) {
      const imgBytes = await img.arrayBuffer();
      let image;
      if (img.type === 'image/png') {
        image = await doc.embedPng(imgBytes);
      } else {
        image = await doc.embedJpg(imgBytes);
      }

      const page = doc.addPage([width, height]);
      const scale = Math.min(width / image.width, height / image.height);
      const scaledWidth = image.width * scale;
      const scaledHeight = image.height * scale;
      const x = (width - scaledWidth) / 2;
      const y = (height - scaledHeight) / 2;
      page.drawImage(image, { x, y, width: scaledWidth, height: scaledHeight });
    }

    const pdfBytes = await doc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'images.pdf';
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while converting images to PDF.';
    status.value = 'error';
  }
}
</script>

<template>
  <c-card>
    <c-file-upload
      title="Drag and drop images here, or click to select files"
      accept=".png,.jpg,.jpeg"
      multiple
      @file-upload="onFilesUpload"
    />

    <div v-if="images.length > 0" mt-4>
      <div flex flex-col gap-2 mb-4>
        <div v-for="(img, index) in images" :key="index" flex items-center gap-2>
          <span font-bold flex-1>{{ img.name }}</span>
          <span text-sm text-gray-400>{{ formatBytes(img.size) }}</span>
          <c-button secondary size="small" @click="removeImage(index)">Remove</c-button>
        </div>
      </div>

      <n-grid cols="2" x-gap="12" mb-4>
        <n-gi>
          <n-form-item label="Page size">
            <n-select v-model:value="pageSize" :options="PAGE_SIZES" />
          </n-form-item>
        </n-gi>
        <n-gi>
          <n-form-item label="Orientation">
            <n-radio-group v-model:value="orientation">
              <n-radio value="portrait">Portrait</n-radio>
              <n-radio value="landscape">Landscape</n-radio>
            </n-radio-group>
          </n-form-item>
        </n-gi>
      </n-grid>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="status === 'loading'"
          @click="onConvert"
        >
          {{ status === 'loading' ? 'Processing...' : 'Convert to PDF' }}
        </c-button>
      </div>
    </div>
  </c-card>
</template>
