<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('add-quotes-text');
const quoteChar = ref('"');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.quoteChar = quoteChar.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Add Quotes to Text', value: 'add-quotes-text' }, { label: 'Remove Quotes from Text', value: 'remove-quotes-text' }, { label: 'Add Quotes to Words', value: 'add-quotes-words' }, { label: 'Remove Quotes from Words', value: 'remove-quotes-words' }, { label: 'Add Quotes to Lines', value: 'add-quotes-lines' }, { label: 'Remove Quotes from Lines', value: 'remove-quotes-lines' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="quoteChar" label="Quote char:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
