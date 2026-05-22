<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');
const selectedOp = ref('zalgo');
const intensity = ref('3');
const glitchIntensity = ref('0.1');
const scrollWidth = ref('40');
const zigzagHeight = ref('3');

function getOptions() {
  const opts: Record<string, string | number | boolean> = {};
  opts.intensity = Number.parseInt(intensity.value) || 3;
  opts.intensity = glitchIntensity.value;
  opts.width = Number.parseInt(scrollWidth.value) || 40;
  opts.height = Number.parseInt(zigzagHeight.value) || 3;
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
      <c-select v-model:value="selectedOp" :options="[{ label: 'Zalgo Text', value: 'zalgo' }, { label: 'Undo Zalgo', value: 'undo-zalgo' }, { label: 'Glitch Text', value: 'glitch' }, { label: 'Scrolling Text', value: 'scroll-text' }, { label: 'Text Marquee', value: 'marquee' }, { label: 'Zigzag Text', value: 'zigzag' }, { label: 'Draw Box Around Text', value: 'draw-box' }]" label="Operation:" label-position="left" label-width="120px" label-align="right" searchable />
      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="intensity" label="Intensity (1-10):" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="glitchIntensity" label="Intensity (0-1):" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="scrollWidth" label="Width:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text v-model:value="zigzagHeight" label="Height:" label-position="left" label-width="120px" label-align="right" />
      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." label-position="left" label-width="120px" label-align="right" />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>
