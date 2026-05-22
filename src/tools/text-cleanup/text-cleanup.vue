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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Remove Extra Spaces', value: 'remove-extra-spaces' }, { label: 'Remove All Whitespace', value: 'remove-whitespace' }, { label: 'Remove Punctuation', value: 'remove-punctuation' }, { label: 'Remove Diacritics', value: 'remove-diacritics' }, { label: 'Censor Words', value: 'censor-words' }, { label: 'Anonymize Text', value: 'anonymize' }, { label: 'Remove Letters', value: 'remove-letters' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="lettersStr" label="Letters:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
