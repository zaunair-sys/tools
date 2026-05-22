<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('add-prefix-lines');
const prefixStr = ref('> ');
const suffixStr = ref(' <');
const filterTerm = ref('');
const filterMode = ref('contains');
const sortOrder = ref('asc');
const lineNumStart = ref('1');
const lineNumSep = ref('. ');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.prefix = prefixStr.value;
  opts.suffix = suffixStr.value;
  opts.term = filterTerm.value;
  opts.mode = filterMode.value;
  opts.order = sortOrder.value;
  opts.start = Number.parseInt(lineNumStart.value) || 1;
  opts.separator = lineNumSep.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Add Prefix to Lines', value: 'add-prefix-lines' }, { label: 'Add Suffix to Lines', value: 'add-suffix-lines' }, { label: 'Remove Prefix', value: 'remove-prefix-lines' }, { label: 'Remove Suffix', value: 'remove-suffix-lines' }, { label: 'Remove Empty Lines', value: 'remove-empty-lines' }, { label: 'Remove Duplicate Lines', value: 'remove-duplicate-lines' }, { label: 'Filter Lines', value: 'filter-lines' }, { label: 'Sort Lines', value: 'sort-lines' }, { label: 'Reverse Lines', value: 'reverse-lines' }, { label: 'Randomize Lines', value: 'randomize-lines' }, { label: 'Add Line Numbers', value: 'add-line-numbers' }, { label: 'Remove Line Numbers', value: 'remove-line-numbers' }, { label: 'Count Lines', value: 'count-lines' }, { label: 'Unwrap Lines', value: 'unwrap-lines' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="prefixStr" label="Prefix:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="suffixStr" label="Suffix:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="filterTerm" label="Term:" label-position="left" label-width="120px" label-align="right" />
      <c-select v-model:value="filterMode" :options="[{ label: 'Contains', value: 'contains' }, { label: 'Starts with', value: 'starts' }, { label: 'Ends with', value: 'ends' }, { label: 'Regex', value: 'regex' }]" label="Mode:" label-position="left" label-width="120px" label-align="right" />
      <c-select v-model:value="sortOrder" :options="[{ label: 'Ascending', value: 'asc' }, { label: 'Descending', value: 'desc' }]" label="Order:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="lineNumStart" label="Start at:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="lineNumSep" label="Separator:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
