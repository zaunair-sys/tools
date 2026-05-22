<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const maxLength = ref('100');
const truncateSuffix = ref('...');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.maxLength = Number.parseInt(maxLength.value) || 100;
  opts.suffix = truncateSuffix.value;
  return opts;
}

const output = computed(() => {
  return withDefaultOnError(() => executeOperation('truncate', inputText.value, getOptions()), '');
});

const { copy } = useCopy({ source: output, text: 'Result copied to the clipboard' });
</script>

<template>
  <c-card>
    <div flex flex-col gap-4>
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="maxLength" label="Max length:" label-width="120px" />
      <c-input-text v-model:value="truncateSuffix" label="Suffix:" label-width="120px" />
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