import type { Component } from 'vue';
import { Puzzle } from '@vicons/tabler';
import { tool as base64FileConverter } from './base64-file-converter';
import { tool as base64StringConverter } from './base64-string-converter';
import { tool as basicAuthGenerator } from './basic-auth-generator';
import { tool as emailNormalizer } from './email-normalizer';

import { tool as asciiTextDrawer } from './ascii-text-drawer';

import { tool as textToUnicode } from './text-to-unicode';
import { tool as safelinkDecoder } from './safelink-decoder';
import { tool as xmlToJson } from './xml-to-json';
import { tool as jsonToXml } from './json-to-xml';
import { tool as regexTester } from './regex-tester';
import { tool as regexMemo } from './regex-memo';
import { tool as markdownToHtml } from './markdown-to-html';
import { tool as pdfSignatureChecker } from './pdf-signature-checker';
import { tool as mergePdf } from './merge-pdf';
import { tool as splitPdf } from './split-pdf';
import { tool as protectPdf } from './protect-pdf';
import { tool as unlockPdf } from './unlock-pdf';
import { tool as rotatePdf } from './rotate-pdf';
import { tool as removePdfPages } from './remove-pdf-pages';
import { tool as pdfOverlay } from './pdf-overlay';
import { tool as pdfToImages } from './pdf-to-images';
import { tool as extractPdfImages } from './extract-pdf-images';
import { tool as webpageToPdf } from './webpage-to-pdf';
import { tool as pdfConverter } from './pdf-converter';
import { tool as pdfOcr } from './pdf-ocr';
import { tool as extractPdfPages } from './extract-pdf-pages';
import { tool as rearrangePdfPages } from './rearrange-pdf-pages';
import { tool as imagesToPdf } from './images-to-pdf';
import { tool as createPdf } from './create-pdf';
import { tool as addWatermark } from './add-watermark';
import { tool as addPageNumbers } from './add-page-numbers';
import { tool as compressPdf } from './compress-pdf';
import { tool as editPdf } from './edit-pdf';
import { tool as signPdf } from './sign-pdf';
import { tool as comparePdfs } from './compare-pdfs';
import { tool as webOptimizePdf } from './web-optimize-pdf';
import { tool as redactPdf } from './redact-pdf';
import { tool as numeronymGenerator } from './numeronym-generator';
import { tool as macAddressGenerator } from './mac-address-generator';
import { tool as textToBinary } from './text-to-binary';
import { tool as ulidGenerator } from './ulid-generator';
import { tool as ibanValidatorAndParser } from './iban-validator-and-parser';
import { tool as stringObfuscator } from './string-obfuscator';
import { tool as textDiff } from './text-diff';
import { tool as emojiPicker } from './emoji-picker';
import { tool as passwordStrengthAnalyser } from './password-strength-analyser';
import { tool as yamlToToml } from './yaml-to-toml';
import { tool as jsonToToml } from './json-to-toml';
import { tool as tomlToYaml } from './toml-to-yaml';
import { tool as tomlToJson } from './toml-to-json';
import { tool as jsonToCsv } from './json-to-csv';
import { tool as cameraRecorder } from './camera-recorder';
import { tool as listConverter } from './list-converter';
import { tool as phoneParserAndFormatter } from './phone-parser-and-formatter';
import { tool as jsonDiff } from './json-diff';
import { tool as ipv4RangeExpander } from './ipv4-range-expander';
import { tool as httpStatusCodes } from './http-status-codes';
import { tool as yamlToJson } from './yaml-to-json-converter';
import { tool as jsonToYaml } from './json-to-yaml-converter';
import { tool as ipv6UlaGenerator } from './ipv6-ula-generator';
import { tool as ipv4AddressConverter } from './ipv4-address-converter';
import { tool as benchmarkBuilder } from './benchmark-builder';
import { tool as userAgentParser } from './user-agent-parser';
import { tool as ipv4SubnetCalculator } from './ipv4-subnet-calculator';
import { tool as dockerRunToDockerComposeConverter } from './docker-run-to-docker-compose-converter';
import { tool as htmlWysiwygEditor } from './html-wysiwyg-editor';
import { tool as rsaKeyPairGenerator } from './rsa-key-pair-generator';
import { tool as textToNatoAlphabet } from './text-to-nato-alphabet';
import { tool as slugifyString } from './slugify-string';
import { tool as keycodeInfo } from './keycode-info';
import { tool as jsonMinify } from './json-minify';
import { tool as bcrypt } from './bcrypt';
import { tool as bip39 } from './bip39-generator';
import { tool as caseConverter } from './case-converter';
import { tool as chmodCalculator } from './chmod-calculator';
import { tool as chronometer } from './chronometer';
import { tool as colorConverter } from './color-converter';
import { tool as crontabGenerator } from './crontab-generator';
import { tool as dateTimeConverter } from './date-time-converter';
import { tool as deviceInformation } from './device-information';
import { tool as cypher } from './encryption';
import { tool as etaCalculator } from './eta-calculator';
import { tool as percentageCalculator } from './percentage-calculator';
import { tool as gitMemo } from './git-memo';
import { tool as hashText } from './hash-text';
import { tool as hmacGenerator } from './hmac-generator';
import { tool as htmlEntities } from './html-entities';
import { tool as baseConverter } from './integer-base-converter';
import { tool as jsonViewer } from './json-viewer';
import { tool as jwtParser } from './jwt-parser';
import { tool as loremIpsumGenerator } from './lorem-ipsum-generator';
import { tool as mathEvaluator } from './math-evaluator';
import { tool as metaTagGenerator } from './meta-tag-generator';
import { tool as mimeTypes } from './mime-types';
import { tool as otpCodeGeneratorAndValidator } from './otp-code-generator-and-validator';
import { tool as qrCodeGenerator } from './qr-code-generator';
import { tool as wifiQrCodeGenerator } from './wifi-qr-code-generator';
import { tool as randomPortGenerator } from './random-port-generator';
import { tool as romanNumeralConverter } from './roman-numeral-converter';
import { tool as sqlPrettify } from './sql-prettify';
import { tool as svgPlaceholderGenerator } from './svg-placeholder-generator';
import { tool as temperatureConverter } from './temperature-converter';
import { tool as textStatistics } from './text-statistics';
import { tool as tokenGenerator } from './token-generator';
import { allinonekitCatalog } from './allinonekit/catalog';
import type { ToolCategory, ToolWithCategory } from './tools.types';
import { tool as urlEncoder } from './url-encoder';
import { tool as urlParser } from './url-parser';
import { tool as uuidGenerator } from './uuid-generator';
import { tool as macAddressLookup } from './mac-address-lookup';
import { tool as xmlFormatter } from './xml-formatter';
import { tool as yamlViewer } from './yaml-viewer';

// New text tool imports
import { tool as add_random } from './add-random';
import { tool as align_text } from './align-text';
import { tool as change_alphabet } from './change-alphabet';
import { tool as extract_fragment } from './extract-fragment';
import { tool as fake_text } from './fake-text';
import { tool as find_replace } from './find-replace';
import { tool as font_styles } from './font-styles';
import { tool as highlight_tool } from './highlight-tool';
import { tool as indent_text } from './indent-text';
import { tool as join_text } from './join-text';
import { tool as letters_digits } from './letters-digits';
import { tool as morse_code } from './morse-code';
import { tool as pad_text } from './pad-text';
import { tool as palindrome_tool } from './palindrome-tool';
import { tool as printf_text } from './printf-text';
import { tool as random_text } from './random-text';
import { tool as regexp_text } from './regexp-text';
import { tool as repeat_text } from './repeat-text';
import { tool as replace_letters } from './replace-letters';
import { tool as reverse_text } from './reverse-text';
import { tool as rotate_flip } from './rotate-flip';
import { tool as shift_letters } from './shift-letters';
import { tool as slice_text } from './slice-text';
import { tool as split_text } from './split-text';
import { tool as symbols_tool } from './symbols-tool';
import { tool as text_cleanup } from './text-cleanup';
import { tool as text_formatting } from './text-formatting';
import { tool as text_lines } from './text-lines';
import { tool as text_ngrams } from './text-ngrams';
import { tool as text_paragraphs } from './text-paragraphs';
import { tool as text_quotes } from './text-quotes';
import { tool as text_sentences } from './text-sentences';
import { tool as text_words } from './text-words';
import { tool as trim_text } from './trim-text';
import { tool as truncate_text } from './truncate-text';
import { tool as visual_effects } from './visual-effects';
import { tool as vowels_consonants } from './vowels-consonants';

const baseToolsByCategory: ToolCategory[] = [
  {
    name: 'Crypto',
    components: [tokenGenerator, hashText, bcrypt, uuidGenerator, ulidGenerator, cypher, bip39, hmacGenerator, rsaKeyPairGenerator, passwordStrengthAnalyser],
  },
  {
    name: 'PDF Tools',
    components: [
      pdfSignatureChecker, mergePdf, splitPdf, protectPdf, unlockPdf, rotatePdf,
      removePdfPages, extractPdfPages, rearrangePdfPages, imagesToPdf, createPdf,
      addWatermark, addPageNumbers, pdfOverlay, pdfToImages, extractPdfImages,
      webpageToPdf, pdfConverter, pdfOcr, compressPdf, editPdf, signPdf,
      comparePdfs, webOptimizePdf, redactPdf,
    ],
  },
  {
    name: 'Converter',
    components: [
      dateTimeConverter,
      baseConverter,
      romanNumeralConverter,
      base64StringConverter,
      base64FileConverter,
      colorConverter,
      caseConverter,
      textToNatoAlphabet,
      textToBinary,
      textToUnicode,
      yamlToJson,
      yamlToToml,
      jsonToYaml,
      jsonToToml,
      listConverter,
      tomlToJson,
      tomlToYaml,
      xmlToJson,
      jsonToXml,
      markdownToHtml,
    ],
  },
  {
    name: 'Web',
    components: [
      urlEncoder,
      htmlEntities,
      urlParser,
      deviceInformation,
      basicAuthGenerator,
      metaTagGenerator,
      otpCodeGeneratorAndValidator,
      mimeTypes,
      jwtParser,
      keycodeInfo,
      slugifyString,
      htmlWysiwygEditor,
      userAgentParser,
      httpStatusCodes,
      jsonDiff,
      safelinkDecoder,
    ],
  },
  {
    name: 'Images and videos',
    components: [qrCodeGenerator, wifiQrCodeGenerator, svgPlaceholderGenerator, cameraRecorder],
  },
  {
    name: 'Development',
    components: [
      gitMemo,
      randomPortGenerator,
      crontabGenerator,
      jsonViewer,
      jsonMinify,
      jsonToCsv,
      sqlPrettify,
      chmodCalculator,
      dockerRunToDockerComposeConverter,
      xmlFormatter,
      yamlViewer,
      emailNormalizer,
      regexTester,
      regexMemo,
    ],
  },
  {
    name: 'Network',
    components: [ipv4SubnetCalculator, ipv4AddressConverter, ipv4RangeExpander, macAddressLookup, macAddressGenerator, ipv6UlaGenerator],
  },
  {
    name: 'Math',
    components: [mathEvaluator, etaCalculator, percentageCalculator],
  },
  {
    name: 'Measurement',
    components: [chronometer, temperatureConverter, benchmarkBuilder],
  },
  {
    name: 'Text',
    components: [
      loremIpsumGenerator,
      textStatistics,
      emojiPicker,
      stringObfuscator,
      textDiff,
      numeronymGenerator,
      asciiTextDrawer,
      split_text,
      join_text,
      repeat_text,
      reverse_text,
      truncate_text,
      slice_text,
      trim_text,
      pad_text,
      align_text,
      indent_text,
      text_lines,
      text_words,
      text_sentences,
      text_paragraphs,
      find_replace,
      extract_fragment,
      text_cleanup,
      text_formatting,
      text_ngrams,
      text_quotes,
      visual_effects,
      font_styles,
      palindrome_tool,
      fake_text,
      morse_code,
      shift_letters,
      replace_letters,
      vowels_consonants,
      add_random,
      symbols_tool,
      highlight_tool,
      change_alphabet,
      rotate_flip,
      letters_digits,
      regexp_text,
      printf_text,
      random_text,
    ],
  },
  {
    name: 'Data',
    components: [phoneParserAndFormatter, ibanValidatorAndParser],
  },
];

const allBaseTools = baseToolsByCategory.flatMap(({ components }) => components);

const nativeCatalogComponents: Record<string, () => Promise<Component>> = {
  '/audio-converter': () => import('./allinonekit/media-tool-page.vue'),
  '/image-converter': () => import('./allinonekit/media-tool-page.vue'),
  '/video-converter': () => import('./allinonekit/media-tool-page.vue'),
  '/video-to-image-converter': () => import('./allinonekit/media-tool-page.vue'),
  '/email-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/link-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/sms-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/text-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/vcard-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/whatsapp-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/wifi-qrcode': () => import('./allinonekit/qr-variant-tool-page.vue'),
  '/draw-signature': () => import('./allinonekit/signature-tool-page.vue'),
  '/calculator/age-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/bmi-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/body-fat-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/calories-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/electricity-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/length-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/loan-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/mortgage-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/ovulation-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/patio-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/paypal-fee-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/sales-tax-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/speed-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/stripe-fee-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/tile-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/time-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/vat-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/volume-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/calculator/weight-calculator': () => import('./allinonekit/calculator-tool-page.vue'),
  '/password-generator': () => import('./allinonekit/password-generator-tool-page.vue'),
  '/text-tools/bionic-reading-converter': () => import('./allinonekit/bionic-reading-tool-page.vue'),
  '/cpp-compiler': () => import('./allinonekit/compiler-tool-page.vue'),
  '/javascript-compiler': () => import('./allinonekit/compiler-tool-page.vue'),
  '/python-compiler': () => import('./allinonekit/compiler-tool-page.vue'),
  '/youtube-tag-generator': () => import('./allinonekit/youtube-tag-tool-page.vue'),
};

const claimedPaths = new Set<string>();

const catalogTools: ToolWithCategory[] = allinonekitCatalog.map((entry) => {
  const baseTool = entry.toolPath ? allBaseTools.find(tool => tool.path === entry.toolPath) : undefined;
  const redirectFrom = baseTool && baseTool.path !== entry.href && !claimedPaths.has(baseTool.path)
    ? [baseTool.path]
    : [];

  if (baseTool) {
    claimedPaths.add(baseTool.path);
  }

  return {
    name: entry.label,
    path: entry.href,
    description: entry.description,
    keywords: [...new Set([entry.label.toLowerCase(), entry.category.toLowerCase(), ...(baseTool?.keywords ?? [])])],
    component: nativeCatalogComponents[entry.href] ?? baseTool?.component ?? (() => import('./allinonekit/catalog-tool-page.vue')),
    icon: baseTool?.icon ?? Puzzle,
    redirectFrom,
    isNew: false,
    category: entry.category,
  };
});

const catalogCategories = allinonekitCatalog.reduce<ToolCategory[]>((categories, entry) => {
  let category = categories.find(({ name }) => name === entry.category);

  if (!category) {
    category = { name: entry.category, components: [] };
    categories.push(category);
  }

  category.components.push(catalogTools.find(tool => tool.path === entry.href)!);
  return categories;
}, []);

const baseCategories = baseToolsByCategory
  .map(({ name, components }) => ({
    name,
    components: components.filter(tool => !claimedPaths.has(tool.path)),
  }))
  .filter(({ components }) => components.length > 0);

const mergedCategories = [...catalogCategories, ...baseCategories].reduce<ToolCategory[]>((categories, category) => {
  const existing = categories.find(({ name }) => name.toLowerCase() === category.name.toLowerCase());

  if (existing) {
    existing.components.push(...category.components);
  }
  else {
    categories.push({ ...category, components: [...category.components] });
  }

  return categories;
}, []);

export const toolsByCategory: ToolCategory[] = mergedCategories;
export const tools = toolsByCategory.flatMap(({ components }) => components);
export const toolsWithCategory = toolsByCategory.flatMap(({ components, name }) =>
  components.map(tool => ({ category: name, ...tool })),
);
