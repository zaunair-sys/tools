<script setup lang="ts">
import { useValidation } from '@/composable/validation';

const url = ref('');
const showPreview = ref(false);

const urlValidation = useValidation({
  source: url,
  rules: [
    {
      message: 'Please enter a valid URL',
      validator: (value: string) => {
        try {
          new URL(value.startsWith('http') ? value : `https://${value}`);
          return true;
        } catch {
          return false;
        }
      },
    },
  ],
});

function getValidUrl(): string {
  const str = url.value.trim();
  if (!str) return '';
  if (str.startsWith('http://') || str.startsWith('https://')) return str;
  return `https://${str}`;
}

function openPrintView() {
  const validUrl = getValidUrl();
  if (!validUrl) return;
  window.open(validUrl, '_blank');
}

function togglePreview() {
  if (!urlValidation.isValid) return;
  showPreview.value = !showPreview.value;
}
</script>

<template>
  <div flex flex-col gap-4>
    <c-card title="Webpage to PDF">
      <c-input-text
        v-model:value="url"
        placeholder="Enter a URL (e.g., example.com or https://example.com)"
        :validation="urlValidation"
        mb-4
      />

      <n-grid cols="2" x-gap="12">
        <n-gi>
          <c-button
            :disabled="!urlValidation.isValid"
            w-full
            @click="openPrintView"
          >
            Open in Print View
          </c-button>
        </n-gi>
        <n-gi>
          <c-button
            :disabled="!urlValidation.isValid"
            w-full
            @click="togglePreview"
          >
            {{ showPreview ? 'Hide Preview' : 'Preview in Page' }}
          </c-button>
        </n-gi>
      </n-grid>
    </c-card>

    <c-card v-if="showPreview && urlValidation.isValid" title="Page Preview">
      <iframe
        :src="getValidUrl()"
        w-full
        h-500px
        border
        border-gray-300
        rounded
      />
    </c-card>

    <c-card title="Instructions">
      <ol list-decimal pl-4 space-y-2>
        <li>Enter the URL of the webpage you want to save as PDF.</li>
        <li>Click <strong>"Open in Print View"</strong> to open the page in a new window.</li>
        <li>In the new window, press <strong>Ctrl+P</strong> (Windows/Linux) or <strong>Cmd+P</strong> (Mac) to open the print dialog.</li>
        <li>In the print dialog, select <strong>"Save as PDF"</strong> as the destination.</li>
        <li>Click <strong>"Save"</strong> to download the PDF.</li>
      </ol>
      <c-alert mt-4 type="info">
        <template #icon>
          <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></n-icon>
        </template>
        This tool uses your browser's built-in print-to-PDF functionality. No data is sent to any server.
      </c-alert>
    </c-card>
  </div>
</template>
