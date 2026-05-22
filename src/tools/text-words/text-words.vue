<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('wrap-words');
const alignWidth = ref('80');
const filterTerm = ref('');
const findText = ref('');
const replaceText = ref('');
const prefixStr = ref('');
const suffixStr = ref('');
const sortOrder = ref('asc');
const chance = ref('0.2');
const lettersStr = ref('');
const wordsStr = ref('');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.width = Number.parseInt(alignWidth.value) || 80;
  opts.term = filterTerm.value;
  opts.find = findText.value;
  opts.replace = replaceText.value;
  opts.prefix = prefixStr.value;
  opts.suffix = suffixStr.value;
  opts.order = sortOrder.value;
  opts.chance = chance.value;
  opts.letters = lettersStr.value;
  opts.wordsToErase = wordsStr.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Wrap Words', value: 'wrap-words' }, { label: 'Reverse Words', value: 'reverse-words' }, { label: 'Swap Letters in Words', value: 'swap-letters' }, { label: 'Swap Words', value: 'swap-words' }, { label: 'Duplicate Words', value: 'duplicate-words' }, { label: 'Remove Words', value: 'remove-words' }, { label: 'Replace Words', value: 'replace-words' }, { label: 'Add Prefix to Words', value: 'prefix-words' }, { label: 'Add Suffix to Words', value: 'suffix-words' }, { label: 'Remove Prefix from Words', value: 'remove-prefix-words' }, { label: 'Remove Suffix from Words', value: 'remove-suffix-words' }, { label: 'Sort Words', value: 'sort-words' }, { label: 'Randomize Words', value: 'randomize-words' }, { label: 'Scramble Words', value: 'scramble-words' }, { label: 'Sort Letters in Words', value: 'sort-letters-in-words' }, { label: 'Randomize Letters in Words', value: 'randomize-letters-in-words' }, { label: 'Remove Random Letters', value: 'remove-random-letters' }, { label: 'Duplicate Letters in Words', value: 'duplicate-letters-in-words' }, { label: 'Erase Letters', value: 'erase-letters-from-words' }, { label: 'Erase Words', value: 'erase-words-from-text' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="alignWidth" label="Max width:" label-width="120px" />
      <c-input-text v-model:value="filterTerm" label="Word to remove:" label-width="120px" />
      <c-input-text v-model:value="findText" label="Find:" label-width="120px" />
      <c-input-text v-model:value="replaceText" label="Replace with:" label-width="120px" />
      <c-input-text v-model:value="prefixStr" label="Prefix:" label-width="120px" />
      <c-input-text v-model:value="suffixStr" label="Suffix:" label-width="120px" />
      <c-select v-model:value="sortOrder" :options="[{ label: 'Ascending', value: 'asc' }, { label: 'Descending', value: 'desc' }]" label="Order:" label-width="120px" />
      <c-input-text v-model:value="chance" label="Chance (0-1):" label-width="120px" />
      <c-input-text v-model:value="lettersStr" label="Letters:" label-width="120px" />
      <c-input-text v-model:value="wordsStr" label="Words:" label-width="120px" />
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