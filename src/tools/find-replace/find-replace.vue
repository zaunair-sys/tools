<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const findText = ref('');
const replaceText = ref('');
const useRegex = ref('false');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.find = findText.value;
  opts.replace = replaceText.value;
  opts.useRegex = useRegex.value;
  return opts;
}

const output = computed(() => {
  return withDefaultOnError(() => executeOperation('find-replace', inputText.value, getOptions()), '');
});

const { copy } = useCopy({ source: output, text: 'Result copied to the clipboard' });
</script>

<template>
  <c-card>
    <div flex flex-col gap-4>
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
      <c-input-text v-model:value="findText" label="Find:" label-width="120px" />
      <c-input-text v-model:value="replaceText" label="Replace with:" label-width="120px" />
      <div flex items-center gap-2><c-label>Use regex:</c-label><n-switch v-model:value="useRegex" /></div>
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