<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('reverse-sentences');
const filterTerm = ref('');
const sortOrder = ref('asc');
const filterMode = ref('contains');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.term = filterTerm.value;
  opts.order = sortOrder.value;
  opts.mode = filterMode.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Reverse Sentences', value: 'reverse-sentences' }, { label: 'Duplicate Sentences', value: 'duplicate-sentences' }, { label: 'Remove Sentences', value: 'remove-sentences' }, { label: 'Sort Sentences', value: 'sort-sentences' }, { label: 'Randomize Sentences', value: 'randomize-sentences' }, { label: 'Filter Sentences', value: 'filter-sentences' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="filterTerm" label="Term:" label-position="left" label-width="120px" label-align="right" />
      <c-select v-model:value="sortOrder" :options="[{ label: 'Ascending', value: 'asc' }, { label: 'Descending', value: 'desc' }]" label="Order:" label-position="left" label-width="120px" label-align="right" />
      <c-select v-model:value="filterMode" :options="[{ label: 'Contains', value: 'contains' }, { label: 'Regex', value: 'regex' }]" label="Mode:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
