<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { formatBytes } from '@/utils/convert';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');
const extractedImages = ref<{ blob: Blob; url: string; width: number; height: number }[]>([]);
const progress = ref(0);

async function extractImages() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  extractedImages.value = [];
  progress.value = 0;

  try {
    const arrayBuffer = await file.value.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const images: { blob: Blob; url: string; width: number; height: number }[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const operatorList = await page.getOperatorList();
      const objs = page.objs;
      const seen = new Set<string>();

      for (const op of operatorList.fnArray) {
        // noop - we iterate args below
      }

      const args = operatorList.argsArray;
      for (const argList of args) {
        for (const arg of argList) {
          if (typeof arg === 'string' && arg.startsWith('img_') && objs.has(arg)) {
            if (seen.has(arg)) continue;
            seen.add(arg);

            const obj = await objs.get(arg);
            if (!obj || !obj.data) continue;

            let blob: Blob;
            if (obj.data instanceof Uint8Array || obj.data instanceof ArrayBuffer) {
              const data = obj.data instanceof Uint8Array ? obj.data : new Uint8Array(obj.data);
              const mimeType = obj.width && obj.height ? (obj.decoded ? 'image/png' : (obj.filter?.[0]?.name === 'DCTDecode' ? 'image/jpeg' : 'image/png')) : 'image/png';
              blob = new Blob([data], { type: mimeType });
            } else if (typeof obj.data === 'string' && obj.data.startsWith('data:')) {
              const res = await fetch(obj.data);
              blob = await res.blob();
            } else if (obj.r && obj.g && obj.b) {
              // Handle RGB array images
              const canvas = document.createElement('canvas');
              canvas.width = obj.width;
              canvas.height = obj.height;
              const ctx = canvas.getContext('2d')!;
              const imageData = ctx.createImageData(obj.width, obj.height);
              for (let k = 0; k < obj.width * obj.height; k++) {
                imageData.data[k * 4] = obj.r[k];
                imageData.data[k * 4 + 1] = obj.g[k];
                imageData.data[k * 4 + 2] = obj.b[k];
                imageData.data[k * 4 + 3] = 255;
              }
              ctx.putImageData(imageData, 0, 0);
              blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'));
            } else {
              continue;
            }

            const url = URL.createObjectURL(blob);
            images.push({ blob, url, width: obj.width || 0, height: obj.height || 0 });
          }
        }
      }
      progress.value = Math.round((i / pdf.numPages) * 100);
    }

    extractedImages.value = images;
    status.value = 'done';
  } catch (e) {
    status.value = 'error';
    errorMessage.value = e instanceof Error ? e.message : 'Failed to extract images from PDF';
  }
}

function downloadImage(img: { blob: Blob; url: string }, index: number) {
  const a = document.createElement('a');
  a.href = img.url;
  a.download = `extracted_image_${index + 1}.png`;
  a.click();
}

function downloadAll() {
  extractedImages.value.forEach((img, i) => {
    setTimeout(() => downloadImage(img, i), i * 200);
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

    <div flex justify-center>
      <c-button
        :disabled="!file || status === 'loading'"
        :loading="status === 'loading'"
        @click="extractImages"
      >
        Extract Images
      </c-button>
    </div>

    <div v-if="status === 'loading'" flex justify-center>
      <n-progress type="line" :percentage="progress" indicator-placement="inside" w-full max-w-600px />
    </div>

    <c-alert v-if="status === 'error'" type="error">
      {{ errorMessage || 'No images found or an error occurred.' }}
    </c-alert>

    <c-alert v-if="status === 'done' && extractedImages.length === 0" type="info">
      No images were found in this PDF.
    </c-alert>

    <div v-if="extractedImages.length">
      <c-card title="Extracted Images">
        <div mb-2 flex gap-2>
          <c-button @click="downloadAll">
            Download All ({{ extractedImages.length }})
          </c-button>
        </div>
        <div grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4>
          <div v-for="(img, index) in extractedImages" :key="index" flex flex-col gap-1 items-center>
            <n-image :src="img.url" :alt="`Image ${index + 1}`" width="100%" object-fit-contain />
            <span text-xs text-gray-400>{{ img.width }}x{{ img.height }}</span>
            <c-button size="small" @click="downloadImage(img, index)">
              Download
            </c-button>
          </div>
        </div>
      </c-card>
    </div>
  </div>
</template>
