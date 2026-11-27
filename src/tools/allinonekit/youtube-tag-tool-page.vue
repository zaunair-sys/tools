<script setup lang="ts">
const topic = ref('web development tutorials');
const count = ref(20);
const copied = ref(false);

const tags = computed(() => {
  const words = topic.value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (!words.length) {
    return [];
  }

  const prefixes = ['best', 'learn', 'free', 'modern', 'simple', 'advanced'];
  const suffixes = ['tips', 'guide', 'tutorial', 'examples', 'for beginners', '2026'];
  const result = new Set<string>([topic.value.trim(), ...words]);

  for (const word of words) {
    for (const prefix of prefixes) {
      result.add(`${prefix} ${word}`);
    }
    for (const suffix of suffixes) {
      result.add(`${word} ${suffix}`);
    }
    for (const other of words) {
      if (other !== word) {
        result.add(`${word} ${other}`);
      }
    }
  }

  return [...result].slice(0, Math.max(1, Math.min(100, count.value)));
});

const output = computed(() => tags.value.join(', '));

async function copyTags() {
  await navigator.clipboard.writeText(output.value);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
}
</script>

<template>
  <div class="seo-tool-page">
    <div class="seo-tool-card">
      <div class="seo-tool-heading">
        <span class="seo-tool-badge">SEO Tools</span>
        <h2>YouTube tag generator</h2>
      </div>

      <div class="seo-fields">
        <label>
          <span>Video topic</span>
          <input v-model="topic" type="text" placeholder="e.g. web development tutorials">
        </label>
        <label>
          <span>Number of tags</span>
          <input v-model.number="count" type="number" min="1" max="100">
        </label>
      </div>

      <div class="seo-output-header">
        <span>{{ tags.length }} tags</span>
        <button type="button" @click="copyTags">
          {{ copied ? 'Copied' : 'Copy tags' }}
        </button>
      </div>

      <div class="seo-tags">
        <span v-for="tag in tags" :key="tag" class="seo-tag">{{ tag }}</span>
      </div>

      <textarea class="seo-raw" readonly :value="output" rows="4" />
    </div>
  </div>
</template>

<style scoped lang="less">
.seo-tool-page { display: flex; justify-content: center; padding: 8px 0 40px; }
.seo-tool-card { width: 100%; max-width: 760px; padding: 28px; border: 1px solid var(--app-border); border-radius: 16px; background: var(--app-surface); box-shadow: var(--app-shadow-sm); }
.seo-tool-heading { margin-bottom: 22px; }
.seo-tool-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.seo-tool-card h2 { margin: 12px 0 0; color: var(--app-text); font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
.seo-fields { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; label { display: flex; flex-direction: column; gap: 7px; span { color: var(--app-text-muted); font-size: 12px; font-weight: 600; } } input { height: 42px; padding: 0 12px; border: 1px solid var(--app-border); border-radius: 10px; background: var(--app-surface-2); color: var(--app-text); font: inherit; font-size: 14px; outline: none; &:focus { border-color: var(--app-primary); } } }
.seo-output-header { display: flex; align-items: center; justify-content: space-between; margin: 22px 0 10px; color: var(--app-text-muted); font-size: 12px; button { padding: 7px 12px; border: 1px solid var(--app-border); border-radius: 8px; background: var(--app-surface); color: var(--app-text); cursor: pointer; font-size: 12px; font-weight: 600; &:hover { border-color: var(--app-primary); color: var(--app-primary); } } }
.seo-tags { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; padding: 14px; border: 1px solid var(--app-border); border-radius: 12px; background: var(--app-surface-2); }
.seo-tag { padding: 5px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 11.5px; font-weight: 600; }
.seo-raw { width: 100%; margin-top: 14px; padding: 12px; border: 1px solid var(--app-border); border-radius: 10px; background: var(--app-surface-2); color: var(--app-text-muted); font: inherit; font-size: 12px; resize: vertical; }
@media (max-width: 640px) { .seo-tool-card { padding: 20px; } .seo-fields { grid-template-columns: 1fr; } }
</style>
