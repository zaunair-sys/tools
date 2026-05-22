<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const file = ref<File | null>(null);
const sourceFormat = ref<'pdf' | 'text'>('pdf');
const targetFormat = ref<'text' | 'images' | 'html' | 'pdf'>('text');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');
const resultText = ref('');
const resultImages = ref<{ blob: Blob; url: string; name: string }[]>([]);
const resultBlob = ref<Blob | null>(null);
const resultFileName = ref('');
const progress = ref(0);

const availableTargets = computed(() => {
  if (sourceFormat.value === 'pdf') {
    return [
      { label: 'Text', value: 'text' },
      { label: 'Images', value: 'images' },
      { label: 'HTML', value: 'html' },
    ];
  }
  return [{ label: 'PDF', value: 'pdf' }];
});

watch(sourceFormat, () => {
  if (availableTargets.value.length > 0) {
    targetFormat.value = availableTargets.value[0].value as typeof targetFormat.value;
  }
});

async function convert() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  resultText.value = '';
  resultImages.value = [];
  resultBlob.value = null;
  progress.value = 0;

  try {
    if (sourceFormat.value === 'pdf') {
      const arrayBuffer = await file.value.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

      if (targetFormat.value === 'text' || targetFormat.value === 'html') {
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((item: any) => item.str).join(' ');
          fullText += pageText + '\n';
          progress.value = Math.round((i / pdf.numPages) * 100);
        }

        if (targetFormat.value === 'html') {
          const htmlContent = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${file.value.name}</title><style>body{font-family:sans-serif;padding:2em;line-height:1.6}</style></head><body>${fullText.split('\n').filter(l => l.trim()).map(p => `<p>${p}</p>`).join('\n')}</body></html>`;
          resultText.value = htmlContent;
          resultBlob.value = new Blob([htmlContent], { type: 'text/html' });
          resultFileName.value = file.value.name.replace(/\.pdf$/i, '.html');
        } else {
          resultText.value = fullText;
          resultBlob.value = new Blob([fullText], { type: 'text/plain' });
          resultFileName.value = file.value.name.replace(/\.pdf$/i, '.txt');
        }
      } else if (targetFormat.value === 'images') {
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d')!;
          await page.render({ canvas, viewport } as any).promise;
          await document.fonts.ready;

          const blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'));
          const url = URL.createObjectURL(blob);
          resultImages.value.push({
            blob,
            url,
            name: `${file.value!.name.replace(/\.pdf$/i, '')}_page_${i}.png`,
          });
          progress.value = Math.round((i / pdf.numPages) * 100);
        }
        status.value = 'done';
        return;
      }
    } else if (sourceFormat.value === 'text') {
      const text = await file.value.text();
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage();
      page.drawText(text, { x: 50, y: page.getSize().height - 50, maxWidth: page.getSize().width - 100, size: 12 });
      const pdfBytes = await pdfDoc.save();
      resultBlob.value = new Blob([pdfBytes], { type: 'application/pdf' });
      resultFileName.value = file.value.name.replace(/\.\w+$/, '.pdf');
    }

    status.value = 'done';
  } catch (e) {
    status.value = 'error';
    errorMessage.value = e instanceof Error ? e.message : 'Conversion failed';
  }
}

function downloadResult() {
  if (!resultBlob.value) return;
  const url = URL.createObjectURL(resultBlob.value);
  const a = document.createElement('a');
  a.href = url;
  a.download = resultFileName.value;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadAllImages() {
  resultImages.value.forEach((img, i) => {
    setTimeout(() => {
      const a = document.createElement('a');
      a.href = img.url;
      a.download = img.name;
      a.click();
    }, i * 200);
  });
}

function downloadImage(img: { url: string; name: string }) {
  const a = document.createElement('a');
  a.href = img.url;
  a.download = img.name;
  a.click();
}
</script>

<template>
  <div flex flex-col gap-4>
    <c-card title="File Converter">
      <c-file-upload
        :title="sourceFormat === 'pdf' ? 'Drag and drop a PDF file here' : 'Drag and drop a text file here'"
        :accept="sourceFormat === 'pdf' ? '.pdf' : '.txt,.text,.md'"
        @file-upload="file = $event"
      />
      <div v-if="file" mt-2 flex gap-2 items-center>
        <span font-bold>{{ file.name }}</span>
        <span text-sm text-gray-400>{{ formatBytes(file.size) }}</span>
      </div>

      <n-grid cols="2" x-gap="12" mt-4>
        <n-gi>
          <c-select
            v-model:value="sourceFormat"
            label="Source format"
            :options="[
              { label: 'PDF', value: 'pdf' },
              { label: 'Text', value: 'text' },
            ]"
          />
        </n-gi>
        <n-gi>
          <c-select
            v-model:value="targetFormat"
            label="Target format"
            :options="availableTargets"
          />
        </n-gi>
      </n-grid>
    </c-card>

    <div flex justify-center>
      <c-button
        :disabled="!file || status === 'loading'"
        :loading="status === 'loading'"
        @click="convert"
      >
        Convert
      </c-button>
    </div>

    <div v-if="status === 'loading'" flex justify-center>
      <n-progress type="line" :percentage="progress" indicator-placement="inside" w-full max-w-600px />
    </div>

    <c-alert v-if="status === 'error'" type="error">
      {{ errorMessage || 'Conversion failed.' }}
    </c-alert>

    <c-card v-if="resultText && (targetFormat === 'text' || targetFormat === 'html')" title="Result">
      <c-input-text
        :value="resultText"
        multiline
        readonly
        rows="10"
        mb-2
      />
      <div flex justify-center>
        <c-button @click="downloadResult">
          Download {{ targetFormat === 'html' ? 'HTML' : 'Text' }}
        </c-button>
      </div>
    </c-card>

    <c-card v-if="resultBlob && targetFormat === 'pdf'" title="Result">
      <div flex justify-center>
        <c-button @click="downloadResult">
          Download PDF
        </c-button>
      </div>
    </c-card>

    <div v-if="resultImages.length" flex flex-col gap-4>
      <c-card title="Result Images">
        <div mb-2 flex gap-2>
          <c-button @click="downloadAllImages">
            Download All ({{ resultImages.length }})
          </c-button>
        </div>
        <div grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4>
          <div v-for="img in resultImages" :key="img.name" flex flex-col gap-1 items-center>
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
