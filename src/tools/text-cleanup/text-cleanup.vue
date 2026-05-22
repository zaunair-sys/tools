<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('remove-extra-spaces');
const lettersStr = ref('');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.letters = lettersStr.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Remove Extra Spaces', value: 'remove-extra-spaces' }, { label: 'Remove All Whitespace', value: 'remove-whitespace' }, { label: 'Remove Punctuation', value: 'remove-punctuation' }, { label: 'Remove Diacritics', value: 'remove-diacritics' }, { label: 'Censor Words', value: 'censor-words' }, { label: 'Anonymize Text', value: 'anonymize' }, { label: 'Remove Letters', value: 'remove-letters' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="lettersStr" label="Letters:" label-width="120px" />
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