<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('length');
const topN = ref('10');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.topN = Number.parseInt(topN.value) || 10;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Text Length', value: 'length' }, { label: 'Letter Sum', value: 'letter-sum' }, { label: 'Word Count', value: 'word-count' }, { label: 'Entropy', value: 'entropy' }, { label: 'Complexity', value: 'complexity' }, { label: 'Top Letters', value: 'top-letters' }, { label: 'Top Words', value: 'top-words' }, { label: 'Unique Words', value: 'unique-words' }, { label: 'Duplicate Words', value: 'duplicate-words' }, { label: 'Unique Letters', value: 'unique-letters' }, { label: 'Duplicate Letters', value: 'duplicate-letters' }, { label: 'Remove Duplicate Words', value: 'remove-duplicate-words' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="topN" label="Top N:" label-width="120px" />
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