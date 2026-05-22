<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('unigrams');
const ngramN = ref('3');
const skipgramSkip = ref('1');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.n = Number.parseInt(ngramN.value) || 3;
  opts.skip = Number.parseInt(skipgramSkip.value) || 1;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Unigrams', value: 'unigrams' }, { label: 'Bigrams', value: 'bigrams' }, { label: 'N-grams', value: 'ngrams' }, { label: 'Skip-grams', value: 'skipgrams' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="ngramN" label="N:" label-width="120px" />
      <c-input-text v-model:value="skipgramSkip" label="Skip:" label-width="120px" />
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