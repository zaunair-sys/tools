<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { formatBytes } from '@/utils/convert';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const file = ref<File | null>(null);
const imageFormat = ref<'png' | 'jpeg'>('png');
const scale = ref(2);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');
const pageImages = ref<{ blob: Blob; url: string; name: string }[]>([]);
const progress = ref(0);

async function convertPdfToImages() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  pageImages.value = [];
  progress.value = 0;

  try {
    const arrayBuffer = await file.value.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: scale.value });

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d')!;

      await page.render({ canvas, viewport } as any).promise;

      await document.fonts.ready;

      let blob: Blob;
      if (imageFormat.value === 'jpeg') {
        blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/jpeg', 0.92));
      } else {
        blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'));
      }

      const url = URL.createObjectURL(blob);
      const ext = imageFormat.value;
      const name = `${file.value!.name.replace(/\.pdf$/i, '')}_page_${i}.${ext}`;
      pageImages.value.push({ blob, url, name });
      progress.value = Math.round((i / pdf.numPages) * 100);
    }

    status.value = 'done';
  } catch (e) {
    status.value = 'error';
    errorMessage.value = e instanceof Error ? e.message : 'Failed to convert PDF to images';
  }
}

function downloadImage(img: { blob: Blob; url: string; name: string }) {
  const a = document.createElement('a');
  a.href = img.url;
  a.download = img.name;
  a.click();
}

function downloadAllAsZip() {
  // Simple download all individually since jszip is not available
  pageImages.value.forEach((img, i) => {
    setTimeout(() => downloadImage(img), i * 200);
  });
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

    <c-card title="Options">
      <n-grid cols="2" x-gap="12">
        <n-gi>
          <c-select
            v-model:value="imageFormat"
            label="Image format"
            :options="[
              { label: 'PNG', value: 'png' },
              { label: 'JPEG', value: 'jpeg' },
            ]"
          />
        </n-gi>
        <n-gi>
          <div>
            <label mb-1 block text-sm>Scale: {{ scale }}x</label>
            <n-slider v-model:value="scale" :min="1" :max="3" :step="0.5" />
          </div>
        </n-gi>
      </n-grid>
    </c-card>

    <div flex justify-center>
      <c-button
        :disabled="!file || status === 'loading'"
        :loading="status === 'loading'"
        @click="convertPdfToImages"
      >
        Convert to Images
      </c-button>
    </div>

    <div v-if="status === 'loading'" flex justify-center>
      <n-progress type="line" :percentage="progress" indicator-placement="inside" w-full max-w-600px />
    </div>

    <c-alert v-if="status === 'error'" type="error">
      {{ errorMessage || 'An error occurred during conversion.' }}
    </c-alert>

    <div v-if="pageImages.length">
      <c-card title="Results">
        <div mb-2 flex gap-2>
          <c-button @click="downloadAllAsZip">
            Download All
          </c-button>
        </div>
        <div grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4>
          <div v-for="img in pageImages" :key="img.name" flex flex-col gap-1 items-center>
            <n-image :src="img.url" :alt="img.name" width="100%" object-fit-contain />
            <span text-xs text-center>{{ img.name }}</span>
            <c-button size="small" @click="downloadImage(img)">
              Download
            </c-button>
          </div>
        </div>
      </c-card>
    </div>
  </div>
</template>
