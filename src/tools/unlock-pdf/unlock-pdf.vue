<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const password = ref('');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const unlockedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  unlockedPdfBytes.value = null;
  errorMessage.value = '';
}

async function unlockPdf() {
  if (!file.value) return;

  if (!password.value) {
    errorMessage.value = 'Please enter the PDF password.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes, { password: password.value } as any);
    unlockedPdfBytes.value = await doc.save();
    status.value = 'done';
  }
  catch {
    errorMessage.value = 'Failed to unlock PDF. The password may be incorrect or the file is not password-protected.';
    status.value = 'error';
  }
}

function downloadUnlocked() {
  if (!unlockedPdfBytes.value || !file.value) return;
  const blob = new Blob([unlockedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `unlocked_${file.value.name}`;
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div>
    <c-card>
      <c-file-upload
        accept=".pdf"
        title="Drag and drop a protected PDF file here, or click to select a file"
        @file-upload="onFileUpload"
      />
    </c-card>

    <c-card v-if="file" mt-4>
      <div flex items-center gap-3 mb-4>
        <span class="i-ph-file-pdf-duotone text-xl" />
        <span flex-1 truncate>{{ file.name }}</span>
        <span op-60>{{ formatBytes(file.size) }}</span>
      </div>

      <n-form>
        <n-form-item label="Password">
          <n-input
            v-model:value="password"
            type="password"
            placeholder="Enter the PDF password"
            show-password-on="click"
          />
        </n-form-item>
      </n-form>

      <c-button :loading="status === 'loading'" @click="unlockPdf">
        Unlock PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>PDF unlocked successfully!</span>
        <c-button @click="downloadUnlocked">
          Download unlocked PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
