<script setup lang="ts">
import { PDFDocument, PageSizes, StandardFonts, rgb } from 'pdf-lib';

const PAGE_SIZES = [
  { label: 'A4', value: 'A4' },
  { label: 'Letter', value: 'Letter' },
  { label: 'Legal', value: 'Legal' },
  { label: 'Tabloid', value: 'Tabloid' },
  { label: 'A3', value: 'A3' },
  { label: 'A5', value: 'A5' },
];

const title = ref('');
const content = ref('');
const pageSize = ref('A4');
const fontSize = ref(12);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

async function onCreate() {
  if (!content.value) return;

  status.value = 'loading';
  errorMessage.value = '';

  try {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const sizeKey = pageSize.value as keyof typeof PageSizes;
    const [width, height] = PageSizes[sizeKey];

    const margin = 50;
    const maxWidth = width - margin * 2;
    const lineHeight = fontSize.value * 1.4;

    const paragraphs = content.value.split('\n');

    let page = doc.addPage([width, height]);
    let y = height - margin;

    if (title.value) {
      page.drawText(title.value, {
        x: margin,
        y,
        size: fontSize.value + 6,
        font,
        color: rgb(0, 0, 0),
      });
      y -= (fontSize.value + 6) * 1.6;
    }

    for (const para of paragraphs) {
      if (para.trim() === '') {
        y -= lineHeight;
        continue;
      }

      const words = para.split(' ');
      let line = '';

      for (const word of words) {
        const testLine = line ? `${line} ${word}` : word;
        const testWidth = font.widthOfTextAtSize(testLine, fontSize.value);

        if (testWidth > maxWidth && line) {
          if (y - lineHeight < margin) {
            page = doc.addPage([width, height]);
            y = height - margin;
          }
          page.drawText(line, {
            x: margin,
            y,
            size: fontSize.value,
            font,
            color: rgb(0, 0, 0),
          });
          y -= lineHeight;
          line = word;
        } else {
          line = testLine;
        }
      }

      if (line) {
        if (y - lineHeight < margin) {
          page = doc.addPage([width, height]);
          y = height - margin;
        }
        page.drawText(line, {
          x: margin,
          y,
          size: fontSize.value,
          font,
          color: rgb(0, 0, 0),
        });
        y -= lineHeight;
      }
    }

    const pdfBytes = await doc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.value || 'document'}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
    status.value = 'done';
  } catch (e) {
    errorMessage.value = 'An error occurred while creating the PDF.';
    status.value = 'error';
  }
}
</script>

<template>
  <c-card>
    <n-form>
      <n-form-item label="Title (optional)">
        <n-input
          v-model:value="title"
          placeholder="My document"
          :disabled="status === 'loading'"
        />
      </n-form-item>

      <n-form-item label="Content">
        <n-input
          v-model:value="content"
          type="textarea"
          placeholder="Enter your text content here..."
          rows="8"
          :disabled="status === 'loading'"
        />
      </n-form-item>

      <n-grid cols="2" x-gap="12">
        <n-gi>
          <n-form-item label="Page size">
            <n-select v-model:value="pageSize" :options="PAGE_SIZES" />
          </n-form-item>
        </n-gi>
        <n-gi>
          <n-form-item label="Font size">
            <n-input-number v-model:value="fontSize" :min="8" :max="72" />
          </n-form-item>
        </n-gi>
      </n-grid>

      <div v-if="errorMessage" mb-3>
        <c-alert>{{ errorMessage }}</c-alert>
      </div>

      <div flex justify-center>
        <c-button
          :disabled="!content || status === 'loading'"
          @click="onCreate"
        >
          {{ status === 'loading' ? 'Processing...' : 'Create PDF' }}
        </c-button>
      </div>
    </n-form>
  </c-card>
</template>
