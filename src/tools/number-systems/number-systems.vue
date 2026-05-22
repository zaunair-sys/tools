<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('text-to-binary');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Text to Binary', value: 'text-to-binary' }, { label: 'Binary to Text', value: 'binary-to-text' }, { label: 'Text to Octal', value: 'text-to-octal' }, { label: 'Octal to Text', value: 'octal-to-text' }, { label: 'Text to Decimal', value: 'text-to-decimal' }, { label: 'Decimal to Text', value: 'decimal-to-text' }, { label: 'Text to Hex', value: 'text-to-hex' }, { label: 'Hex to Text', value: 'hex-to-text' }]" label="Operation:" label-width="100px" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />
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