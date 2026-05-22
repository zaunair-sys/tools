<script setup lang="ts">
import { PDFDocument } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const baseFile = ref<File | null>(null);
const overlayFile = ref<File | null>(null);
const mappingMode = ref<'one-to-one' | 'repeat' | 'first-to-all'>('one-to-one');
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

async function overlayPdfs() {
  if (!baseFile.value || !overlayFile.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const baseArrayBuffer = await baseFile.value.arrayBuffer();
    const overlayArrayBuffer = await overlayFile.value.arrayBuffer();

    const baseDoc = await PDFDocument.load(baseArrayBuffer);
    const overlayDoc = await PDFDocument.load(overlayArrayBuffer);

    const basePages = baseDoc.getPages();
    const overlayPages = overlayDoc.getPages();
    const overlayCount = overlayPages.length;

    if (overlayCount === 0) {
      throw new Error('Overlay PDF has no pages');
    }

    for (let i = 0; i < basePages.length; i++) {
      let overlayIndex: number;
      if (mappingMode.value === 'one-to-one') {
        overlayIndex = i;
      } else if (mappingMode.value === 'repeat') {
        overlayIndex = i % overlayCount;
      } else {
        overlayIndex = 0;
      }

      if (overlayIndex >= overlayCount) break;

      const [embeddedOverlayPage] = await baseDoc.embedPages([overlayPages[overlayIndex]]);
      const basePage = basePages[i];
      const { width, height } = basePage.getSize();

      basePage.drawPage(embeddedOverlayPage, {
        x: 0,
        y: 0,
        width,
        height,
      });
    }

    const pdfBytes = await baseDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `overlayed_${baseFile.value.name}`;
    a.click();
    URL.revokeObjectURL(url);

    status.value = 'done';
  } catch (e) {
    status.value = 'error';
    errorMessage.value = e instanceof Error ? e.message : 'Failed to overlay PDFs';
  }
}
</script>

<template>
  <div flex flex-col gap-4>
    <c-card title="Base PDF">
      <c-file-upload
        title="Drag and drop the base PDF here, or click to select a file"
        accept=".pdf"
        @file-upload="baseFile = $event"
      />
      <div v-if="baseFile" mt-2 flex gap-2 items-center>
        <span font-bold>{{ baseFile.name }}</span>
        <span text-sm text-gray-400>{{ formatBytes(baseFile.size) }}</span>
      </div>
    </c-card>

    <c-card title="Overlay PDF">
      <c-file-upload
        title="Drag and drop the overlay PDF here, or click to select a file"
        accept=".pdf"
        @file-upload="overlayFile = $event"
      />
      <div v-if="overlayFile" mt-2 flex gap-2 items-center>
        <span font-bold>{{ overlayFile.name }}</span>
        <span text-sm text-gray-400>{{ formatBytes(overlayFile.size) }}</span>
      </div>
    </c-card>

    <c-card title="Overlay mode">
      <n-radio-group v-model:value="mappingMode">
        <n-space vertical>
          <n-radio value="one-to-one">
            One-to-one (overlay page N onto base page N)
          </n-radio>
          <n-radio value="repeat">
            Repeat overlay pages across base pages
          </n-radio>
          <n-radio value="first-to-all">
            First overlay page onto all base pages
          </n-radio>
        </n-space>
      </n-radio-group>
    </c-card>

    <div flex justify-center>
      <c-button
        :disabled="!baseFile || !overlayFile || status === 'loading'"
        :loading="status === 'loading'"
        @click="overlayPdfs"
      >
        Overlay PDFs
      </c-button>
    </div>

    <c-alert v-if="status === 'done'" type="success">
      PDFs overlaid successfully. The download should have started.
    </c-alert>

    <c-alert v-if="status === 'error'" type="error">
      {{ errorMessage || 'An error occurred while overlaying PDFs.' }}
    </c-alert>
  </div>
</template>
