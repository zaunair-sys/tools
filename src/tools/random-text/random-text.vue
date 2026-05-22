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
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="count" label="Length:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="charset" label="Charset:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
