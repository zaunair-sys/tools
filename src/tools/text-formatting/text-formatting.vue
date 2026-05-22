<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('add-line-breaks');
const operationInterval = ref('80');
const replacement = ref(' ');
const tabSize = ref('4');
const columnCount = ref('4');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.interval = Number.parseInt(operationInterval.value) || 80;
  opts.replacement = replacement.value;
  opts.tabSize = Number.parseInt(tabSize.value) || 4;
  opts.columns = Number.parseInt(columnCount.value) || 4;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Add Line Breaks', value: 'add-line-breaks' }, { label: 'Remove Line Breaks', value: 'remove-line-breaks' }, { label: 'Replace Line Breaks', value: 'replace-line-breaks' }, { label: 'Normalize Line Breaks', value: 'normalize-line-breaks' }, { label: 'Fix Paragraph Spacing', value: 'fix-paragraph-spacing' }, { label: 'Increase Spacing', value: 'increase-spacing' }, { label: 'Normalize Spacing', value: 'normalize-spacing' }, { label: 'Replace Spaces', value: 'replace-spaces' }, { label: 'Spaces to Newlines', value: 'spaces-to-newlines' }, { label: 'Newlines to Spaces', value: 'newlines-to-spaces' }, { label: 'Spaces to Tabs', value: 'spaces-to-tabs' }, { label: 'Tabs to Spaces', value: 'tabs-to-spaces' }, { label: 'Comma to Newline', value: 'comma-to-newline' }, { label: 'Newline to Comma', value: 'newline-to-comma' }, { label: 'Column to Comma', value: 'column-to-comma' }, { label: 'Comma to Column', value: 'comma-to-column' }, { label: 'Commas to Spaces', value: 'commas-to-spaces' }, { label: 'Spaces to Commas', value: 'spaces-to-commas' }, { label: 'Replace Commas', value: 'replace-commas' }, { label: 'Nice Columns', value: 'nice-columns' }, { label: 'Columns to Text', value: 'columns-to-text' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="operationInterval" label="Interval:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="replacement" label="Replace with:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="tabSize" label="Tab size:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="columnCount" label="Columns:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
