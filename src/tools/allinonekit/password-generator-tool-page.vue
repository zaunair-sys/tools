<script setup lang="ts">
const length = ref(20);
const useUpper = ref(true);
const useLower = ref(true);
const useNumbers = ref(true);
const useSymbols = ref(true);
const password = ref('');
const copied = ref(false);

const sets = computed(() => [
  { enabled: useUpper.value, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { enabled: useLower.value, chars: 'abcdefghijklmnopqrstuvwxyz' },
  { enabled: useNumbers.value, chars: '0123456789' },
  { enabled: useSymbols.value, chars: '!@#$%^&*()-_=+[]{};:,.?' },
].filter(set => set.enabled).map(set => set.chars));

function randomInt(max: number) {
  const value = new Uint32Array(1);
  crypto.getRandomValues(value);
  return value[0] % max;
}

function generate() {
  const allChars = sets.value.join('');
  if (!allChars) {
    password.value = '';
    return;
  }

  const chars = sets.value.map(set => set[randomInt(set.length)]);
  while (chars.length < length.value) {
    chars.push(allChars[randomInt(allChars.length)]);
  }

  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  password.value = chars.slice(0, Math.max(4, Math.min(128, length.value))).join('');
}

async function copyPassword() {
  await navigator.clipboard.writeText(password.value);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
}

onMounted(generate);
</script>

<template>
  <div class="password-tool-page">
    <div class="password-tool-card">
      <div class="password-tool-heading">
        <span class="password-tool-badge">Password generator</span>
        <h2>Generate a secure password</h2>
      </div>

      <div class="password-output">
        <code>{{ password || 'Select at least one character set' }}</code>
        <button type="button" class="password-button" :disabled="!password" @click="copyPassword">
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </div>

      <div class="password-options">
        <div class="length-control" :style="{ '--length-progress': `${((length - 4) / 124) * 100}%` }">
          <div class="length-heading">
            <span>Length</span>
            <output>{{ length }} characters</output>
          </div>
          <input
            v-model.number="length"
            class="length-slider"
            type="range"
            min="4"
            max="128"
            aria-label="Password length"
            @input="generate"
          >
          <div class="length-scale">
            <span>4</span>
            <span>32</span>
            <span>64</span>
            <span>96</span>
            <span>128</span>
          </div>
        </div>
        <label><input v-model="useUpper" type="checkbox" @change="generate"> Uppercase</label>
        <label><input v-model="useLower" type="checkbox" @change="generate"> Lowercase</label>
        <label><input v-model="useNumbers" type="checkbox" @change="generate"> Numbers</label>
        <label><input v-model="useSymbols" type="checkbox" @change="generate"> Symbols</label>
      </div>

      <button type="button" class="password-generate" @click="generate">
        Generate new password
      </button>
    </div>
  </div>
</template>

<style scoped lang="less">
.password-tool-page { display: flex; justify-content: center; padding: 8px 0 40px; }
.password-tool-card { width: 100%; max-width: 680px; padding: 28px; border: 1px solid var(--app-border); border-radius: 16px; background: var(--app-surface); box-shadow: var(--app-shadow-sm); }
.password-tool-heading { margin-bottom: 22px; }
.password-tool-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.password-tool-card h2 { margin: 12px 0 0; color: var(--app-text); font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
.password-output { display: flex; align-items: center; gap: 12px; padding: 16px; border: 1px solid var(--app-border); border-radius: 12px; background: var(--app-surface-2); code { flex: 1; min-width: 0; color: var(--app-text); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 15px; overflow-wrap: anywhere; } }
.password-button, .password-generate { border: 1px solid var(--app-border); border-radius: 9px; background: var(--app-surface); color: var(--app-text); cursor: pointer; font-size: 12px; font-weight: 600; &:hover { border-color: var(--app-primary); color: var(--app-primary); } &:disabled { cursor: not-allowed; opacity: .5; } }
.password-button { padding: 8px 12px; }
.password-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin: 22px 0; label { display: flex; align-items: center; gap: 8px; color: var(--app-text-muted); font-size: 13px; } }
.length-control { grid-column: 1 / -1; display: grid; gap: 9px; padding: 14px 16px; border: 1px solid var(--app-border); border-radius: 12px; background: var(--app-surface-2); }
.length-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; color: var(--app-text-muted); font-size: 12px; font-weight: 650; output { padding: 4px 9px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 11px; font-weight: 750; } }
.length-slider { width: 100%; height: 6px; appearance: none; border-radius: 999px; background: linear-gradient(90deg, var(--app-primary) var(--length-progress), var(--app-border) var(--length-progress)); outline: none; cursor: pointer; &::-webkit-slider-thumb { width: 18px; height: 18px; appearance: none; border: 3px solid var(--app-surface); border-radius: 50%; background: var(--app-primary); box-shadow: 0 2px 8px rgba(79, 70, 229, .35); cursor: grab; } &::-moz-range-thumb { width: 12px; height: 12px; border: 3px solid var(--app-surface); border-radius: 50%; background: var(--app-primary); box-shadow: 0 2px 8px rgba(79, 70, 229, .35); cursor: grab; } &:focus-visible { box-shadow: 0 0 0 3px var(--app-primary-soft); } }
.length-scale { display: flex; justify-content: space-between; color: var(--app-text-muted); font-size: 10px; opacity: .8; }
.password-generate { width: 100%; padding: 11px; border-color: transparent; background: var(--app-primary); color: #fff; }
@media (max-width: 640px) { .password-tool-card { padding: 20px; } .password-options { grid-template-columns: 1fr; } }
</style>
