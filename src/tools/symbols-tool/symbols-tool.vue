<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('insert-symbols');
const symbol = ref('-');
const symbolChar = ref('*');
const chance = ref('0.2');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.symbol = symbol.value;
  opts.symbol = symbolChar.value;
  opts.chance = chance.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Insert Symbols Between Letters', value: 'insert-symbols' }, { label: 'Add Symbols Around Letters', value: 'add-symbols-around' }, { label: 'Add Symbols Around Words', value: 'add-symbols-around-words' }, { label: 'Remove Symbols from Words', value: 'remove-symbols-around-words' }, { label: 'Remove Random Symbols', value: 'remove-random-symbols' }, { label: 'Sort Symbols', value: 'sort-symbols' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="symbol" label="Symbol:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="symbolChar" label="Symbol:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="chance" label="Chance (0-1):" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
