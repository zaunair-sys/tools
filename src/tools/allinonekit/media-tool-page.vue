<script setup lang="ts">
import { onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';

type MediaKind = 'audio' | 'image' | 'video' | 'frame';

interface MediaConfig {
  title: string
  eyebrow: string
  description: string
  accept: string
  kind: MediaKind
  formats: string[]
  action: string
  support: string
}

const imageFormats = ['png', 'jpeg', 'webp', 'gif', 'bmp', 'avif', 'svg', 'ico', 'tiff'];
const audioFormats = ['mp3', 'wav', 'm4a', 'aac', 'flac', 'ogg', 'opus', 'webm', 'aiff', 'wma'];
const videoFormats = ['mp4', 'webm', 'mov', 'avi', 'mkv', 'ogv', 'm4v', 'wmv', 'flv', 'mpeg'];

const configs: Record<string, MediaConfig> = {
  '/audio-converter': {
    title: 'Audio converter',
    eyebrow: 'Sound lab',
    description: 'Prepare an audio clip, choose a container, and export a browser-friendly version.',
    accept: 'audio/*',
    kind: 'audio',
    formats: audioFormats,
    action: 'Convert audio',
    support: 'Uses MediaRecorder and the formats supported by your browser.',
  },
  '/image-converter': {
    title: 'Image converter',
    eyebrow: 'Image studio',
    description: 'Convert images with a clean canvas pipeline and tune quality before export.',
    accept: 'image/*',
    kind: 'image',
    formats: imageFormats,
    action: 'Convert image',
    support: 'Images are processed locally; unsupported encoders fall back to PNG.',
  },
  '/video-converter': {
    title: 'Video converter',
    eyebrow: 'Motion desk',
    description: 'Re-encode video clips directly in the browser with a real-time capture pipeline.',
    accept: 'video/*',
    kind: 'video',
    formats: videoFormats,
    action: 'Convert video',
    support: 'Conversion runs at playback speed and depends on browser codec support.',
  },
  '/video-to-image-converter': {
    title: 'Video to image',
    eyebrow: 'Frame studio',
    description: 'Jump to a moment in your video and export that frame as a polished image.',
    accept: 'video/*',
    kind: 'frame',
    formats: imageFormats,
    action: 'Capture frame',
    support: 'Frame extraction is rendered locally; unsupported encoders fall back to PNG.',
  },
};

const formatNotes: Record<string, { label: string; note: string }> = {
  png: { label: 'Lossless', note: 'Crisp detail' },
  jpeg: { label: 'Compact', note: 'Best for photos' },
  webp: { label: 'Modern', note: 'Small + sharp' },
  gif: { label: 'Animated', note: 'Classic loops' },
  bmp: { label: 'Bitmap', note: 'Uncompressed' },
  avif: { label: 'Next gen', note: 'High efficiency' },
  svg: { label: 'Vector', note: 'Scalable art' },
  ico: { label: 'Icon', note: 'Favicon ready' },
  tiff: { label: 'Print', note: 'Archive quality' },
  mp3: { label: 'Universal', note: 'Most devices' },
  wav: { label: 'Lossless', note: 'Studio quality' },
  m4a: { label: 'Apple', note: 'iTunes ready' },
  aac: { label: 'Efficient', note: 'Streaming audio' },
  flac: { label: 'Lossless', note: 'Compact audio' },
  ogg: { label: 'Open source', note: 'Lightweight' },
  opus: { label: 'Low latency', note: 'Voice + music' },
  webm: { label: 'Open web', note: 'Browser native' },
  aiff: { label: 'Apple audio', note: 'High fidelity' },
  wma: { label: 'Windows', note: 'Legacy audio' },
  mov: { label: 'QuickTime', note: 'Apple video' },
  avi: { label: 'Classic', note: 'Wide legacy' },
  mkv: { label: 'Matroska', note: 'Feature rich' },
  ogv: { label: 'Open video', note: 'Ogg container' },
  m4v: { label: 'iTunes video', note: 'Apple device ready' },
  wmv: { label: 'Windows', note: 'Legacy video' },
  flv: { label: 'Flash', note: 'Older web' },
  mpeg: { label: 'MPEG', note: 'Legacy format' },
};

const formatLabels: Record<string, string> = {
  jpeg: 'JPG',
  tiff: 'TIFF',
  aiff: 'AIFF',
  m4a: 'M4A',
  m4v: 'M4V',
  ogv: 'OGV',
};

const formatAliases: Record<string, string[]> = {
  jpeg: ['jpg', 'jpeg', 'jpe'],
  tiff: ['tif', 'tiff'],
  wav: ['wav', 'wave'],
  m4a: ['m4a', 'mp4a'],
  aiff: ['aif', 'aiff'],
  ogg: ['ogg', 'oga'],
  mov: ['mov', 'qt'],
  wmv: ['wmv', 'asf'],
};

const imageMimeTypes: Record<string, string> = {
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  tiff: 'image/tiff',
};

const mediaMimeTypes: Record<string, string> = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  flac: 'audio/flac',
  ogg: 'audio/ogg',
  opus: 'audio/opus',
  aiff: 'audio/aiff',
  wma: 'audio/x-ms-wma',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  avi: 'video/x-msvideo',
  mkv: 'video/x-matroska',
  ogv: 'video/ogg',
  m4v: 'video/mp4',
  wmv: 'video/x-ms-wmv',
  flv: 'video/x-flv',
  mpeg: 'video/mpeg',
};

const route = useRoute();
const mode = computed(() => route.path);
const config = computed(() => configs[mode.value] ?? configs['/image-converter']);
const kind = computed(() => config.value.kind);

const file = ref<File | null>(null);
const sourceUrl = ref('');
const outputUrl = ref('');
const outputName = ref('');
const outputFormat = ref('png');
const imageQuality = ref(92);
const videoBitrate = ref(4);
const seconds = ref(1);
const duration = ref(0);
const dimensions = ref({ width: 0, height: 0 });
const busy = ref(false);
const dragging = ref(false);
const error = ref('');

let outputObjectUrl = '';

const fileSize = computed(() => (file.value ? formatBytes(file.value.size) : ''));
const fileType = computed(() => file.value?.type || 'Unknown type');
const sourceFormat = computed(() => {
  const fromName = file.value?.name.match(/\.([^.]+)$/)?.[1];
  const fromMime = file.value?.type.split('/')[1]?.split(';')[0];
  return canonicalFormat(fromName || fromMime || '', kind.value);
});
const availableFormats = computed(() => config.value.formats.filter(format => format !== sourceFormat.value));
const stage = computed(() => (outputUrl.value ? 3 : file.value ? 2 : 1));
const resolution = computed(() => dimensions.value.width && dimensions.value.height ? `${dimensions.value.width} × ${dimensions.value.height}` : '');

watch(mode, () => {
  clearFile();
  outputFormat.value = config.value.formats[0] ?? '';
  imageQuality.value = 92;
  videoBitrate.value = 4;
  seconds.value = 1;
  duration.value = 0;
  error.value = '';
}, { immediate: true });

onBeforeUnmount(() => {
  revokeSourceUrl();
  revokeOutputUrl();
});

function canonicalFormat(value: string, mediaKind = kind.value) {
  const normalized = value.toLowerCase().replace(/^\./, '');

  if (mediaKind === 'audio' && normalized === 'mp4') {
    return 'm4a';
  }
  if (mediaKind === 'audio' && ['mpeg', 'mpg'].includes(normalized)) {
    return 'mp3';
  }
  if (mediaKind === 'video' && normalized === 'ogg') {
    return 'ogv';
  }

  const canonical = Object.entries(formatAliases).find(([, aliases]) => aliases.includes(normalized))?.[0];
  return canonical ?? normalized;
}

function ensureOutputFormat() {
  if (!availableFormats.value.includes(outputFormat.value)) {
    outputFormat.value = availableFormats.value[0] ?? config.value.formats[0] ?? '';
  }
}

function formatBytes(bytes: number) {
  if (!bytes) {
    return '0 B';
  }

  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function formatDuration(value: number) {
  if (!Number.isFinite(value) || value < 0) {
    return '0:00';
  }

  const minutes = Math.floor(value / 60);
  const remainder = Math.floor(value % 60);
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

function revokeSourceUrl() {
  if (sourceUrl.value) {
    URL.revokeObjectURL(sourceUrl.value);
    sourceUrl.value = '';
  }
}

function revokeOutputUrl() {
  if (outputObjectUrl) {
    URL.revokeObjectURL(outputObjectUrl);
    outputObjectUrl = '';
  }
}

function resetOutput() {
  revokeOutputUrl();
  outputUrl.value = '';
  outputName.value = '';
}

function clearFile() {
  revokeSourceUrl();
  resetOutput();
  file.value = null;
  duration.value = 0;
  dimensions.value = { width: 0, height: 0 };
  dragging.value = false;
  error.value = '';
}

function loadSourceMeta() {
  const url = sourceUrl.value;

  if (!url) {
    return;
  }

  if (kind.value === 'image') {
    const image = new Image();
    image.onload = () => {
      if (sourceUrl.value === url) {
        dimensions.value = { width: image.naturalWidth, height: image.naturalHeight };
      }
    };
    image.src = url;
    return;
  }

  const media = document.createElement(kind.value === 'audio' ? 'audio' : 'video') as HTMLMediaElement;
  media.preload = 'metadata';
  media.muted = true;
  media.onloadedmetadata = () => {
    if (sourceUrl.value !== url) {
      return;
    }

    duration.value = media.duration || 0;
    if (kind.value !== 'audio') {
      const video = media as HTMLVideoElement;
      dimensions.value = { width: video.videoWidth, height: video.videoHeight };
    }
  };
  media.src = url;
}

function setFile(nextFile?: File) {
  if (!nextFile) {
    return;
  }

  clearFile();
  file.value = nextFile;
  sourceUrl.value = URL.createObjectURL(nextFile);
  ensureOutputFormat();
  loadSourceMeta();
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  setFile(input.files?.[0]);
  input.value = '';
}

function onDrop(event: DragEvent) {
  dragging.value = false;
  setFile(event.dataTransfer?.files?.[0]);
}

function downloadUrl(url: string, name: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
}

function resolvedImageMimeType() {
  const requested = imageMimeTypes[outputFormat.value] ?? `image/${outputFormat.value}`;
  const probe = document.createElement('canvas').toDataURL(requested, 0.8);
  return probe.startsWith(`data:${requested};`) ? requested : 'image/png';
}

function extensionForMime(mimeType: string) {
  const subtype = mimeType.split(';')[0].split('/')[1] ?? 'png';

  if (subtype === 'jpeg') {
    return 'jpg';
  }
  if (subtype === 'mpeg') {
    return kind.value === 'video' ? 'mpeg' : 'mp3';
  }
  if (subtype === 'mp4') {
    return kind.value === 'audio' ? 'm4a' : 'mp4';
  }
  if (subtype === 'ogg') {
    return kind.value === 'audio' ? 'ogg' : 'ogv';
  }
  if (subtype === 'svg+xml') {
    return 'svg';
  }
  if (subtype === 'x-icon') {
    return 'ico';
  }
  if (subtype === 'x-ms-wma') {
    return 'wma';
  }
  if (subtype === 'x-ms-wmv') {
    return 'wmv';
  }
  if (subtype === 'x-msvideo') {
    return 'avi';
  }
  if (subtype === 'x-matroska') {
    return 'mkv';
  }
  if (subtype === 'quicktime') {
    return 'mov';
  }

  return subtype;
}

async function convertImage() {
  const image = new Image();
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error('Could not load the image.'));
    image.src = sourceUrl.value;
  });

  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext('2d')?.drawImage(image, 0, 0);
  const mimeType = resolvedImageMimeType();
  outputUrl.value = canvas.toDataURL(mimeType, imageQuality.value / 100);
  outputName.value = `converted.${extensionForMime(mimeType)}`;
}

async function captureVideoFrame() {
  const video = document.createElement('video');
  video.preload = 'metadata';
  video.muted = true;

  await new Promise<void>((resolve, reject) => {
    video.onloadedmetadata = () => resolve();
    video.onerror = () => reject(new Error('Could not load the video.'));
    video.src = sourceUrl.value;
  });

  seconds.value = Math.min(Math.max(0, seconds.value), video.duration || 0);
  video.currentTime = seconds.value;
  await new Promise<void>((resolve) => {
    video.onseeked = () => resolve();
  });

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
  const mimeType = resolvedImageMimeType();
  outputUrl.value = canvas.toDataURL(mimeType, imageQuality.value / 100);
  outputName.value = `frame.${extensionForMime(mimeType)}`;
}

async function convertMedia() {
  if (typeof MediaRecorder === 'undefined') {
    throw new TypeError('MediaRecorder is not supported in this browser.');
  }

  const media = document.createElement(kind.value === 'audio' ? 'audio' : 'video') as HTMLMediaElement & { captureStream: () => MediaStream };
  media.src = sourceUrl.value;
  media.controls = false;
  media.muted = true;

  await new Promise<void>((resolve, reject) => {
    media.onloadedmetadata = () => resolve();
    media.onerror = () => reject(new Error('Could not load the media file.'));
  });

  const requestedType = outputFormat.value === 'webm'
    ? `${kind.value}/webm`
    : mediaMimeTypes[outputFormat.value] ?? `${kind.value}/${outputFormat.value}`;
  const fallbackTypes = kind.value === 'audio'
    ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg']
    : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const mimeType = [requestedType, ...fallbackTypes].find(type => MediaRecorder.isTypeSupported(type)) ?? '';
  const recorderOptions: MediaRecorderOptions = {
    bitsPerSecond: Math.round(videoBitrate.value * 1_000_000),
  };

  if (mimeType) {
    recorderOptions.mimeType = mimeType;
  }

  const recorder = new MediaRecorder(media.captureStream(), recorderOptions);
  const chunks: BlobPart[] = [];

  recorder.ondataavailable = (event) => {
    if (event.data.size) {
      chunks.push(event.data);
    }
  };

  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType || file.value?.type || 'application/octet-stream' });
      revokeOutputUrl();
      outputObjectUrl = URL.createObjectURL(blob);
      outputUrl.value = outputObjectUrl;
      outputName.value = `converted.${extensionForMime(mimeType || file.value?.type || '')}`;
      resolve();
    };
  });

  recorder.start();
  await media.play();
  await new Promise<void>((resolve) => {
    media.onended = () => resolve();
  });
  recorder.stop();
  await stopped;
}

async function convert() {
  if (!file.value || !sourceUrl.value) {
    return;
  }

  busy.value = true;
  error.value = '';
  resetOutput();

  try {
    if (kind.value === 'image') {
      await convertImage();
    }
    else if (kind.value === 'frame') {
      await captureVideoFrame();
    }
    else {
      await convertMedia();
    }
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Conversion failed.';
  }
  finally {
    busy.value = false;
  }
}
</script>

<template>
  <div class="media-tool-page">
    <div class="media-tool-card" :data-mode="mode">
      <div class="studio-aurora" />

      <div class="studio-head">
        <div class="studio-heading">
          <div class="studio-icon">
            <icon-mdi-image-outline v-if="kind === 'image'" />
            <icon-mdi-music-note-outline v-else-if="kind === 'audio'" />
            <icon-mdi-video-outline v-else-if="kind === 'video'" />
            <icon-mdi-file-video-outline v-else />
          </div>
          <div>
            <span class="studio-eyebrow">{{ config.eyebrow }}</span>
            <h2>{{ config.title }}</h2>
            <p>{{ config.description }}</p>
          </div>
        </div>

        <div class="studio-badges">
          <span>
            <icon-mdi-shield-check-outline />
            Local processing
          </span>
          <span>
            <icon-mdi-lightning-bolt-outline />
            Browser powered
          </span>
        </div>
      </div>

      <div class="studio-steps">
        <div class="studio-step" :class="{ active: stage >= 1, current: stage === 1 }">
          <span>01</span>
          <strong>Upload</strong>
        </div>
        <div class="studio-step-line" :class="{ active: stage >= 2 }" />
        <div class="studio-step" :class="{ active: stage >= 2, current: stage === 2 }">
          <span>02</span>
          <strong>Configure</strong>
        </div>
        <div class="studio-step-line" :class="{ active: stage >= 3 }" />
        <div class="studio-step" :class="{ active: stage >= 3, current: stage === 3 }">
          <span>03</span>
          <strong>Export</strong>
        </div>
      </div>

      <div class="studio-grid">
        <div class="studio-column">
          <section class="studio-panel source-panel">
            <div class="panel-heading">
              <span>01</span>
              <div>
                <h3>Source file</h3>
                <p>Add the media you want to work with.</p>
              </div>
            </div>

            <label
              class="upload-zone"
              :class="{ active: dragging, filled: !!file }"
              @dragover.prevent="dragging = true"
              @dragleave.prevent="dragging = false"
              @drop.prevent="onDrop"
            >
              <input type="file" :accept="config.accept" :disabled="busy" @change="onFileChange">
              <span class="upload-icon">
                <icon-mdi-cloud-upload-outline />
              </span>
              <strong>{{ file ? 'Replace file' : 'Drop your file here' }}</strong>
              <span>or click to browse from your device</span>
            </label>

            <div v-if="file" class="file-card">
              <div class="file-card-icon">
                <icon-mdi-file-outline />
              </div>
              <div class="file-card-copy">
                <strong>{{ file.name }}</strong>
                <span>{{ fileSize }} · {{ fileType }}</span>
              </div>
              <button type="button" class="icon-action" :disabled="busy" @click="clearFile">
                <icon-mdi-close />
              </button>
            </div>
          </section>

          <section class="studio-panel settings-panel">
            <div class="panel-heading">
              <span>02</span>
              <div>
                <h3>Conversion setup</h3>
                <p>Choose the output style and fine-tune it.</p>
              </div>
            </div>

            <div class="field-label">
              Output format
            </div>
            <div class="format-grid">
              <button
                v-for="format in availableFormats"
                :key="format"
                type="button"
                class="format-card"
                :class="{ active: outputFormat === format }"
                :disabled="busy"
                @click="outputFormat = format"
              >
                <span class="format-mark">{{ (formatLabels[format] ?? format).toUpperCase() }}</span>
                <strong>{{ formatNotes[format]?.label }}</strong>
                <small>{{ formatNotes[format]?.note }}</small>
              </button>
            </div>

            <div v-if="kind === 'image' || kind === 'frame'" class="range-field">
              <div class="range-heading">
                <span>Export quality</span>
                <strong>{{ imageQuality }}%</strong>
              </div>
              <input v-model.number="imageQuality" type="range" min="40" max="100" step="1">
            </div>

            <div v-if="kind === 'frame'" class="range-field">
              <div class="range-heading">
                <span>Frame time</span>
                <strong>{{ formatDuration(seconds) }}</strong>
              </div>
              <div class="frame-controls">
                <input v-model.number="seconds" type="range" min="0" :max="duration || 10" step="0.1">
                <input v-model.number="seconds" class="frame-input" type="number" min="0" :max="duration || undefined" step="0.1">
              </div>
            </div>

            <div v-if="kind === 'audio' || kind === 'video'" class="range-field">
              <div class="range-heading">
                <span>Bitrate</span>
                <strong>{{ videoBitrate }} Mbps</strong>
              </div>
              <input v-model.number="videoBitrate" type="range" min="0.5" max="8" step="0.5">
            </div>

            <button type="button" class="convert-button" :disabled="!file || busy" @click="convert">
              <icon-mdi-cog-outline v-if="busy" class="spin" />
              <icon-mdi-arrow-right v-else />
              {{ busy ? 'Processing media...' : config.action }}
            </button>

            <div class="support-note">
              <icon-mdi-information-outline />
              <span>{{ config.support }}</span>
            </div>
          </section>
        </div>

        <div class="studio-column">
          <section class="studio-panel preview-panel">
            <div class="panel-heading">
              <span>03</span>
              <div>
                <h3>Live preview</h3>
                <p>See what you are working with.</p>
              </div>
            </div>

            <div class="preview-stage" :class="{ empty: !sourceUrl }">
              <img v-if="kind === 'image' && sourceUrl" :src="sourceUrl" alt="Source image preview">
              <audio v-else-if="kind === 'audio' && sourceUrl" :src="sourceUrl" controls />
              <video v-else-if="sourceUrl" :src="sourceUrl" controls />
              <div v-else class="preview-empty">
                <icon-mdi-play-circle-outline />
                <p>Your preview appears here after upload.</p>
              </div>
              <div v-if="busy" class="processing-overlay">
                <span class="processing-spinner" />
                <strong>Processing your media</strong>
              </div>
            </div>

            <div class="preview-meta">
              <span>{{ resolution || 'No dimensions' }}</span>
              <span>{{ duration ? formatDuration(duration) : 'No duration' }}</span>
              <span>{{ outputFormat.toUpperCase() }} output</span>
            </div>
          </section>

          <div v-if="error" class="error-panel">
            <icon-mdi-alert-circle-outline />
            <p>{{ error }}</p>
          </div>

          <section v-if="outputUrl" class="studio-panel output-panel">
            <div class="panel-heading">
              <span>04</span>
              <div>
                <h3>Export ready</h3>
                <p>Your converted file is ready to save.</p>
              </div>
            </div>

            <div class="output-stage">
              <img v-if="kind === 'image' || kind === 'frame'" :src="outputUrl" alt="Converted output preview">
              <audio v-else-if="kind === 'audio'" :src="outputUrl" controls />
              <video v-else :src="outputUrl" controls />
            </div>

            <div class="output-footer">
              <div class="output-copy">
                <strong>{{ outputName }}</strong>
                <span>
                  <icon-mdi-check-circle-outline />
                  Processed locally
                </span>
              </div>
              <button type="button" class="download-button" @click="downloadUrl(outputUrl, outputName)">
                <icon-mdi-download />
                Download file
              </button>
            </div>
          </section>

          <div v-else class="output-empty">
            <icon-mdi-export-variant />
            <strong>Your export will appear here</strong>
            <span>Upload a file and run the converter to get started.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.media-tool-page {
  display: flex;
  justify-content: center;
  padding: 8px 0 40px;
}

.media-tool-card {
  --studio-accent: #8b5cf6;
  --studio-accent-2: #06b6d4;
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 28px;
  border: 1px solid var(--app-border);
  border-radius: 20px;
  background: var(--app-surface);
  box-shadow: var(--app-shadow-md);
}

.media-tool-card[data-mode='/audio-converter'] {
  --studio-accent: #ec4899;
  --studio-accent-2: #f59e0b;
}

.media-tool-card[data-mode='/image-converter'] {
  --studio-accent: #8b5cf6;
  --studio-accent-2: #06b6d4;
}

.media-tool-card[data-mode='/video-converter'] {
  --studio-accent: #3b82f6;
  --studio-accent-2: #14b8a6;
}

.media-tool-card[data-mode='/video-to-image-converter'] {
  --studio-accent: #f43f5e;
  --studio-accent-2: #a855f7;
}

.studio-aurora {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(560px circle at 8% -10%, color-mix(in srgb, var(--studio-accent) 20%, transparent), transparent 58%),
    radial-gradient(520px circle at 100% 0%, color-mix(in srgb, var(--studio-accent-2) 18%, transparent), transparent 54%);
  pointer-events: none;
}

.studio-head,
.studio-steps,
.studio-grid {
  position: relative;
  z-index: 1;
}

.studio-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.studio-heading {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
}

.studio-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 58px;
  height: 58px;
  border: 1px solid color-mix(in srgb, var(--studio-accent) 35%, transparent);
  border-radius: 18px;
  background: color-mix(in srgb, var(--studio-accent) 12%, var(--app-surface));
  color: var(--studio-accent);
  font-size: 28px;
  box-shadow: var(--app-shadow-sm);
}

.studio-eyebrow {
  display: block;
  margin-bottom: 5px;
  color: var(--studio-accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.studio-heading h2 {
  margin: 0;
  color: var(--app-text);
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.035em;
}

.studio-heading p {
  max-width: 620px;
  margin: 7px 0 0;
  color: var(--app-text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.studio-badges {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border: 1px solid var(--app-border);
    border-radius: 999px;
    background: var(--app-surface);
    color: var(--app-text-muted);
    font-size: 11px;
    font-weight: 650;
  }

  svg {
    color: var(--studio-accent);
    font-size: 14px;
  }
}

.studio-steps {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding: 14px 16px;
  border: 1px solid var(--app-border);
  border-radius: 14px;
  background: color-mix(in srgb, var(--app-surface) 88%, transparent);
}

.studio-step {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--app-text-muted);
  font-size: 12px;

  span {
    display: grid;
    width: 25px;
    height: 25px;
    place-items: center;
    border-radius: 8px;
    background: var(--app-surface-2);
    font-size: 10px;
    font-weight: 800;
  }

  strong {
    font-weight: 650;
  }

  &.active {
    color: var(--app-text);
  }

  &.current span {
    background: var(--studio-accent);
    color: #fff;
    box-shadow: 0 6px 16px -8px var(--studio-accent);
  }
}

.studio-step-line {
  height: 1px;
  flex: 1;
  background: var(--app-border);

  &.active {
    background: var(--studio-accent);
  }
}

.studio-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
  gap: 18px;
  align-items: start;
}

.studio-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.studio-panel {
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

  > span {
    display: grid;
    width: 28px;
    height: 28px;
    place-items: center;
    border-radius: 9px;
    background: color-mix(in srgb, var(--studio-accent) 14%, var(--app-surface));
    color: var(--studio-accent);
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

.upload-zone {
  display: flex;
  min-height: 164px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px;
  border: 1px dashed color-mix(in srgb, var(--studio-accent) 45%, var(--app-border));
  border-radius: 14px;
  background: color-mix(in srgb, var(--studio-accent) 6%, var(--app-surface));
  cursor: pointer;
  text-align: center;
  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;

  &:hover,
  &.active {
    border-color: var(--studio-accent);
    background: color-mix(in srgb, var(--studio-accent) 10%, var(--app-surface));
    transform: translateY(-1px);
  }

  &.filled {
    min-height: 128px;
  }

  input {
    display: none;
  }

  strong {
    color: var(--app-text);
    font-size: 13px;
    font-weight: 700;
  }

  > span:last-child {
    color: var(--app-text-muted);
    font-size: 11.5px;
  }
}

.upload-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--studio-accent) 14%, var(--app-surface));
  color: var(--studio-accent);
  font-size: 22px;
}

.file-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
  padding: 12px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface);
}

.file-card-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--app-surface-2);
  color: var(--studio-accent);
  font-size: 19px;
}

.file-card-copy {
  min-width: 0;
  flex: 1;

  strong {
    display: block;
    overflow: hidden;
    color: var(--app-text);
    font-size: 12.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  span {
    color: var(--app-text-muted);
    font-size: 11px;
  }
}

.icon-action {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  border: 1px solid var(--app-border);
  border-radius: 9px;
  background: var(--app-surface);
  color: var(--app-text-muted);
  cursor: pointer;

  &:hover {
    border-color: var(--studio-accent);
    color: var(--studio-accent);
  }
}

.field-label {
  margin-bottom: 10px;
  color: var(--app-text-muted);
  font-size: 11.5px;
  font-weight: 700;
}

.format-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 10px;
}

.format-card {
  display: flex;
  min-height: 98px;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 12px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--app-surface);
  color: var(--app-text);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;

  &:hover {
    border-color: var(--studio-accent);
    transform: translateY(-1px);
  }

  &.active {
    border-color: var(--studio-accent);
    background: color-mix(in srgb, var(--studio-accent) 10%, var(--app-surface));
    box-shadow: inset 0 0 0 1px var(--studio-accent);
  }

  .format-mark {
    padding: 3px 7px;
    border-radius: 7px;
    background: var(--app-surface-2);
    color: var(--studio-accent);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.05em;
  }

  strong {
    margin-top: 5px;
    font-size: 12.5px;
    font-weight: 700;
  }

  small {
    color: var(--app-text-muted);
    font-size: 10.5px;
  }
}

.range-field {
  margin-top: 18px;
}

.range-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  color: var(--app-text-muted);
  font-size: 11.5px;
  font-weight: 650;

  strong {
    color: var(--studio-accent);
    font-size: 12px;
  }
}

input[type='range'] {
  width: 100%;
  height: 30px;
  margin: 0;
  accent-color: var(--studio-accent);
}

.frame-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 78px;
  gap: 10px;
  align-items: center;
}

.frame-input {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--app-border);
  border-radius: 9px;
  background: var(--app-surface);
  color: var(--app-text);
  font: inherit;
  font-size: 12px;
  outline: none;
}

.convert-button {
  display: inline-flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
  padding: 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--studio-accent), var(--studio-accent-2));
  color: #fff;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  font-weight: 750;
  box-shadow: 0 12px 24px -14px var(--studio-accent);
  transition: transform 0.18s ease, filter 0.18s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.05);
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
}

.spin {
  animation: studio-spin 0.9s linear infinite;
}

@keyframes studio-spin {
  to {
    transform: rotate(360deg);
  }
}

.support-note {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  margin-top: 14px;
  color: var(--app-text-muted);
  font-size: 11px;
  line-height: 1.55;

  svg {
    flex: none;
    margin-top: 1px;
    color: var(--studio-accent);
    font-size: 15px;
  }
}

.preview-stage {
  position: relative;
  display: grid;
  min-height: 280px;
  place-items: center;
  overflow: hidden;
  border: 1px solid var(--app-border);
  border-radius: 14px;
  background:
    linear-gradient(45deg, var(--app-surface-2) 25%, transparent 25%, transparent 75%, var(--app-surface-2) 75%),
    linear-gradient(45deg, var(--app-surface-2) 25%, transparent 25%, transparent 75%, var(--app-surface-2) 75%),
    var(--app-surface);
  background-position: 0 0, 10px 10px;
  background-size: 20px 20px;

  img {
    width: 100%;
    max-height: 320px;
    padding: 14px;
    object-fit: contain;
  }

  audio,
  video {
    width: calc(100% - 28px);
    margin: 14px;
    border-radius: 12px;
  }

  &.empty {
    background: var(--app-surface-2);
  }
}

.preview-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--app-text-muted);

  svg {
    color: var(--studio-accent);
    font-size: 38px;
    opacity: 0.65;
  }

  p {
    margin: 0;
    font-size: 12px;
  }
}

.processing-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: color-mix(in srgb, var(--app-surface) 82%, transparent);
  color: var(--app-text);
  font-size: 12px;
}

.processing-spinner {
  width: 30px;
  height: 30px;
  border: 3px solid var(--app-border);
  border-top-color: var(--studio-accent);
  border-radius: 50%;
  animation: studio-spin 0.8s linear infinite;
}

.preview-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;

  span {
    padding: 5px 9px;
    border-radius: 999px;
    background: var(--app-surface-2);
    color: var(--app-text-muted);
    font-size: 10.5px;
    font-weight: 650;
  }
}

.error-panel {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 13px 15px;
  border: 1px solid color-mix(in srgb, #ef4444 35%, var(--app-border));
  border-radius: 12px;
  background: color-mix(in srgb, #ef4444 9%, var(--app-surface));
  color: #ef4444;

  svg {
    flex: none;
    font-size: 18px;
  }

  p {
    margin: 0;
    font-size: 12px;
    line-height: 1.55;
  }
}

.output-stage {
  display: grid;
  min-height: 220px;
  place-items: center;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--studio-accent) 28%, var(--app-border));
  border-radius: 14px;
  background: color-mix(in srgb, var(--studio-accent) 5%, var(--app-surface));

  img {
    width: 100%;
    max-height: 300px;
    padding: 14px;
    object-fit: contain;
  }

  audio,
  video {
    width: calc(100% - 28px);
    margin: 14px;
    border-radius: 12px;
  }
}

.output-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 14px;
}

.output-copy {
  min-width: 0;

  strong {
    display: block;
    overflow: hidden;
    color: var(--app-text);
    font-size: 12.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    color: var(--app-text-muted);
    font-size: 10.5px;
  }

  svg {
    color: #22c55e;
    font-size: 14px;
  }
}

.download-button {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: var(--studio-accent);
  color: #fff;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 700;

  &:hover {
    filter: brightness(1.05);
  }
}

.output-empty {
  display: flex;
  min-height: 190px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 20px;
  border: 1px dashed var(--app-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--app-surface) 70%, var(--app-surface-2));
  color: var(--app-text-muted);
  text-align: center;

  svg {
    color: var(--studio-accent);
    font-size: 32px;
    opacity: 0.7;
  }

  strong {
    color: var(--app-text);
    font-size: 13px;
  }

  span {
    font-size: 11.5px;
  }
}

@media (max-width: 980px) {
  .studio-grid {
    grid-template-columns: 1fr;
  }

  .studio-badges {
    justify-content: flex-start;
  }
}

@media (max-width: 640px) {
  .media-tool-card {
    padding: 20px;
  }

  .studio-head {
    flex-direction: column;
  }

  .format-grid {
    grid-template-columns: 1fr;
  }

  .output-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
