<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('highlight-letters');
const lettersStr = ref('');
const filterTerm = ref('');
const regexPattern = ref('');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.letters = lettersStr.value;
  opts.term = filterTerm.value;
  opts.pattern = regexPattern.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Highlight Letters', value: 'highlight-letters' }, { label: 'Highlight Words', value: 'highlight-words' }, { label: 'Highlight Patterns', value: 'highlight-patterns' }, { label: 'Highlight Sentences', value: 'highlight-sentences' }, { label: 'Visualize Structure', value: 'visualize-structure' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="lettersStr" label="Letters:" label-width="120px" />
      <c-input-text v-model:value="filterTerm" label="Word to highlight:" label-width="120px" />
      <c-input-text v-model:value="regexPattern" label="Pattern:" label-width="120px" />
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