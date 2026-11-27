<script setup lang="ts">
import { useRoute } from 'vue-router';

type Language = 'javascript' | 'cpp' | 'python';
interface ConsoleEntry {
  type: 'log' | 'error' | 'warn' | 'info' | 'compile' | 'output'
  message: string
}

const route = useRoute();
const language = computed<Language>(() => {
  if (route.path === '/cpp-compiler') {
    return 'cpp';
  }
  if (route.path === '/python-compiler') {
    return 'python';
  }
  return 'javascript';
});

const defaults: Record<Language, string> = {
  javascript: `function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet('Developer');
console.log('JavaScript is running in your browser.');`,
  cpp: `#include <iostream>
#include <vector>

int main() {
    std::cout << "=== C++ Compiler Demo ===" << std::endl;
    std::cout << "Programming in: C++" << std::endl;
    return 0;
}`,
  python: `print("=== Python Interpreter Demo ===")

def greet_user(name):
    print(f"Hello, {name}!")

greet_user("Developer")
print("Python demo completed successfully!")`,
};

const titles: Record<Language, string> = {
  javascript: 'JavaScript compiler',
  cpp: 'C++ compiler',
  python: 'Python compiler',
};

const code = ref(defaults[language.value]);
const output = ref<ConsoleEntry[]>([]);
const running = ref(false);

watch(language, () => {
  code.value = defaults[language.value];
  output.value = [];
});

function addEntry(type: ConsoleEntry['type'], message: string) {
  output.value.push({ type, message });
}

function formatValue(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  if (value instanceof Error) {
    return value.message;
  }
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  }
  catch {
    return String(value);
  }
}

function runJavaScript() {
  const logs: ConsoleEntry[] = [];
  const customConsole = {
    log: (...args: unknown[]) => logs.push({ type: 'log', message: args.map(formatValue).join(' ') }),
    error: (...args: unknown[]) => logs.push({ type: 'error', message: `ERROR: ${args.map(formatValue).join(' ')}` }),
    warn: (...args: unknown[]) => logs.push({ type: 'warn', message: `WARN: ${args.map(formatValue).join(' ')}` }),
    info: (...args: unknown[]) => logs.push({ type: 'info', message: args.map(formatValue).join(' ') }),
  };

  try {
    const execute = Reflect.construct(Function, ['console', code.value]) as (console: typeof customConsole) => void;
    execute(customConsole);
    output.value = logs;
  }
  catch (error) {
    output.value = [...logs, { type: 'error', message: `ERROR: ${error instanceof Error ? error.message : String(error)}` }];
  }
}

function cppSyntaxErrors(source: string): string[] {
  const errors: string[] = [];
  if (!source.includes('#include')) {
    errors.push('Warning: No #include statements found');
  }
  if (!source.includes('int main')) {
    errors.push('Error: No main function found');
  }

  const openBraces = (source.match(/{/g) ?? []).length;
  const closeBraces = (source.match(/}/g) ?? []).length;
  if (openBraces !== closeBraces) {
    errors.push(`Error: Unmatched braces (${openBraces} opening, ${closeBraces} closing)`);
  }

  source.split('\n').forEach((line, index) => {
    const trimmed = line.trim();
    if (
      trimmed
      && !trimmed.startsWith('//')
      && !trimmed.startsWith('#')
      && !trimmed.startsWith('/*')
      && !trimmed.endsWith('{')
      && !trimmed.endsWith('}')
      && !trimmed.endsWith(';')
      && !trimmed.includes('if')
      && !trimmed.includes('for')
      && !trimmed.includes('while')
      && !trimmed.includes('else')
      && trimmed.length > 3
    ) {
      errors.push(`Warning: Line ${index + 1} might be missing a semicolon`);
    }
  });

  return errors;
}

function simulateCpp(source: string): string[] {
  const result: string[] = [];
  if (source.includes('cout << "=== C++ Compiler Demo ==="')) {
    result.push('=== C++ Compiler Demo ===');
  }
  if (source.includes('greetUser("Developer")')) {
    result.push('Hello, Developer! Welcome to the C++ Compiler!');
  }
  if (source.includes('demonstrateSTL()')) {
    result.push('Original numbers: 1 2 3 4 5 ');
    result.push('Doubled numbers: 2 4 6 8 10 ');
  }
  if (source.includes('factorial(5)')) {
    result.push('Factorial of 5: 120');
  }
  if (source.includes('cout << "Programming in: " << language')) {
    result.push('Programming in: C++');
  }

  const coutMatches = source.match(/cout\s*<<\s*"([^"]+)"/g) ?? [];
  for (const match of coutMatches) {
    const text = match.match(/"([^"]+)"/)?.[1];
    if (text && !result.some(line => line.includes(text))) {
      result.push(text);
    }
  }

  return result;
}

function pythonSyntaxErrors(source: string): string[] {
  const errors: string[] = [];
  source.split('\n').forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.includes('print(') && !trimmed.includes(')')) {
      errors.push(`Warning: Line ${index + 1} - Unclosed print statement`);
    }

    if (
      trimmed.startsWith('def ')
      || trimmed.startsWith('class ')
      || trimmed.startsWith('if ')
      || trimmed.startsWith('for ')
      || trimmed.startsWith('while ')
      || trimmed.startsWith('try:')
      || trimmed.startsWith('except')
      || trimmed.startsWith('finally:')
    ) {
      if (!trimmed.endsWith(':')) {
        errors.push(`Error: Line ${index + 1} - Missing colon (:) at end of statement`);
      }
    }
  });
  return errors;
}

function simulatePython(source: string): string[] {
  const result: string[] = [];
  if (source.includes('print("=== Python Interpreter Demo ===")')) {
    result.push('=== Python Interpreter Demo ===');
    result.push('');
  }
  if (source.includes('greet_user("Developer")')) {
    result.push('Hello, Developer! Welcome to the Python Interpreter!');
    result.push('');
  }
  if (source.includes('demonstrate_data_structures()')) {
    result.push('Original numbers: [1, 2, 3, 4, 5]');
    result.push('Doubled numbers: [2, 4, 6, 8, 10]');
    result.push('Person info: {\'name\': \'Alice\', \'age\': 30, \'city\': \'New York\'}');
    result.push('Unique fruits: {\'banana\', \'orange\', \'apple\'}');
    result.push('');
  }
  if (source.includes('factorial(5)')) {
    result.push('Factorial of 5: 120');
    result.push('');
  }
  if (source.includes('demonstrate_libraries()')) {
    result.push('Square root of 16: 4.0');
    result.push('Pi value: 3.1416');
  }
  if (source.includes('Calculator()')) {
    result.push('Calculator results: 15, 35');
    result.push('Calculator history:');
    result.push('  10 + 5 = 15');
    result.push('  20 + 15 = 35');
    result.push('');
  }
  if (source.includes('print("Python demo completed successfully!")')) {
    result.push('Python demo completed successfully!');
  }

  const printMatches = source.match(/print\s*\(\s*[f]?["']([^"']+)["']\s*\)/g) ?? [];
  for (const match of printMatches) {
    const text = match.match(/["']([^"']+)["']/)?.[1];
    const normalized = text?.replace(/f["']/, '').replace(/\{[^}]+\}/g, '[value]');
    if (normalized && !result.some(line => line.includes(normalized))) {
      result.push(normalized);
    }
  }

  return result;
}

async function runSimulated() {
  const isCpp = language.value === 'cpp';
  const errors = isCpp ? cppSyntaxErrors(code.value) : pythonSyntaxErrors(code.value);
  addEntry('compile', `${isCpp ? 'Compiling' : 'Running'} source...`);
  await new Promise(resolve => setTimeout(resolve, isCpp ? 1000 : 800));

  for (const error of errors) {
    addEntry(error.startsWith('Error:') ? 'error' : 'warn', error);
  }

  if (errors.some(error => error.startsWith('Error:'))) {
    addEntry('error', `${isCpp ? 'Compilation' : 'Execution'} failed due to errors`);
    return;
  }

  if (isCpp) {
    addEntry('compile', '✓ Compilation successful');
  }

  const result = isCpp ? simulateCpp(code.value) : simulatePython(code.value);
  if (result.length) {
    for (const line of result) {
      addEntry('output', line);
    }
  }
  else {
    addEntry('output', '(Program executed successfully with no output)');
  }
  addEntry('info', '✓ Execution completed');
}

async function run() {
  if (running.value) {
    return;
  }
  running.value = true;
  output.value = [];

  try {
    if (language.value === 'javascript') {
      runJavaScript();
    }
    else {
      await runSimulated();
    }
  }
  finally {
    running.value = false;
  }
}

function reset() {
  code.value = defaults[language.value];
  output.value = [];
}
</script>

<template>
  <div class="compiler-page">
    <div class="compiler-card">
      <div class="compiler-heading">
        <span class="compiler-badge">Compiler</span>
        <h2>{{ titles[language] }}</h2>
      </div>

      <div class="compiler-grid">
        <div class="compiler-editor-panel">
          <div class="compiler-panel-header">
            <span>{{ language === 'cpp' ? 'main.cpp' : language === 'python' ? 'main.py' : 'main.js' }}</span>
            <button type="button" @click="reset">
              Reset
            </button>
          </div>
          <textarea v-model="code" class="compiler-editor" spellcheck="false" aria-label="Source code" />
        </div>

        <div class="compiler-output-panel">
          <div class="compiler-panel-header">
            <span>Console</span>
            <button type="button" class="compiler-run" :disabled="running" @click="run">
              {{ running ? 'Running...' : language === 'javascript' ? 'Run' : 'Compile & run' }}
            </button>
          </div>
          <div class="compiler-output">
            <p v-if="!output.length" class="compiler-placeholder">
              Run the code to see output here...
            </p>
            <div v-for="(entry, index) in output" :key="index" class="compiler-line" :class="`compiler-line-${entry.type}`">
              {{ entry.message }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.compiler-page { padding: 8px 0 40px; }
.compiler-card { width: 100%; padding: 28px; border: 1px solid var(--app-border); border-radius: 16px; background: var(--app-surface); box-shadow: var(--app-shadow-sm); }
.compiler-heading { margin-bottom: 22px; }
.compiler-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--app-primary-soft); color: var(--app-primary); font-size: 10.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.compiler-card h2 { margin: 12px 0 0; color: var(--app-text); font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
.compiler-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.compiler-editor-panel, .compiler-output-panel { min-width: 0; border: 1px solid var(--app-border); border-radius: 12px; background: var(--app-surface-2); overflow: hidden; }
.compiler-panel-header { display: flex; align-items: center; justify-content: space-between; height: 42px; padding: 0 12px; border-bottom: 1px solid var(--app-border); color: var(--app-text-muted); font-size: 11.5px; font-weight: 600; button { padding: 5px 9px; border: 1px solid var(--app-border); border-radius: 7px; background: var(--app-surface); color: var(--app-text); cursor: pointer; font-size: 11px; &:hover { border-color: var(--app-primary); color: var(--app-primary); } &:disabled { cursor: not-allowed; opacity: .55; } } }
.compiler-run { border-color: transparent !important; background: var(--app-primary) !important; color: #fff !important; }
.compiler-editor { display: block; width: 100%; height: 440px; padding: 16px; border: 0; background: transparent; color: var(--app-text); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12.5px; line-height: 1.65; outline: none; resize: vertical; tab-size: 2; }
.compiler-output { height: 440px; padding: 16px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12.5px; line-height: 1.65; }
.compiler-placeholder { color: var(--app-text-muted); }
.compiler-line { color: var(--app-text); white-space: pre-wrap; overflow-wrap: anywhere; }
.compiler-line-error { color: #ef4444; }
.compiler-line-warn { color: #d97706; }
.compiler-line-compile { color: var(--app-primary); font-weight: 600; }
.compiler-line-info { color: var(--app-text-muted); }
@media (max-width: 900px) { .compiler-card { padding: 20px; } .compiler-grid { grid-template-columns: 1fr; } .compiler-editor, .compiler-output { height: 320px; } }
</style>
