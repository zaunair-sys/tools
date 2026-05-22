<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('url-encode');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  return opts;
}

const output = computed(() => {
  return withDefaultOnError(() => executeOperation(selectedOp.value, inputText.value, getOptions()), '');
});

const { copy } = useCopy({ source: output, text: 'Result copied to the clipboard' });
</script>

<template>
  <c-card>
    <div flex flex-col gap-4>
      <c-select v-model:value="selectedOp" :options="[{ label: 'URL-encode', value: 'url-encode' }, { label: 'URL-decode', value: 'url-decode' }, { label: 'HTML-encode', value: 'html-encode' }, { label: 'HTML-decode', value: 'html-decode' }, { label: 'Base64-encode', value: 'base64-encode' }, { label: 'Base64-decode', value: 'base64-decode' }, { label: 'JSON Stringify', value: 'json-stringify' }, { label: 'JSON Parse', value: 'json-parse' }, { label: 'Slash-escape', value: 'slash-escape' }, { label: 'Slash-unescape', value: 'slash-unescape' }, { label: 'ROT13', value: 'rot13' }, { label: 'ROT47', value: 'rot47' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>

<style scoped lang="less">
.c-label { display: inline-flex; align-items: center; flex-shrink: 0; }
</style>