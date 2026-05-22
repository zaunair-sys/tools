import { mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const toolsDir = join(__dirname, '..', 'src', 'tools');

// icon for all text tools
const ICON = 'AbcRound';

const toolPages = [
  { id: 'split-text', title: 'Split Text', desc: 'Split text into parts using a delimiter.', ops: [
    { id: 'split', params: [{ k: 'delimiter', l: 'Delimiter', t: 'text', d: ',' }] }
  ]},
  { id: 'join-text', title: 'Join Text', desc: 'Join lines of text with a delimiter.', ops: [
    { id: 'join', params: [{ k: 'joinDelimiter', l: 'Join delimiter', t: 'text', d: ',' }] }
  ]},
  { id: 'repeat-text', title: 'Repeat Text', desc: 'Repeat text a specified number of times.', ops: [
    { id: 'repeat', params: [{ k: 'repeatCount', l: 'Count', t: 'num', d: '2' }] }
  ]},
  { id: 'reverse-text', title: 'Reverse Text', desc: 'Reverse the characters in your text.', ops: [
    { id: 'reverse', params: [] }
  ]},
  { id: 'truncate-text', title: 'Truncate Text', desc: 'Truncate text to a specified length.', ops: [
    { id: 'truncate', params: [
      { k: 'maxLength', l: 'Max length', t: 'num', d: '100' },
      { k: 'truncateSuffix', l: 'Suffix', t: 'text', d: '...' }
    ]}
  ]},
  { id: 'slice-text', title: 'Slice Text', desc: 'Extract a portion of text by start and end positions.', ops: [
    { id: 'slice', params: [
      { k: 'sliceStart', l: 'Start', t: 'num', d: '0' },
      { k: 'sliceEnd', l: 'End (empty=end)', t: 'num', d: '' }
    ]}
  ]},
  { id: 'trim-text', title: 'Trim Text', desc: 'Remove leading and trailing whitespace from text.', ops: [
    { id: 'trim', params: [] }
  ]},
  { id: 'pad-text', title: 'Pad Text', desc: 'Left-pad or right-pad text with a character.', ops: [
    { id: 'left-pad', label: 'Left-pad', params: [{ k: 'padLength', l: 'Pad length', t: 'num', d: '10' }, { k: 'padChar', l: 'Char', t: 'text', d: ' ' }] },
    { id: 'right-pad', label: 'Right-pad', params: [{ k: 'padLength', l: 'Pad length', t: 'num', d: '10' }, { k: 'padChar', l: 'Char', t: 'text', d: ' ' }] }
  ]},
  { id: 'align-text', title: 'Align Text', desc: 'Left-align, right-align, center, or justify text within a width.', ops: [
    { id: 'left-align', label: 'Left-align', params: [{ k: 'alignWidth', l: 'Width', t: 'num', d: '80' }] },
    { id: 'right-align', label: 'Right-align', params: [{ k: 'alignWidth', l: 'Width', t: 'num', d: '80' }] },
    { id: 'center', label: 'Center', params: [{ k: 'alignWidth', l: 'Width', t: 'num', d: '80' }] },
    { id: 'justify', label: 'Justify', params: [{ k: 'alignWidth', l: 'Width', t: 'num', d: '80' }] }
  ]},
  { id: 'indent-text', title: 'Indent / Unindent Text', desc: 'Add or remove indentation from text lines.', ops: [
    { id: 'indent', label: 'Indent', params: [{ k: 'indentStr', l: 'Indent string', t: 'text', d: '  ' }] },
    { id: 'unindent', label: 'Unindent', params: [{ k: 'indentStr', l: 'Indent string', t: 'text', d: '  ' }] }
  ]},
  { id: 'text-lines', title: 'Text Lines', desc: 'Manipulate text lines: sort, filter, number, add prefix/suffix, and more.', ops: [
    { id: 'add-prefix-lines', label: 'Add Prefix to Lines', params: [{ k: 'prefixStr', l: 'Prefix', t: 'text', d: '> ' }] },
    { id: 'add-suffix-lines', label: 'Add Suffix to Lines', params: [{ k: 'suffixStr', l: 'Suffix', t: 'text', d: ' <' }] },
    { id: 'remove-prefix-lines', label: 'Remove Prefix', params: [{ k: 'prefixStr', l: 'Prefix', t: 'text', d: '> ' }] },
    { id: 'remove-suffix-lines', label: 'Remove Suffix', params: [{ k: 'suffixStr', l: 'Suffix', t: 'text', d: ' <' }] },
    { id: 'remove-empty-lines', label: 'Remove Empty Lines' },
    { id: 'remove-duplicate-lines', label: 'Remove Duplicate Lines' },
    { id: 'filter-lines', label: 'Filter Lines', params: [
      { k: 'filterTerm', l: 'Term', t: 'text', d: '' },
      { k: 'filterMode', l: 'Mode', t: 'sel', d: 'contains', opts: [{ l: 'Contains', v: 'contains' }, { l: 'Starts with', v: 'starts' }, { l: 'Ends with', v: 'ends' }, { l: 'Regex', v: 'regex' }] }
    ]},
    { id: 'sort-lines', label: 'Sort Lines', params: [{ k: 'sortOrder', l: 'Order', t: 'sel', d: 'asc', opts: [{ l: 'Ascending', v: 'asc' }, { l: 'Descending', v: 'desc' }] }] },
    { id: 'reverse-lines', label: 'Reverse Lines' },
    { id: 'randomize-lines', label: 'Randomize Lines' },
    { id: 'add-line-numbers', label: 'Add Line Numbers', params: [{ k: 'lineNumStart', l: 'Start at', t: 'num', d: '1' }, { k: 'lineNumSep', l: 'Separator', t: 'text', d: '. ' }] },
    { id: 'remove-line-numbers', label: 'Remove Line Numbers' },
    { id: 'count-lines', label: 'Count Lines' },
    { id: 'unwrap-lines', label: 'Unwrap Lines' }
  ]},
  { id: 'text-words', title: 'Text Words', desc: 'Manipulate words: wrap, reverse, swap, sort, scramble, and more.', ops: [
    { id: 'wrap-words', label: 'Wrap Words', params: [{ k: 'alignWidth', l: 'Max width', t: 'num', d: '80' }] },
    { id: 'reverse-words', label: 'Reverse Words' },
    { id: 'swap-letters', label: 'Swap Letters in Words' },
    { id: 'swap-words', label: 'Swap Words' },
    { id: 'duplicate-words', label: 'Duplicate Words' },
    { id: 'remove-words', label: 'Remove Words', params: [{ k: 'filterTerm', l: 'Word to remove', t: 'text', d: '' }] },
    { id: 'replace-words', label: 'Replace Words', params: [{ k: 'findText', l: 'Find', t: 'text', d: '' }, { k: 'replaceText', l: 'Replace with', t: 'text', d: '' }] },
    { id: 'prefix-words', label: 'Add Prefix to Words', params: [{ k: 'prefixStr', l: 'Prefix', t: 'text', d: '' }] },
    { id: 'suffix-words', label: 'Add Suffix to Words', params: [{ k: 'suffixStr', l: 'Suffix', t: 'text', d: '' }] },
    { id: 'remove-prefix-words', label: 'Remove Prefix from Words', params: [{ k: 'prefixStr', l: 'Prefix', t: 'text', d: '' }] },
    { id: 'remove-suffix-words', label: 'Remove Suffix from Words', params: [{ k: 'suffixStr', l: 'Suffix', t: 'text', d: '' }] },
    { id: 'sort-words', label: 'Sort Words', params: [{ k: 'sortOrder', l: 'Order', t: 'sel', d: 'asc', opts: [{ l: 'Ascending', v: 'asc' }, { l: 'Descending', v: 'desc' }] }] },
    { id: 'randomize-words', label: 'Randomize Words' },
    { id: 'scramble-words', label: 'Scramble Words' },
    { id: 'sort-letters-in-words', label: 'Sort Letters in Words', params: [{ k: 'sortOrder', l: 'Order', t: 'sel', d: 'asc', opts: [{ l: 'Ascending', v: 'asc' }, { l: 'Descending', v: 'desc' }] }] },
    { id: 'randomize-letters-in-words', label: 'Randomize Letters in Words' },
    { id: 'remove-random-letters', label: 'Remove Random Letters', params: [{ k: 'chance', l: 'Chance (0-1)', t: 'text', d: '0.2' }] },
    { id: 'duplicate-letters-in-words', label: 'Duplicate Letters in Words' },
    { id: 'erase-letters-from-words', label: 'Erase Letters', params: [{ k: 'lettersStr', l: 'Letters', t: 'text', d: '' }] },
    { id: 'erase-words-from-text', label: 'Erase Words', params: [{ k: 'wordsStr', l: 'Words', t: 'text', d: '' }] }
  ]},
  { id: 'text-sentences', title: 'Text Sentences', desc: 'Manipulate sentences: reverse, duplicate, remove, sort, randomize, filter.', ops: [
    { id: 'reverse-sentences', label: 'Reverse Sentences' },
    { id: 'duplicate-sentences', label: 'Duplicate Sentences' },
    { id: 'remove-sentences', label: 'Remove Sentences', params: [{ k: 'filterTerm', l: 'Term', t: 'text', d: '' }] },
    { id: 'sort-sentences', label: 'Sort Sentences', params: [{ k: 'sortOrder', l: 'Order', t: 'sel', d: 'asc', opts: [{ l: 'Ascending', v: 'asc' }, { l: 'Descending', v: 'desc' }] }] },
    { id: 'randomize-sentences', label: 'Randomize Sentences' },
    { id: 'filter-sentences', label: 'Filter Sentences', params: [
      { k: 'filterTerm', l: 'Term', t: 'text', d: '' },
      { k: 'filterMode', l: 'Mode', t: 'sel', d: 'contains', opts: [{ l: 'Contains', v: 'contains' }, { l: 'Regex', v: 'regex' }] }
    ]}
  ]},
  { id: 'text-paragraphs', title: 'Text Paragraphs', desc: 'Manipulate paragraphs: reverse, randomize, sort, filter.', ops: [
    { id: 'reverse-paragraphs', label: 'Reverse Paragraphs' },
    { id: 'randomize-paragraphs', label: 'Randomize Paragraphs' },
    { id: 'sort-paragraphs', label: 'Sort Paragraphs', params: [{ k: 'sortOrder', l: 'Order', t: 'sel', d: 'asc', opts: [{ l: 'Ascending', v: 'asc' }, { l: 'Descending', v: 'desc' }] }] },
    { id: 'filter-paragraphs', label: 'Filter Paragraphs', params: [{ k: 'filterTerm', l: 'Term', t: 'text', d: '' }] }
  ]},
  { id: 'find-replace', title: 'Find and Replace', desc: 'Find and replace text with optional regex support.', ops: [
    { id: 'find-replace', label: 'Find and Replace', params: [
      { k: 'findText', l: 'Find', t: 'text', d: '' },
      { k: 'replaceText', l: 'Replace with', t: 'text', d: '' },
      { k: 'useRegex', l: 'Use regex', t: 'sw', d: false }
    ]}
  ]},
  { id: 'extract-fragment', title: 'Extract Text Fragment', desc: 'Extract text between start and end markers.', ops: [
    { id: 'extract-fragment', label: 'Extract Fragment', params: [
      { k: 'findText', l: 'Start text', t: 'text', d: '' },
      { k: 'replaceText', l: 'End text', t: 'text', d: '' }
    ]}
  ]},
  { id: 'text-analysis', title: 'Text Analysis', desc: 'Analyze text: length, letter sum, word count, entropy, complexity, top items, unique/duplicate entries.', ops: [
    { id: 'length', label: 'Text Length' },
    { id: 'letter-sum', label: 'Letter Sum' },
    { id: 'word-count', label: 'Word Count' },
    { id: 'entropy', label: 'Entropy' },
    { id: 'complexity', label: 'Complexity' },
    { id: 'top-letters', label: 'Top Letters', params: [{ k: 'topN', l: 'Top N', t: 'num', d: '10' }] },
    { id: 'top-words', label: 'Top Words', params: [{ k: 'topN', l: 'Top N', t: 'num', d: '10' }] },
    { id: 'unique-words', label: 'Unique Words' },
    { id: 'duplicate-words', label: 'Duplicate Words' },
    { id: 'unique-letters', label: 'Unique Letters' },
    { id: 'duplicate-letters', label: 'Duplicate Letters' },
    { id: 'remove-duplicate-words', label: 'Remove Duplicate Words' }
  ]},
  { id: 'text-cleanup', title: 'Text Cleanup', desc: 'Clean text: remove extra spaces, whitespace, punctuation, diacritics, censor, anonymize.', ops: [
    { id: 'remove-extra-spaces', label: 'Remove Extra Spaces' },
    { id: 'remove-whitespace', label: 'Remove All Whitespace' },
    { id: 'remove-punctuation', label: 'Remove Punctuation' },
    { id: 'remove-diacritics', label: 'Remove Diacritics' },
    { id: 'censor-words', label: 'Censor Words' },
    { id: 'anonymize', label: 'Anonymize Text' },
    { id: 'remove-letters', label: 'Remove Letters', params: [{ k: 'lettersStr', l: 'Letters', t: 'text', d: '' }] }
  ]},
  { id: 'text-encode', title: 'Text Encode / Decode', desc: 'Encode and decode: URL, HTML, Base64, JSON, Slash, ROT13, ROT47.', ops: [
    { id: 'url-encode', label: 'URL-encode' },
    { id: 'url-decode', label: 'URL-decode' },
    { id: 'html-encode', label: 'HTML-encode' },
    { id: 'html-decode', label: 'HTML-decode' },
    { id: 'base64-encode', label: 'Base64-encode' },
    { id: 'base64-decode', label: 'Base64-decode' },
    { id: 'json-stringify', label: 'JSON Stringify' },
    { id: 'json-parse', label: 'JSON Parse' },
    { id: 'slash-escape', label: 'Slash-escape' },
    { id: 'slash-unescape', label: 'Slash-unescape' },
    { id: 'rot13', label: 'ROT13' },
    { id: 'rot47', label: 'ROT47' }
  ]},
  { id: 'number-systems', title: 'Number Systems', desc: 'Convert text to/from binary, octal, decimal, and hex.', ops: [
    { id: 'text-to-binary', label: 'Text to Binary' },
    { id: 'binary-to-text', label: 'Binary to Text' },
    { id: 'text-to-octal', label: 'Text to Octal' },
    { id: 'octal-to-text', label: 'Octal to Text' },
    { id: 'text-to-decimal', label: 'Text to Decimal' },
    { id: 'decimal-to-text', label: 'Decimal to Text' },
    { id: 'text-to-hex', label: 'Text to Hex' },
    { id: 'hex-to-text', label: 'Hex to Text' }
  ]},
  { id: 'text-quotes', title: 'Text Quotes', desc: 'Add or remove quotes to/from text, words, or lines.', ops: [
    { id: 'add-quotes-text', label: 'Add Quotes to Text', params: [{ k: 'quoteChar', l: 'Quote char', t: 'text', d: '"' }] },
    { id: 'remove-quotes-text', label: 'Remove Quotes from Text' },
    { id: 'add-quotes-words', label: 'Add Quotes to Words', params: [{ k: 'quoteChar', l: 'Quote char', t: 'text', d: '"' }] },
    { id: 'remove-quotes-words', label: 'Remove Quotes from Words' },
    { id: 'add-quotes-lines', label: 'Add Quotes to Lines', params: [{ k: 'quoteChar', l: 'Quote char', t: 'text', d: '"' }] },
    { id: 'remove-quotes-lines', label: 'Remove Quotes from Lines' }
  ]},
  { id: 'visual-effects', title: 'Visual Effects', desc: 'Zalgo, glitch, scrolling text, marquee, zigzag, draw box around text.', ops: [
    { id: 'zalgo', label: 'Zalgo Text', params: [{ k: 'intensity', l: 'Intensity (1-10)', t: 'num', d: '3' }] },
    { id: 'undo-zalgo', label: 'Undo Zalgo' },
    { id: 'glitch', label: 'Glitch Text', params: [{ k: 'glitchIntensity', l: 'Intensity (0-1)', t: 'text', d: '0.1' }] },
    { id: 'scroll-text', label: 'Scrolling Text', params: [{ k: 'scrollWidth', l: 'Width', t: 'num', d: '40' }] },
    { id: 'marquee', label: 'Text Marquee', params: [{ k: 'scrollWidth', l: 'Width', t: 'num', d: '40' }] },
    { id: 'zigzag', label: 'Zigzag Text', params: [{ k: 'zigzagHeight', l: 'Height', t: 'num', d: '3' }] },
    { id: 'draw-box', label: 'Draw Box Around Text' }
  ]},
  { id: 'font-styles', title: 'Font Styles', desc: 'Apply font styles: underline, strikethrough, bold, italic, cursive, superscript, subscript, tiny.', ops: [
    { id: 'underline', label: 'Underline' },
    { id: 'strikethrough', label: 'Strikethrough' },
    { id: 'bold', label: 'Bold' },
    { id: 'italic', label: 'Italic' },
    { id: 'cursive', label: 'Cursive' },
    { id: 'superscript', label: 'Superscript' },
    { id: 'subscript', label: 'Subscript' },
    { id: 'tiny-text', label: 'Tiny Text' },
    { id: 'change-font', label: 'Change Font', params: [{ k: 'fontName', l: 'Font', t: 'sel', d: 'bold', opts: [{ l: 'Bold', v: 'bold' }, { l: 'Italic', v: 'italic' }, { l: 'Cursive', v: 'cursive' }, { l: 'Superscript', v: 'superscript' }, { l: 'Subscript', v: 'subscript' }, { l: 'Tiny', v: 'tiny' }] }] },
    { id: 'remove-fancy-font', label: 'Remove Fancy Font' }
  ]},
  { id: 'palindrome-tool', title: 'Palindrome Tool', desc: 'Create a palindrome from text or check if text is a palindrome.', ops: [
    { id: 'create-palindrome', label: 'Create Palindrome' },
    { id: 'check-palindrome', label: 'Check Palindrome' }
  ]},
  { id: 'fake-text', title: 'Fake Text', desc: 'Generate lorem ipsum fake text, unfake it, or check if text is fake.', ops: [
    { id: 'generate-fake-text', label: 'Generate Fake Text', params: [{ k: 'count', l: 'Word count', t: 'num', d: '50' }] },
    { id: 'unfake-text', label: 'Unfake Text' },
    { id: 'check-fake-text', label: 'Check if Fake' }
  ]},
  { id: 'morse-code', title: 'Morse Code', desc: 'Convert text to Morse code and Morse code to text.', ops: [
    { id: 'morse', label: 'Text to Morse' },
    { id: 'from-morse', label: 'Morse to Text' }
  ]},
  { id: 'shift-letters', title: 'Shift Letters', desc: 'Increment or decrement letters in text.', ops: [
    { id: 'increment-letters', label: 'Increment Letters', params: [{ k: 'repeatCount', l: 'Amount', t: 'num', d: '1' }] },
    { id: 'decrement-letters', label: 'Decrement Letters', params: [{ k: 'repeatCount', l: 'Amount', t: 'num', d: '1' }] }
  ]},
  { id: 'replace-letters', title: 'Replace Letters', desc: 'Replace specific letters, vowels, or consonants in text.', ops: [
    { id: 'replace-letters-in-text', label: 'Replace Letters', params: [{ k: 'findText', l: 'Letters to find', t: 'text', d: '' }, { k: 'replaceText', l: 'Replace with', t: 'text', d: '' }] },
    { id: 'replace-vowels', label: 'Replace Vowels', params: [{ k: 'replacement', l: 'Replace with', t: 'text', d: '_' }] },
    { id: 'replace-consonants', label: 'Replace Consonants', params: [{ k: 'replacement', l: 'Replace with', t: 'text', d: '_' }] }
  ]},
  { id: 'vowels-consonants', title: 'Vowels & Consonants', desc: 'Duplicate or remove vowels and consonants in text.', ops: [
    { id: 'duplicate-vowels', label: 'Duplicate Vowels' },
    { id: 'remove-vowels', label: 'Remove Vowels' },
    { id: 'duplicate-consonants', label: 'Duplicate Consonants' },
    { id: 'remove-consonants', label: 'Remove Consonants' }
  ]},
  { id: 'add-random', title: 'Add Random to Text', desc: 'Add random words, random letters, or introduce errors in text.', ops: [
    { id: 'add-random-words', label: 'Add Random Words', params: [{ k: 'count', l: 'Number of words', t: 'num', d: '3' }] },
    { id: 'add-random-letters', label: 'Add Random Letters to Words', params: [{ k: 'count', l: 'Letters per word', t: 'num', d: '1' }] },
    { id: 'introduce-errors', label: 'Introduce Errors', params: [{ k: 'errorRate', l: 'Error rate (0-1)', t: 'text', d: '0.1' }] }
  ]},
  { id: 'symbols-tool', title: 'Symbols', desc: 'Insert, add, or remove symbols in text.', ops: [
    { id: 'insert-symbols', label: 'Insert Symbols Between Letters', params: [{ k: 'symbol', l: 'Symbol', t: 'text', d: '-' }] },
    { id: 'add-symbols-around', label: 'Add Symbols Around Letters', params: [{ k: 'symbolChar', l: 'Symbol', t: 'text', d: '*' }] },
    { id: 'add-symbols-around-words', label: 'Add Symbols Around Words', params: [{ k: 'symbolChar', l: 'Symbol', t: 'text', d: '*' }] },
    { id: 'remove-symbols-around-words', label: 'Remove Symbols from Words', params: [{ k: 'symbolChar', l: 'Symbol', t: 'text', d: '*' }] },
    { id: 'remove-random-symbols', label: 'Remove Random Symbols', params: [{ k: 'chance', l: 'Chance (0-1)', t: 'text', d: '0.2' }] },
    { id: 'sort-symbols', label: 'Sort Symbols' }
  ]},
  { id: 'highlight-tool', title: 'Highlight Text', desc: 'Highlight letters, words, patterns, sentences. Visualize structure.', ops: [
    { id: 'highlight-letters', label: 'Highlight Letters', params: [{ k: 'lettersStr', l: 'Letters', t: 'text', d: '' }] },
    { id: 'highlight-words', label: 'Highlight Words', params: [{ k: 'filterTerm', l: 'Word to highlight', t: 'text', d: '' }] },
    { id: 'highlight-patterns', label: 'Highlight Patterns', params: [{ k: 'regexPattern', l: 'Pattern', t: 'text', d: '' }] },
    { id: 'highlight-sentences', label: 'Highlight Sentences', params: [{ k: 'filterTerm', l: 'Term', t: 'text', d: '' }] },
    { id: 'visualize-structure', label: 'Visualize Structure' }
  ]},
  { id: 'change-alphabet', title: 'Change Alphabet', desc: 'Replace characters from one alphabet to another.', ops: [
    { id: 'change-alphabet', label: 'Change Alphabet', params: [{ k: 'fromAlphabet', l: 'From', t: 'text', d: '' }, { k: 'toAlphabet', l: 'To', t: 'text', d: '' }] }
  ]},
  { id: 'text-ngrams', title: 'Text N-grams', desc: 'Generate unigrams, bigrams, n-grams, and skip-grams.', ops: [
    { id: 'unigrams', label: 'Unigrams' },
    { id: 'bigrams', label: 'Bigrams' },
    { id: 'ngrams', label: 'N-grams', params: [{ k: 'ngramN', l: 'N', t: 'num', d: '3' }] },
    { id: 'skipgrams', label: 'Skip-grams', params: [{ k: 'ngramN', l: 'N', t: 'num', d: '2' }, { k: 'skipgramSkip', l: 'Skip', t: 'num', d: '1' }] }
  ]},
  { id: 'text-formatting', title: 'Text Formatting', desc: 'Line breaks, spacing, tabs, commas, columns.', ops: [
    { id: 'add-line-breaks', label: 'Add Line Breaks', params: [{ k: 'operationInterval', l: 'Interval', t: 'num', d: '80' }] },
    { id: 'remove-line-breaks', label: 'Remove Line Breaks' },
    { id: 'replace-line-breaks', label: 'Replace Line Breaks', params: [{ k: 'replacement', l: 'Replace with', t: 'text', d: ' ' }] },
    { id: 'normalize-line-breaks', label: 'Normalize Line Breaks' },
    { id: 'fix-paragraph-spacing', label: 'Fix Paragraph Spacing' },
    { id: 'increase-spacing', label: 'Increase Spacing' },
    { id: 'normalize-spacing', label: 'Normalize Spacing' },
    { id: 'replace-spaces', label: 'Replace Spaces', params: [{ k: 'replacement', l: 'Replace with', t: 'text', d: '_' }] },
    { id: 'spaces-to-newlines', label: 'Spaces to Newlines' },
    { id: 'newlines-to-spaces', label: 'Newlines to Spaces' },
    { id: 'spaces-to-tabs', label: 'Spaces to Tabs' },
    { id: 'tabs-to-spaces', label: 'Tabs to Spaces', params: [{ k: 'tabSize', l: 'Tab size', t: 'num', d: '4' }] },
    { id: 'comma-to-newline', label: 'Comma to Newline' },
    { id: 'newline-to-comma', label: 'Newline to Comma' },
    { id: 'column-to-comma', label: 'Column to Comma' },
    { id: 'comma-to-column', label: 'Comma to Column' },
    { id: 'commas-to-spaces', label: 'Commas to Spaces' },
    { id: 'spaces-to-commas', label: 'Spaces to Commas' },
    { id: 'replace-commas', label: 'Replace Commas', params: [{ k: 'replacement', l: 'Replace with', t: 'text', d: ' ' }] },
    { id: 'nice-columns', label: 'Nice Columns', params: [{ k: 'columnCount', l: 'Columns', t: 'num', d: '4' }] },
    { id: 'columns-to-text', label: 'Columns to Text' }
  ]},
  { id: 'rotate-flip', title: 'Rotate / Flip Text', desc: 'Rotate text or flip it vertically.', ops: [
    { id: 'rotate', label: 'Rotate Text', params: [{ k: 'repeatCount', l: 'Positions', t: 'num', d: '1' }] },
    { id: 'flip', label: 'Flip Vertically' }
  ]},
  { id: 'letters-digits', title: 'Letters ↔ Digits', desc: 'Convert between letters, digits, and number words.', ops: [
    { id: 'letters-to-digits', label: 'Letters to Digits' },
    { id: 'digits-to-letters', label: 'Digits to Letters' },
    { id: 'replace-words-digits', label: 'Words to Digits' },
    { id: 'replace-digits-words', label: 'Digits to Words' }
  ]},
  { id: 'url-slug', title: 'URL Slug', desc: 'Convert text to a URL-friendly slug.', ops: [
    { id: 'url-slug', label: 'URL Slug' }
  ]},
  { id: 'regexp-text', title: 'RegExp Text', desc: 'Generate text from pattern, extract matches, or test a pattern.', ops: [
    { id: 'generate-regexp', label: 'Generate from RegExp', params: [{ k: 'regexPattern', l: 'Pattern', t: 'text', d: '\\d+' }] },
    { id: 'regexp-matches', label: 'Extract Matches', params: [{ k: 'regexPattern', l: 'Pattern', t: 'text', d: '\\d+' }] },
    { id: 'test-regexp', label: 'Test RegExp', params: [{ k: 'regexPattern', l: 'Pattern', t: 'text', d: '\\d+' }] }
  ]},
  { id: 'printf-text', title: 'Printf Text', desc: 'Format text using a printf-style template (use %s).', ops: [
    { id: 'printf', label: 'Printf', params: [{ k: 'templateStr', l: 'Template', t: 'text', d: '%s' }] }
  ]},
  { id: 'random-text', title: 'Random Text', desc: 'Generate random text of specified length using a charset.', ops: [
    { id: 'random-text', label: 'Random Text', params: [{ k: 'count', l: 'Length', t: 'num', d: '20' }, { k: 'charset', l: 'Charset', t: 'text', d: 'abcdefghijklmnopqrstuvwxyz' }] }
  ]},
];

// Mapping from param key to service option key
const keyMap = {
  delimiter: 'delimiter', joinDelimiter: 'delimiter', repeatCount: 'count', count: 'count',
  maxLength: 'maxLength', truncateSuffix: 'suffix', sliceStart: 'start', sliceEnd: 'end',
  padLength: 'length', padChar: 'char', alignWidth: 'width', indentStr: 'indent',
  prefixStr: 'prefix', suffixStr: 'suffix', filterTerm: 'term', filterMode: 'mode',
  sortOrder: 'order', lineNumStart: 'start', lineNumSep: 'separator', findText: 'find',
  replaceText: 'replace', useRegex: 'useRegex', chance: 'chance', errorRate: 'rate',
  intensity: 'intensity', glitchIntensity: 'intensity', scrollWidth: 'width',
  zigzagHeight: 'height', operationInterval: 'interval', replacement: 'replacement',
  tabSize: 'tabSize', topN: 'topN', quoteChar: 'quoteChar', templateStr: 'template',
  regexPattern: 'pattern', charset: 'charset', fromAlphabet: 'fromAlphabet',
  toAlphabet: 'toAlphabet', ngramN: 'n', skipgramSkip: 'skip', fontName: 'font',
  columnCount: 'columns', lettersStr: 'letters', wordsStr: 'wordsToErase',
  symbol: 'symbol', symbolChar: 'symbol'
};

function toNum(s) { return `parseInt(${s}) || 0`; }
function toFloat(s) { return `parseFloat(${s}) || 0`; }

function handleParam(k, type) {
  const optKey = keyMap[k] || k;
  if (type === 'num') return `opts.${optKey} = parseInt(${k}.value) || ${k}.default;`.replace('.default', '');
  return `opts.${optKey} = ${k}.value;`;
}

for (const page of toolPages) {
  const dir = join(toolsDir, page.id);
  mkdirSync(dir, { recursive: true });

  const ops = page.ops;
  const hasMulti = ops.length > 1;
  const firstOp = ops[0];

  // Collect all unique params across all ops
  const allParams = new Map();
  for (const op of ops) {
    if (op.params) {
      for (const p of op.params) {
        if (!allParams.has(p.k)) allParams.set(p.k, p);
      }
    }
  }

  // Generate script
  let script = `<script setup lang="ts">
import { executeOperation } from '../text-manipulator.service';
import { useCopy } from '@/composable/copy';
import { withDefaultOnError } from '@/utils/defaults';

const inputText = ref('');\n`;

  if (hasMulti) script += `const selectedOp = ref('${firstOp.id}');\n`;

  for (const [, p] of allParams) {
    const dv = p.d !== undefined && p.d !== '' ? `'${p.d}'` : "''";
    script += `const ${p.k} = ref(${dv});\n`;
  }

  script += `
function getOptions() {
  const opts: Record<string, string | number | boolean> = {};\n`;

  for (const [, p] of allParams) {
    const optKey = keyMap[p.k] || p.k;
    if (p.t === 'num') {
      const defaultNum = Number.parseInt(p.d) || 0;
      script += `  opts.${optKey} = Number.parseInt(${p.k}.value) || ${defaultNum};\n`;
    } else if (p.t === 'sw') {
      script += `  opts.${optKey} = ${p.k}.value;\n`;
    } else if (p.t === 'sel') {
      script += `  opts.${optKey} = ${p.k}.value;\n`;
    } else if (p.t === 'text') {
      script += `  opts.${optKey} = ${p.k}.value;\n`;
    }
  }

  script += `  return opts;
}

const output = computed(() => {\n`;

  if (hasMulti) {
    script += `  return withDefaultOnError(() => executeOperation(selectedOp.value, inputText.value, getOptions()), '');\n`;
  } else {
    script += `  return withDefaultOnError(() => executeOperation('${firstOp.id}', inputText.value, getOptions()), '');\n`;
  }

  script += `});

const { copy } = useCopy({ source: output, text: 'Result copied to the clipboard' });
<\/script>\n\n`;

  // Template
  script += `<template>
  <c-card>
    <div flex flex-col gap-4>\n`;

  if (hasMulti) {
    const optsStr = ops.map(o => {
      const label = o.label || o.id.replace(/-/g, ' ');
      return `{ label: '${label}', value: '${o.id}' }`;
    }).join(', ');
    script += `      <c-select v-model:value="selectedOp" :options="[${optsStr}]" label="Operation:" label-width="100px" searchable />\n`;
  }

  script += `      <c-input-text v-model:value="inputText" multiline autosize raw-text label="Input:" placeholder="Enter your text here..." />\n`;

  for (const [, p] of allParams) {
    if (p.t === 'sel') {
      const optsStr = (p.opts || []).map(o => `{ label: '${o.l}', value: '${o.v}' }`).join(', ');
      script += `      <c-select v-model:value="${p.k}" :options="[${optsStr}]" label="${p.l}:" label-width="120px" />\n`;
    } else if (p.t === 'sw') {
      script += `      <div flex items-center gap-2><c-label>${p.l}:</c-label><n-switch v-model:value="${p.k}" /></div>\n`;
    } else {
      script += `      <c-input-text v-model:value="${p.k}" label="${p.l}:" label-width="120px" />\n`;
    }
  }

  script += `      <c-input-text :value="output" multiline readonly autosize monospace label="Output:" placeholder="Result will appear here..." />
      <div flex justify-center>
        <c-button :disabled="output.length === 0" @click="copy()">Copy result</c-button>
      </div>
    </div>
  </c-card>
</template>

<style scoped lang="less">
.c-label { display: inline-flex; align-items: center; flex-shrink: 0; }
</style>`;

  // Write files
  const indexContent = `import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.${page.id}.title'),
  path: '/${page.id}',
  description: translate('tools.${page.id}.description'),
  keywords: [${ops.map(o => `'${o.id}'`).join(', ')}],
  component: () => import('./${page.id}.vue'),
  icon: AbcRound,
});
`;
  writeFileSync(join(dir, 'index.ts'), indexContent);
  writeFileSync(join(dir, `${page.id}.vue`), script);

  // Print i18n + import + category for manual addition
  const varName = page.id.replace(/-/g, '_');
  console.log(`  ${page.id}:`);
  console.log(`    title: ${JSON.stringify(page.title)}`);
  console.log(`    description: ${JSON.stringify(page.desc)}`);
  console.log();
}

console.log('\n=== IMPORTS ===');
for (const page of toolPages) {
  const varName = page.id.replace(/-/g, '_');
  console.log(`import { tool as ${varName} } from './${page.id}';`);
}

console.log('\n=== CATEGORY ===');
for (const page of toolPages) {
  const varName = page.id.replace(/-/g, '_');
  console.log(`      ${varName},`);
}
