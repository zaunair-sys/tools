<script setup lang="ts">
import * as pdfjsLib from 'pdfjs-dist';
import { formatBytes } from '@/utils/convert';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.js', import.meta.url).toString();

const file1 = ref<File | null>(null);
const file2 = ref<File | null>(null);
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle');
const errorMessage = ref('');

interface PageDiff {
  page: number
  text1: string
  text2: string
  hasDiff: boolean
  diffHtml: string
}

const diffs = ref<PageDiff[]>([]);
const pageCount1 = ref(0);
const pageCount2 = ref(0);

function onFile1Upload(uploadedFile: File) {
  file1.value = uploadedFile;
  status.value = 'idle';
  errorMessage.value = '';
  diffs.value = [];
}

function onFile2Upload(uploadedFile: File) {
  file2.value = uploadedFile;
  status.value = 'idle';
  errorMessage.value = '';
  diffs.value = [];
}

async function extractTextFromPdf(arrayBuffer: ArrayBuffer): Promise<string[]> {
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageTexts: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item: any) => item.str).join(' ');
    pageTexts.push(text);
  }
  return pageTexts;
}

function highlightDifferences(text1: string, text2: string): string {
  const words1 = text1.split(/\s+/);
  const words2 = text2.split(/\s+/);
  const maxLen = Math.max(words1.length, words2.length);
  let result = '';
  for (let i = 0; i < maxLen; i++) {
    const w1 = words1[i] || '';
    const w2 = words2[i] || '';
    if (w1 !== w2) {
      if (w1) result += `<span class="diff-removed">${escapeHtml(w1)}</span> `;
      if (w2) result += `<span class="diff-added">${escapeHtml(w2)}</span> `;
    }
    else {
      result += `${escapeHtml(w1)} `;
    }
  }
  return result;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function comparePdfs() {
  if (!file1.value || !file2.value) {
    errorMessage.value = 'Please upload both PDF files.';
    status.value = 'error';
    return;
  }

  status.value = 'loading';
  errorMessage.value = '';
  diffs.value = [];

  try {
    const bytes1 = await file1.value.arrayBuffer();
    const bytes2 = await file2.value.arrayBuffer();

    const [texts1, texts2] = await Promise.all([
      extractTextFromPdf(bytes1),
      extractTextFromPdf(bytes2),
    ]);

    pageCount1.value = texts1.length;
    pageCount2.value = texts2.length;

    const maxPages = Math.max(texts1.length, texts2.length);
    const pageDiffs: PageDiff[] = [];

    for (let i = 0; i < maxPages; i++) {
      const text1 = texts1[i] || '';
      const text2 = texts2[i] || '';
      const hasDiff = text1 !== text2;
      pageDiffs.push({
        page: i + 1,
        text1,
        text2,
        hasDiff,
        diffHtml: highlightDifferences(text1, text2),
      });
    }

    diffs.value = pageDiffs;
    status.value = 'done';
  }
  catch (e) {
    errorMessage.value = 'Failed to compare PDFs. Ensure both files are valid PDFs.';
    status.value = 'error';
  }
}

const totalDiffs = computed(() => diffs.value.filter(d => d.hasDiff).length);
</script>

<template>
  <div>
    <n-grid cols="2" x-gap="12">
      <n-gi>
        <c-card>
          <c-file-upload
            accept=".pdf"
            title="Upload first PDF file"
            @file-upload="onFile1Upload"
          />
          <div v-if="file1" mt-2 flex items-center gap-2>
            <span class="i-ph-file-pdf-duotone" />
            <span flex-1 truncate>{{ file1.name }}</span>
            <span op-60>{{ formatBytes(file1.size) }}</span>
          </div>
        </c-card>
      </n-gi>
      <n-gi>
        <c-card>
          <c-file-upload
            accept=".pdf"
            title="Upload second PDF file"
            @file-upload="onFile2Upload"
          />
          <div v-if="file2" mt-2 flex items-center gap-2>
            <span class="i-ph-file-pdf-duotone" />
            <span flex-1 truncate>{{ file2.name }}</span>
            <span op-60>{{ formatBytes(file2.size) }}</span>
          </div>
        </c-card>
      </n-gi>
    </n-grid>

    <div v-if="file1 && file2" mt-4 text-center>
      <c-button :loading="status === 'loading'" @click="comparePdfs">
        Compare PDFs
      </c-button>
    </div>

    <c-alert v-if="status === 'error'" mt-4 type="error">
      {{ errorMessage }}
    </c-alert>

    <div v-if="status === 'done'" mt-4>
      <c-card mb-4>
        <div flex items-center gap-4 flex-wrap>
          <n-tag>
            File 1: {{ pageCount1 }} pages
          </n-tag>
          <n-tag>
            File 2: {{ pageCount2 }} pages
          </n-tag>
          <n-tag v-if="totalDiffs > 0" type="warning">
            {{ totalDiffs }} page{{ totalDiffs > 1 ? 's' : '' }} with differences
          </n-tag>
          <n-tag v-else type="success">
            No differences found
          </n-tag>
        </div>
      </c-card>

      <n-collapse>
        <n-collapse-item v-for="diff in diffs" :key="diff.page" :title="`Page ${diff.page}${diff.hasDiff ? ' ⚠️' : ' ✓'}`">
          <div v-if="diff.hasDiff" grid grid-cols-2 gap-4>
            <div>
              <div font-bold mb-2 text-red-500>
                File 1
              </div>
              <div class="diff-box p-3 rounded border border-gray-300" v-html="diff.diffHtml" />
            </div>
            <div>
              <div font-bold mb-2 text-green-600>
                File 2
              </div>
              <div class="diff-box p-3 rounded border border-gray-300" v-html="diff.diffHtml" />
            </div>
          </div>
          <div v-else op-60>
            Content is identical on this page.
          </div>
        </n-collapse-item>
      </n-collapse>
    </div>
  </div>
</template>

<style scoped>
.diff-removed {
  background-color: #fce4e4;
  color: #cc0000;
  text-decoration: line-through;
  padding: 1px 2px;
  border-radius: 2px;
}
.diff-added {
  background-color: #e4fce4;
  color: #006600;
  padding: 1px 2px;
  border-radius: 2px;
}
.diff-box {
  max-height: 300px;
  overflow-y: auto;
  font-size: 0.875rem;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
