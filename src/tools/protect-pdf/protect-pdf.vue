<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const password = ref('');
const confirmPassword = ref('');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const protectedPdfBytes = ref<Uint8Array | null>(null);
const errorMessage = ref('');

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  protectedPdfBytes.value = null;
  errorMessage.value = '';
}

async function protectPdf() {
  if (!file.value) return;

  if (!password.value) {
    errorMessage.value = 'Please enter a password.';
    status.value = 'error';
    return;
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const fileBytes = await file.value.arrayBuffer();
    const doc = await PDFDocument.load(fileBytes);

    (doc as any).encrypt({
      userPassword: password.value,
      ownerPassword: password.value,
      permissions: {},
    });

    protectedPdfBytes.value = await doc.save();
    status.value = 'done';
  }
  catch {
    errorMessage.value = 'Failed to protect PDF. The file may be corrupted or already protected.';
    status.value = 'error';
  }
}

function downloadProtected() {
  if (!protectedPdfBytes.value || !file.value) return;
  const blob = new Blob([protectedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `protected_${file.value.name}`;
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
      </div>

      <n-form>
        <n-form-item label="Password">
          <n-input
            v-model:value="password"
            type="password"
            placeholder="Enter password to protect the PDF"
            show-password-on="click"
          />
        </n-form-item>
        <n-form-item label="Confirm password">
          <n-input
            v-model:value="confirmPassword"
            type="password"
            placeholder="Confirm the password"
            show-password-on="click"
          />
        </n-form-item>
      </n-form>

      <c-button :loading="status === 'loading'" @click="protectPdf">
        Protect PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>PDF protected successfully!</span>
        <c-button @click="downloadProtected">
          Download protected PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
