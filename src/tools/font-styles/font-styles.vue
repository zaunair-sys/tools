<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('underline');
const fontName = ref('bold');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.font = fontName.value;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Underline', value: 'underline' }, { label: 'Strikethrough', value: 'strikethrough' }, { label: 'Bold', value: 'bold' }, { label: 'Italic', value: 'italic' }, { label: 'Cursive', value: 'cursive' }, { label: 'Superscript', value: 'superscript' }, { label: 'Subscript', value: 'subscript' }, { label: 'Tiny Text', value: 'tiny-text' }, { label: 'Change Font', value: 'change-font' }, { label: 'Remove Fancy Font', value: 'remove-fancy-font' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-select v-model:value="fontName" :options="[{ label: 'Bold', value: 'bold' }, { label: 'Italic', value: 'italic' }, { label: 'Cursive', value: 'cursive' }, { label: 'Superscript', value: 'superscript' }, { label: 'Subscript', value: 'subscript' }, { label: 'Tiny', value: 'tiny' }]" label="Font:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
