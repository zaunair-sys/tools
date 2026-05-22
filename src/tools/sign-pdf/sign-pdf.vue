<script setup lang="ts">
import { PDFDocument, rgb } from 'pdf-lib';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const pageCount = ref(0);
const selectedPage = ref(1);
const positionX = ref(50);
const positionY = ref(50);
const signatureWidth = ref(200);
const errorMessage = ref('');
const signedPdfBytes = ref<Uint8Array | null>(null);

const canvasRef = ref<HTMLCanvasElement | null>(null);
const isDrawing = ref(false);
const hasSignature = ref(false);
const signatureImageData = ref<string | null>(null);
const signatureFile = ref<File | null>(null);

function onFileUpload(uploadedFile: File) {
  file.value = uploadedFile;
  status.value = 'idle';
  signedPdfBytes.value = null;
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

function initCanvas() {
  nextTick(() => {
    const canvas = canvasRef.value;
    if (!canvas) return;
    canvas.width = 400;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
  });
}

function startDrawing(e: MouseEvent | TouchEvent) {
  isDrawing.value = true;
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
  const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function draw(e: MouseEvent | TouchEvent) {
  if (!isDrawing.value) return;
  e.preventDefault();
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
  const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineTo(x, y);
  ctx.stroke();
}

function stopDrawing() {
  isDrawing.value = false;
  const canvas = canvasRef.value;
  if (!canvas) return;
  hasSignature.value = true;
  signatureImageData.value = canvas.toDataURL('image/png');
}

function clearSignature() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#ccc';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, canvas.width, canvas.height);
  hasSignature.value = false;
  signatureImageData.value = null;
}

function onSignatureFileUpload(uploadedFile: File) {
  signatureFile.value = uploadedFile;
  const reader = new FileReader();
  reader.onload = () => {
    signatureImageData.value = reader.result as string;
    hasSignature.value = true;
  };
  reader.readAsDataURL(uploadedFile);
}

async function signPdf() {
  if (!file.value || !hasSignature.value) return;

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

    const signatureBytes = await fetch(signatureImageData.value!).then(r => r.arrayBuffer());
    const signatureImage = await doc.embedPng(signatureBytes);

    const page = pages[pageIndex];
    const { width, height } = page.getSize();

    const x = (positionX.value / 100) * width;
    const y = height - (positionY.value / 100) * height - signatureWidth.value * (signatureImage.height / signatureImage.width);

    const scale = signatureWidth.value / signatureImage.width;
    const scaledHeight = signatureImage.height * scale;

    page.drawImage(signatureImage, {
      x,
      y,
      width: signatureWidth.value,
      height: scaledHeight,
    });

    signedPdfBytes.value = await doc.save();
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to sign PDF. Please ensure the file is a valid PDF.';
    status.value = 'error';
  }
}

function downloadSigned() {
  if (!signedPdfBytes.value || !file.value) return;
  const blob = new Blob([signedPdfBytes.value], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `signed_${file.value.name}`;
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

      <div mb-4>
        <div font-bold mb-2>
          Draw your signature
        </div>
        <canvas
          ref="canvasRef"
          class="signature-canvas border-1 border-solid border-gray-300 rounded cursor-crosshair w-full"
          style="max-width: 400px; height: 200px; touch-action: none;"
          @mousedown="startDrawing"
          @mousemove="draw"
          @mouseup="stopDrawing"
          @mouseleave="stopDrawing"
          @touchstart.prevent="startDrawing"
          @touchmove.prevent="draw"
          @touchend="stopDrawing"
        />
        <div mt-2 flex gap-2>
          <c-button size="small" @click="clearSignature">
            Clear
          </c-button>
        </div>
      </div>

      <div mb-4>
        <div font-bold mb-2>
          Or upload a signature image
        </div>
        <c-file-upload
          accept="image/png,image/jpeg,image/gif"
          title="Upload signature image (PNG, JPG)"
          @file-upload="onSignatureFileUpload"
        />
      </div>

      <n-form>
        <n-grid cols="2" x-gap="12" y-gap="12">
          <n-gi>
            <n-form-item label="Page number">
              <n-input-number
                v-model:value="selectedPage"
                :min="1"
                :max="pageCount"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="Width (px)">
              <n-input-number
                v-model:value="signatureWidth"
                :min="50"
                :max="800"
                :step="10"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="X position (%)">
              <n-input-number
                v-model:value="positionX"
                :min="0"
                :max="100"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="Y position (%)">
              <n-input-number
                v-model:value="positionY"
                :min="0"
                :max="100"
              />
            </n-form-item>
          </n-gi>
        </n-grid>
      </n-form>

      <c-button
        :disabled="!hasSignature"
        :loading="status === 'loading'"
        @click="signPdf"
      >
        Sign PDF
      </c-button>
    </c-card>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <c-card v-if="status === 'done'" mt-4>
      <div flex items-center gap-3>
        <span class="i-ph-check-circle-duotone text-xl text-green-500" />
        <span flex-1>PDF signed successfully!</span>
        <c-button @click="downloadSigned">
          Download signed PDF
        </c-button>
      </div>
    </c-card>
  </div>
</template>
