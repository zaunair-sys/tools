<script setup lang="ts">
const canvasRef = ref<HTMLCanvasElement | null>(null);
const drawing = ref(false);

function context() {
  return canvasRef.value?.getContext('2d') ?? null;
}

function point(event: PointerEvent) {
  const rect = canvasRef.value!.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function setupCanvas() {
  const canvas = canvasRef.value;
  if (!canvas) {
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = Math.max(1, Math.round(rect.height * ratio));

  const ctx = context();
  if (!ctx) {
    return;
  }

  ctx.scale(ratio, ratio);
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--app-text').trim() || '#0f172a';
}

function startDrawing(event: PointerEvent) {
  const ctx = context();
  if (!ctx) {
    return;
  }
  drawing.value = true;
  canvasRef.value?.setPointerCapture(event.pointerId);
  const { x, y } = point(event);
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function draw(event: PointerEvent) {
  if (!drawing.value) {
    return;
  }
  const ctx = context();
  if (!ctx) {
    return;
  }
  const { x, y } = point(event);
  ctx.lineTo(x, y);
  ctx.stroke();
}

function stopDrawing() {
  drawing.value = false;
}

function clearCanvas() {
  const canvas = canvasRef.value;
  const ctx = context();
  if (!canvas || !ctx) {
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function downloadSignature() {
  const canvas = canvasRef.value;
  if (!canvas) {
    return;
  }
  const link = document.createElement('a');
  link.download = 'signature.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

onMounted(setupCanvas);
</script>

<template>
  <div class="signature-tool-page">
    <div class="signature-tool-card">
      <div class="signature-tool-heading">
        <span class="signature-tool-badge">Signature generators</span>
        <h2>Draw your signature</h2>
      </div>

      <canvas
        ref="canvasRef"
        class="signature-canvas"
        @pointerdown="startDrawing"
        @pointermove="draw"
        @pointerup="stopDrawing"
        @pointerleave="stopDrawing"
      />

      <div class="signature-actions">
        <button type="button" class="signature-secondary" @click="clearCanvas">
          Clear
        </button>
        <button type="button" class="signature-primary" @click="downloadSignature">
          Download PNG
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.signature-tool-page { display: flex; justify-content: center; padding: 8px 0 40px; }
.signature-tool-card { width: 100%; max-width: 760px; padding: 28px; border: 1px solid var(--app-border); border-radius: 16px; background: var(--app-surface); box-shadow: var(--app-shadow-sm); }
.signature-tool-heading { margin-bottom: 20px; }
.signature-tool-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.signature-tool-card h2 { margin: 12px 0 0; color: var(--app-text); font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
.signature-canvas { display: block; width: 100%; height: 260px; border: 1px solid var(--app-border); border-radius: 12px; background: var(--app-surface-2); cursor: crosshair; touch-action: none; }
.signature-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px; button { padding: 10px 16px; border-radius: 9px; cursor: pointer; font-size: 13px; font-weight: 600; } }
.signature-secondary { border: 1px solid var(--app-border); background: var(--app-surface); color: var(--app-text); &:hover { border-color: var(--app-primary); } }
.signature-primary { border: 1px solid transparent; background: var(--app-primary); color: #fff; &:hover { filter: brightness(1.05); } }
@media (max-width: 640px) { .signature-tool-card { padding: 20px; } .signature-canvas { height: 220px; } }
</style>
