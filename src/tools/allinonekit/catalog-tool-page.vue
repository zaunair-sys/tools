<script setup lang="ts">
import { useRoute } from 'vue-router';
import { allinonekitCatalogByPath } from './catalog';

const route = useRoute();
const entry = computed(() => allinonekitCatalogByPath.get(route.path));
</script>

<template>
  <div class="catalog-tool-page">
    <div v-if="entry" class="catalog-tool-card">
      <div class="catalog-tool-preview">
        <div class="catalog-tool-icon">
          <icon-mdi-puzzle />
        </div>
        <span class="catalog-tool-status">
          <i />
          Catalog entry
        </span>
      </div>

      <div class="catalog-tool-copy">
        <span class="catalog-tool-kicker">Imported tool</span>
        <h2>{{ entry.label }}</h2>
        <p class="catalog-tool-description">
          {{ entry.description }}
        </p>
      </div>

      <dl class="catalog-tool-meta">
        <div>
          <dt>Category</dt>
          <dd>{{ entry.category }}</dd>
        </div>
        <div>
          <dt>Source path</dt>
          <dd><code>{{ entry.href }}</code></dd>
        </div>
      </dl>

      <div class="catalog-tool-note">
        <icon-mdi-information-outline />
        <p>This tool is part of the imported catalog. Its original implementation is not bundled in this workspace yet.</p>
      </div>

      <router-link class="catalog-tool-link" to="/">
        Browse all tools
        <icon-mdi-arrow-right />
      </router-link>
    </div>

    <div v-else class="catalog-tool-card">
      <h2>Catalog tool not found</h2>
      <router-link class="catalog-tool-link" to="/">
        Back to tools
      </router-link>
    </div>
  </div>
</template>

<style scoped lang="less">
.catalog-tool-page {
  display: flex;
  justify-content: center;
  padding: 12px 0 40px;
}

.catalog-tool-card {
  width: 100%;
  max-width: 720px;
  padding: 28px;
  border: 1px solid var(--app-border);
  border-radius: 18px;
  background:
    linear-gradient(135deg, var(--app-primary-soft) 0%, transparent 42%),
    var(--app-surface);
  box-shadow: var(--app-shadow-sm);
}

.catalog-tool-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.catalog-tool-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 1px solid color-mix(in srgb, var(--app-primary) 30%, transparent);
  border-radius: 16px;
  background: var(--app-surface);
  color: var(--app-primary);
  font-size: 26px;
  box-shadow: var(--app-shadow-sm);
}

.catalog-tool-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border: 1px solid var(--app-border);
  border-radius: 999px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--app-primary);
    box-shadow: 0 0 0 4px var(--app-primary-soft);
  }
}

.catalog-tool-kicker {
  display: block;
  margin-bottom: 8px;
  color: var(--app-primary);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.catalog-tool-card h2 {
  margin: 0 0 10px;
  color: var(--app-text);
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.035em;
}

.catalog-tool-description {
  margin: 0;
  color: var(--app-text-muted);
  font-size: 14px;
  line-height: 1.7;
}

.catalog-tool-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 26px 0;

  div {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px;
    border: 1px solid var(--app-border);
    border-radius: 12px;
    background: var(--app-surface-2);
  }

  dt {
    color: var(--app-text-muted);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  dd {
    margin: 0;
    color: var(--app-text);
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 12px;
  }
}

.catalog-tool-note {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 24px;
  padding: 13px 15px;
  border-radius: 12px;
  background: var(--app-primary-soft);
  color: var(--app-text-muted);

  svg {
    flex: none;
    margin-top: 2px;
    color: var(--app-primary);
    font-size: 18px;
  }

  p {
    margin: 0;
    font-size: 12.5px;
    line-height: 1.6;
  }
}

.catalog-tool-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  background-color: var(--app-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 650;
  text-decoration: none;

  > svg {
    font-size: 16px;
  }

  &:hover {
    filter: brightness(1.05);
  }
}

@media (max-width: 560px) {
  .catalog-tool-card {
    padding: 20px;
  }

  .catalog-tool-meta {
    grid-template-columns: 1fr;
  }
}
</style>
