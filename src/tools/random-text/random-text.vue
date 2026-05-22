<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const count = ref('20');
const charset = ref('abcdefghijklmnopqrstuvwxyz');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.count = Number.parseInt(count.value) || 20;
  opts.charset = charset.value;
  return opts;
}

const output = computed(() => {
  return withDefaultOnError(() => executeOperation('random-text', inputText.value, getOptions()), '');
});

const { copy } = useCopy({ source: output, text: 'Result copied to the clipboard' });
</script>

<template>
  <c-card>
    <div flex flex-col gap-4>
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="count" label="Length:" label-width="120px" />
      <c-input-text v-model:value="charset" label="Charset:" label-width="120px" />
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