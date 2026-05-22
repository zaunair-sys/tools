<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const originalSize = ref(0);
const optimizedSize = ref(0);
const optimizedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

const removeMetadata = ref(true);
const useObjectStreams = ref(true);

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  optimizedPdfBytes.value = null;
  errorMessage.value = '';
  originalSize.value = 0;
  optimizedSize.value = 0;
}

async function optimizePdf() {
  if (!file.value) return;

  status.value = 'loading';
  errorMessage.value = '';
  originalSize.value = file.value.size;

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });

    if (removeMetadata.value) {
      doc.setTitle('');
      doc.setAuthor('');
      doc.setSubject('');
      doc.setKeywords([]);
      (doc as any).setProducer('');
      (doc as any).setCreator('');
    }

    const saved = await doc.save({ useObjectStreams: useObjectStreams.value });
    optimizedPdfBytes.value = saved;
    optimizedSize.value = saved.length;
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to optimize PDF. The file may be corrupted or encrypted.';
    status.value = 'error';
  }
}

function downloadOptimized() {
  if (!optimizedPdfBytes.value || !file.value) return;
  const blob = new Blob([optimizedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `optimized_${file.value.name}`;
  a.click();
  URL.revokeObjectURL(url);
}

const optimizationRatio = computed(() => {
  if (!originalSize.value || !optimizedSize.value) return 0;
  return Math.round((1 - optimizedSize.value / originalSize.value) * 100);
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

      <div mb-4>
        <div font-bold mb-2>
          Optimization options
        </div>
        <n-space vertical>
          <n-checkbox v-model:checked="removeMetadata">
            Remove metadata (author, title, etc.)
          </n-checkbox>
          <n-checkbox v-model:checked="useObjectStreams">
            Use object streams (smaller file size)
          </n-checkbox>
        </n-space>
      </div>

      <c-button :loading="status === 'loading'" @click="optimizePdf">
        Optimize PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3 mb-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1 font-bold>PDF optimized successfully!</span>
      </div>
      <div flex items-center gap-4 flex-wrap>
        <n-tag>
          Original: {{ formatBytes(originalSize) }}
        </n-tag>
        <n-tag type="success">
          Optimized: {{ formatBytes(optimizedSize) }}
        </n-tag>
        <n-tag v-if="optimizationRatio > 0" type="info">
          Reduced by {{ optimizationRatio }}%
        </n-tag>
        <n-tag v-else type="warning">
          Size increased by {{ Math.abs(optimizationRatio) }}%
        </n-tag>
      </div>
      <div mt-4>
        <c-button @click="downloadOptimized">
          Download optimized PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
