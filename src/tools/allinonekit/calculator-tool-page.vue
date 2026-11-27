<script setup lang="ts">
import { useRoute } from 'vue-router';
import { type CalculatorValue, calculatorConfigs } from './calculators';
import { useCopy } from '@/composable/copy';

interface CalculatorPreset {
  label: string
  values: Record<string, CalculatorValue>
}

interface CalculatorMeta {
  group: string
  description: string
  formula: string
  accent: string
  accent2: string
  presets?: CalculatorPreset[]
}

const fallbackMeta: CalculatorMeta = {
  group: 'Calculators',
  description: 'Adjust the inputs below and the result updates instantly.',
  formula: 'Result updates from the values you enter',
  accent: '#6366f1',
  accent2: '#06b6d4',
};

const calculatorMeta: Record<string, CalculatorMeta> = {
  '/calculator/age-calculator': {
    group: 'Date & time',
    description: 'Find your exact age in years, months, and days from a birth date.',
    formula: 'Today − date of birth',
    accent: '#8b5cf6',
    accent2: '#ec4899',
  },
  '/calculator/bmi-calculator': {
    group: 'Health',
    description: 'Estimate body mass index and see which range the result falls into.',
    formula: 'BMI = weight (kg) ÷ height (m)²',
    accent: '#22c55e',
    accent2: '#14b8a6',
    presets: [
      { label: 'Standard', values: { weight: 70, height: 175 } },
      { label: 'Light', values: { weight: 55, height: 165 } },
      { label: 'Athletic', values: { weight: 85, height: 185 } },
    ],
  },
  '/calculator/body-fat-calculator': {
    group: 'Health',
    description: 'Estimate body fat percentage with the Deurenberg formula.',
    formula: '1.2 × BMI + 0.23 × age − sex constant',
    accent: '#10b981',
    accent2: '#84cc16',
  },
  '/calculator/calories-calculator': {
    group: 'Health',
    description: 'Estimate daily calorie needs from body data and activity level.',
    formula: 'BMR × activity multiplier',
    accent: '#f97316',
    accent2: '#eab308',
  },
  '/calculator/electricity-calculator': {
    group: 'Finance',
    description: 'Estimate an electricity bill from consumption, rate, and fixed fees.',
    formula: 'usage × rate + fixed fee',
    accent: '#f59e0b',
    accent2: '#f97316',
  },
  '/calculator/length-calculator': {
    group: 'Conversions',
    description: 'Convert between metric and imperial length units instantly.',
    formula: 'value ÷ target unit factor',
    accent: '#3b82f6',
    accent2: '#06b6d4',
    presets: [
      { label: 'Meters → Feet', values: { value: 1, from: 'm', to: 'ft' } },
      { label: 'Miles → Km', values: { value: 10, from: 'mi', to: 'km' } },
      { label: 'Inches → Cm', values: { value: 12, from: 'in', to: 'cm' } },
    ],
  },
  '/calculator/loan-calculator': {
    group: 'Finance',
    description: 'Calculate a fixed monthly loan payment and total interest.',
    formula: 'P × r ÷ (1 − (1 + r)⁻ⁿ)',
    accent: '#6366f1',
    accent2: '#a855f7',
    presets: [
      { label: '36 months', values: { amount: 10000, rate: 8, months: 36 } },
      { label: '60 months', values: { amount: 25000, rate: 6.5, months: 60 } },
    ],
  },
  '/calculator/mortgage-calculator': {
    group: 'Finance',
    description: 'Model a mortgage payment from price, deposit, rate, and term.',
    formula: 'loan amount × amortization factor',
    accent: '#4f46e5',
    accent2: '#0ea5e9',
  },
  '/calculator/ovulation-calculator': {
    group: 'Health',
    description: 'Estimate the next ovulation date and fertile window.',
    formula: 'cycle length − 14 days',
    accent: '#ec4899',
    accent2: '#a855f7',
  },
  '/calculator/patio-calculator': {
    group: 'Home & DIY',
    description: 'Calculate patio area and the estimated material cost.',
    formula: 'length × width × cost per m²',
    accent: '#f97316',
    accent2: '#22c55e',
  },
  '/calculator/paypal-fee-calculator': {
    group: 'Finance',
    description: 'Estimate PayPal processing fees and the amount you receive.',
    formula: 'amount × 2.9% + 0.30',
    accent: '#3b82f6',
    accent2: '#6366f1',
  },
  '/calculator/sales-tax-calculator': {
    group: 'Finance',
    description: 'Add sales tax to a net amount and inspect the tax value.',
    formula: 'amount × (1 + tax rate)',
    accent: '#0ea5e9',
    accent2: '#22c55e',
  },
  '/calculator/speed-calculator': {
    group: 'Everyday math',
    description: 'Find average speed from a distance and a time duration.',
    formula: 'speed = distance ÷ time',
    accent: '#06b6d4',
    accent2: '#3b82f6',
    presets: [
      { label: 'City drive', values: { distance: 30, hours: 1 } },
      { label: 'Highway', values: { distance: 240, hours: 2.5 } },
    ],
  },
  '/calculator/stripe-fee-calculator': {
    group: 'Finance',
    description: 'Estimate Stripe processing fees and net payout.',
    formula: 'amount × 2.9% + 0.30',
    accent: '#635bff',
    accent2: '#22d3ee',
  },
  '/calculator/tile-calculator': {
    group: 'Home & DIY',
    description: 'Estimate how many tiles are needed, including waste.',
    formula: 'area × waste factor ÷ tile area',
    accent: '#f59e0b',
    accent2: '#f43f5e',
  },
  '/calculator/time-calculator': {
    group: 'Date & time',
    description: 'Add or subtract hours and minutes from a starting time.',
    formula: 'start time ± duration',
    accent: '#64748b',
    accent2: '#6366f1',
  },
  '/calculator/vat-calculator': {
    group: 'Finance',
    description: 'Calculate VAT and the gross total from a net amount.',
    formula: 'net amount × (1 + VAT rate)',
    accent: '#14b8a6',
    accent2: '#6366f1',
    presets: [
      { label: 'Standard 20%', values: { amount: 100, rate: 20 } },
      { label: 'Reduced 8%', values: { amount: 100, rate: 8 } },
      { label: 'Zero rate', values: { amount: 100, rate: 0 } },
    ],
  },
  '/calculator/volume-calculator': {
    group: 'Conversions',
    description: 'Convert between metric and imperial volume units.',
    formula: 'value ÷ target unit factor',
    accent: '#0ea5e9',
    accent2: '#8b5cf6',
  },
  '/calculator/weight-calculator': {
    group: 'Conversions',
    description: 'Convert between metric and imperial weight units.',
    formula: 'value ÷ target unit factor',
    accent: '#a855f7',
    accent2: '#f43f5e',
  },
};

const route = useRoute();
const { copy } = useCopy({ text: 'Result copied to clipboard' });
const config = computed(() => calculatorConfigs[route.path]);
const values = ref<Record<string, CalculatorValue>>({});
const activePreset = ref('');

const meta = computed(() => calculatorMeta[route.path] ?? fallbackMeta);
const result = computed(() => config.value?.compute(values.value) ?? { value: '—' });
const defaultValues = computed(() => Object.fromEntries(config.value?.fields.map(field => [field.key, field.default]) ?? []));
const presets = computed(() => meta.value.presets ?? [{ label: 'Defaults', values: defaultValues.value }]);
const canSwapUnits = computed(() => ['/calculator/length-calculator', '/calculator/volume-calculator', '/calculator/weight-calculator'].includes(route.path));
const iconKind = computed(() => {
  const path = route.path;

  if (path.includes('age') || path.includes('time') || path.includes('ovulation')) {
    return 'time';
  }

  if (path.includes('length') || path.includes('volume') || path.includes('weight')) {
    return 'swap';
  }

  if (path.includes('bmi') || path.includes('body-fat') || path.includes('calories')) {
    return 'health';
  }

  if (path.includes('mortgage') || path.includes('loan') || path.includes('tax') || path.includes('fee') || path.includes('electricity')) {
    return 'finance';
  }

  return 'tools';
});

watch(config, () => {
  resetValues();
  activePreset.value = '';
}, { immediate: true });

function resetValues() {
  values.value = { ...defaultValues.value };
}

function applyPreset(preset: CalculatorPreset) {
  values.value = { ...preset.values };
  activePreset.value = preset.label;
}

function swapUnits() {
  const from = values.value.from;
  values.value.from = values.value.to;
  values.value.to = from;
  activePreset.value = '';
}

async function copyResult() {
  await copy(result.value.value);
}
</script>

<template>
  <div class="calculator-page">
    <div
      v-if="config"
      class="calculator-card"
      :style="{ '--calc-accent': meta.accent, '--calc-accent-2': meta.accent2 }"
    >
      <div class="calc-aurora" />

      <div class="calc-head">
        <div class="calc-head-main">
          <div class="calc-icon">
            <icon-mdi-clock-outline v-if="iconKind === 'time'" />
            <icon-mdi-swap-horizontal v-else-if="iconKind === 'swap'" />
            <icon-mdi-heart-pulse v-else-if="iconKind === 'health'" />
            <icon-mdi-cash v-else-if="iconKind === 'finance'" />
            <icon-mdi-calculator v-else />
          </div>
          <div>
            <span class="calc-eyebrow">{{ meta.group }}</span>
            <h2>{{ config.title }}</h2>
            <p>{{ meta.description }}</p>
          </div>
        </div>

        <div class="calc-actions">
          <button type="button" class="calc-action" @click="resetValues">
            <icon-mdi-restore />
            Reset
          </button>
          <button v-if="canSwapUnits" type="button" class="calc-action" @click="swapUnits">
            <icon-mdi-swap-horizontal />
            Swap units
          </button>
        </div>
      </div>

      <div class="calc-workspace">
        <section class="calc-panel">
          <div class="panel-heading">
            <span>01</span>
            <div>
              <h3>Inputs</h3>
              <p>Change any value to recalculate instantly.</p>
            </div>
            <span class="live-pill">
              <i />
              Live
            </span>
          </div>

          <div v-if="presets.length > 0" class="preset-row">
            <button
              v-for="preset in presets"
              :key="preset.label"
              type="button"
              class="preset-chip"
              :class="{ active: activePreset === preset.label }"
              @click="applyPreset(preset)"
            >
              {{ preset.label }}
            </button>
          </div>

          <div class="calc-fields">
            <label v-for="field in config.fields" :key="field.key" class="calc-field">
              <span class="calc-label">{{ field.label }}</span>

              <span class="calc-input-wrap">
                <select v-if="field.type === 'select'" v-model="values[field.key]" class="calc-input">
                  <option v-for="option in field.options" :key="option" :value="option">{{ option }}</option>
                </select>

                <input
                  v-else
                  v-model="values[field.key]"
                  class="calc-input"
                  :class="{ 'has-unit': field.unit }"
                  :type="field.type"
                  :min="field.min"
                  :step="field.step"
                >

                <span v-if="field.unit" class="calc-unit">{{ field.unit }}</span>
              </span>
            </label>
          </div>
        </section>

        <aside class="calc-panel result-panel">
          <div class="panel-heading">
            <span>02</span>
            <div>
              <h3>Result</h3>
              <p>{{ config.resultLabel }}</p>
            </div>
          </div>

          <div class="result-display">
            <span>Live output</span>
            <strong>{{ result.value }}</strong>
          </div>

          <div v-if="result.details?.length" class="breakdown">
            <h4>Calculation breakdown</h4>
            <ul>
              <li v-for="detail in result.details" :key="detail">
                <icon-mdi-check-circle-outline />
                <span>{{ detail }}</span>
              </li>
            </ul>
          </div>

          <div class="formula-card">
            <icon-mdi-sigma />
            <div>
              <span>Formula</span>
              <strong>{{ meta.formula }}</strong>
            </div>
          </div>

          <button type="button" class="copy-result" @click="copyResult">
            <icon-mdi-content-copy />
            Copy result
          </button>
        </aside>
      </div>
    </div>

    <div v-else class="calculator-card">
      <h2>Calculator not found</h2>
    </div>
  </div>
</template>

<style scoped lang="less">
.calculator-page {
  display: flex;
  justify-content: center;
  padding: 8px 0 40px;
}

.calculator-card {
  --calc-accent: #6366f1;
  --calc-accent-2: #06b6d4;
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 28px;
  border: 1px solid var(--app-border);
  border-radius: 20px;
  background: var(--app-surface);
  box-shadow: var(--app-shadow-md);
}

.calc-aurora {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(540px circle at 4% -12%, color-mix(in srgb, var(--calc-accent) 18%, transparent), transparent 58%),
    radial-gradient(500px circle at 100% 0%, color-mix(in srgb, var(--calc-accent-2) 16%, transparent), transparent 55%);
  pointer-events: none;
}

.calc-head,
.calc-workspace {
  position: relative;
  z-index: 1;
}

.calc-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.calc-head-main {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
}

.calc-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 58px;
  height: 58px;
  border: 1px solid color-mix(in srgb, var(--calc-accent) 35%, transparent);
  border-radius: 18px;
  background: color-mix(in srgb, var(--calc-accent) 12%, var(--app-surface));
  color: var(--calc-accent);
  font-size: 28px;
  box-shadow: var(--app-shadow-sm);
}

.calc-eyebrow {
  display: block;
  margin-bottom: 5px;
  color: var(--calc-accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.calc-head h2 {
  margin: 0;
  color: var(--app-text);
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.035em;
}

.calc-head p {
  max-width: 640px;
  margin: 7px 0 0;
  color: var(--app-text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.calc-actions {
  display: flex;
  flex: none;
  gap: 8px;
}

.calc-action {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  border: 1px solid var(--app-border);
  border-radius: 10px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;
  font: inherit;
  font-size: 11.5px;
  font-weight: 650;

  svg {
    color: var(--calc-accent);
    font-size: 15px;
  }

  &:hover {
    border-color: var(--calc-accent);
    color: var(--calc-accent);
  }
}

.calc-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(320px, .9fr);
  gap: 18px;
  align-items: start;
}

.calc-panel {
  padding: 20px;
  border: 1px solid var(--app-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--app-surface) 95%, var(--app-surface-2));
  box-shadow: var(--app-shadow-sm);
}

.panel-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;

  > span:first-child {
    display: grid;
    width: 28px;
    height: 28px;
    place-items: center;
    border-radius: 9px;
    background: color-mix(in srgb, var(--calc-accent) 14%, var(--app-surface));
    color: var(--calc-accent);
    font-size: 10px;
    font-weight: 800;
  }

  h3 {
    margin: 0;
    color: var(--app-text);
    font-size: 14px;
    font-weight: 750;
  }

  p {
    margin: 2px 0 0;
    color: var(--app-text-muted);
    font-size: 11.5px;
  }
}

.live-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  padding: 5px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, #22c55e 12%, var(--app-surface));
  color: #16a34a;
  font-size: 10px;
  font-weight: 750;
  text-transform: uppercase;

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 3px color-mix(in srgb, #22c55e 18%, transparent);
  }
}

.preset-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.preset-chip {
  padding: 6px 11px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 650;

  &:hover,
  &.active {
    border-color: var(--calc-accent);
    background: color-mix(in srgb, var(--calc-accent) 10%, var(--app-surface));
    color: var(--calc-accent);
  }
}

.calc-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.calc-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.calc-label {
  color: var(--app-text-muted);
  font-size: 12px;
  font-weight: 650;
}

.calc-input-wrap {
  position: relative;
  display: block;
}

.calc-input {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid var(--app-border);
  border-radius: 11px;
  background: var(--app-surface);
  color: var(--app-text);
  font: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;

  &.has-unit {
    padding-right: 88px;
  }

  &:focus {
    border-color: var(--calc-accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--calc-accent) 12%, transparent);
  }
}

.calc-unit {
  position: absolute;
  top: 50%;
  right: 10px;
  padding: 3px 7px;
  border-radius: 7px;
  background: var(--app-surface-2);
  color: var(--app-text-muted);
  font-size: 10.5px;
  font-weight: 650;
  pointer-events: none;
  transform: translateY(-50%);
}

.result-panel {
  position: sticky;
  top: 18px;
}

.result-display {
  display: flex;
  min-height: 140px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 22px;
  border-radius: 15px;
  background: linear-gradient(135deg, var(--calc-accent), var(--calc-accent-2));
  color: #fff;
  box-shadow: 0 18px 34px -20px var(--calc-accent);

  span {
    font-size: 10.5px;
    font-weight: 750;
    letter-spacing: 0.12em;
    opacity: 0.78;
    text-transform: uppercase;
  }

  strong {
    max-width: 100%;
    margin-top: 10px;
    font-size: clamp(26px, 3vw, 38px);
    font-weight: 750;
    letter-spacing: -0.04em;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
}

.breakdown {
  margin-top: 18px;

  h4 {
    margin: 0 0 10px;
    color: var(--app-text-muted);
    font-size: 10.5px;
    font-weight: 750;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 9px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    color: var(--app-text);
    font-size: 12px;
    line-height: 1.5;
  }

  svg {
    flex: none;
    margin-top: 1px;
    color: var(--calc-accent);
    font-size: 15px;
  }
}

.formula-card {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 18px;
  padding: 13px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface);

  > svg {
    flex: none;
    color: var(--calc-accent);
    font-size: 19px;
  }

  div {
    min-width: 0;
  }

  span {
    display: block;
    color: var(--app-text-muted);
    font-size: 10px;
    font-weight: 750;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    margin-top: 2px;
    color: var(--app-text);
    font-size: 11.5px;
    font-weight: 650;
    overflow-wrap: anywhere;
  }
}

.copy-result {
  display: inline-flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  padding: 10px;
  border: 1px solid var(--app-border);
  border-radius: 11px;
  background: var(--app-surface);
  color: var(--app-text);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 700;

  svg {
    color: var(--calc-accent);
    font-size: 16px;
  }

  &:hover {
    border-color: var(--calc-accent);
    color: var(--calc-accent);
  }
}

@media (max-width: 980px) {
  .calc-workspace {
    grid-template-columns: 1fr;
  }

  .result-panel {
    position: static;
  }

  .calc-actions {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
}

@media (max-width: 640px) {
  .calculator-card {
    padding: 20px;
  }

  .calc-head {
    flex-direction: column;
  }

  .calc-actions {
    justify-content: flex-start;
  }

  .calc-fields {
    grid-template-columns: 1fr;
  }
}
</style>
