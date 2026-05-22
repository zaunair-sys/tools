export interface TextOperation {
  category: string
  id: string
  label: string
}

export const OPERATION_CATEGORIES = [
  'basic',
  'case',
  'lines',
  'words',
  'sentences',
  'padding',
  'transforms',
  'cleaning',
  'randomization',
  'analysis',
  'linebreaks',
  'replace',
  'vowels',
  'visual',
  'quotes',
  'encode',
  'generation',
] as const;

export const OPERATIONS: TextOperation[] = [
  { category: 'basic', id: 'split', label: 'Split' },
  { category: 'basic', id: 'join', label: 'Join' },
  { category: 'basic', id: 'repeat', label: 'Repeat' },
  { category: 'basic', id: 'reverse', label: 'Reverse' },
  { category: 'basic', id: 'truncate', label: 'Truncate' },
  { category: 'basic', id: 'slice', label: 'Slice' },
  { category: 'basic', id: 'trim', label: 'Trim' },
  { category: 'padding', id: 'left-pad', label: 'Left Pad' },
  { category: 'padding', id: 'right-pad', label: 'Right Pad' },
  { category: 'transforms', id: 'left-align', label: 'Left Align' },
  { category: 'transforms', id: 'right-align', label: 'Right Align' },
  { category: 'transforms', id: 'center', label: 'Center' },
  { category: 'transforms', id: 'justify', label: 'Justify' },
  { category: 'transforms', id: 'indent', label: 'Indent' },
  { category: 'transforms', id: 'unindent', label: 'Unindent' },
  { category: 'lines', id: 'add-prefix-lines', label: 'Add Prefix to Lines' },
  { category: 'lines', id: 'add-suffix-lines', label: 'Add Suffix to Lines' },
  { category: 'lines', id: 'remove-prefix-lines', label: 'Remove Prefix from Lines' },
  { category: 'lines', id: 'remove-suffix-lines', label: 'Remove Suffix from Lines' },
  { category: 'lines', id: 'remove-empty-lines', label: 'Remove Empty Lines' },
  { category: 'lines', id: 'remove-duplicate-lines', label: 'Remove Duplicate Lines' },
  { category: 'lines', id: 'filter-lines', label: 'Filter Lines' },
  { category: 'lines', id: 'sort-lines', label: 'Sort Lines' },
  { category: 'lines', id: 'reverse-lines', label: 'Reverse Lines' },
  { category: 'lines', id: 'randomize-lines', label: 'Randomize Lines' },
  { category: 'lines', id: 'add-line-numbers', label: 'Add Line Numbers' },
  { category: 'lines', id: 'remove-line-numbers', label: 'Remove Line Numbers' },
  { category: 'lines', id: 'count-lines', label: 'Count Lines' },
  { category: 'lines', id: 'unwrap-lines', label: 'Unwrap Lines' },
  { category: 'words', id: 'wrap-words', label: 'Wrap Words' },
  { category: 'words', id: 'reverse-words', label: 'Reverse Words' },
  { category: 'words', id: 'swap-letters', label: 'Swap Letters in Words' },
  { category: 'words', id: 'swap-words', label: 'Swap Words' },
  { category: 'words', id: 'duplicate-words', label: 'Duplicate Words' },
  { category: 'words', id: 'remove-words', label: 'Remove Words' },
  { category: 'words', id: 'replace-words', label: 'Replace Words' },
  { category: 'words', id: 'prefix-words', label: 'Add Prefix to Words' },
  { category: 'words', id: 'suffix-words', label: 'Add Suffix to Words' },
  { category: 'words', id: 'remove-prefix-words', label: 'Remove Prefix from Words' },
  { category: 'words', id: 'remove-suffix-words', label: 'Remove Suffix from Words' },
  { category: 'words', id: 'sort-words', label: 'Sort Words' },
  { category: 'words', id: 'randomize-words', label: 'Randomize Words' },
  { category: 'words', id: 'scramble-words', label: 'Scramble Words' },
  { category: 'words', id: 'sort-letters-in-words', label: 'Sort Letters in Words' },
  { category: 'words', id: 'randomize-letters-in-words', label: 'Randomize Letters in Words' },
  { category: 'words', id: 'remove-random-letters', label: 'Remove Random Letters' },
  { category: 'words', id: 'duplicate-letters-in-words', label: 'Duplicate Letters in Words' },
  { category: 'words', id: 'erase-letters-from-words', label: 'Erase Letters from Words' },
  { category: 'words', id: 'erase-words-from-text', label: 'Erase Words from Text' },
  { category: 'sentences', id: 'reverse-sentences', label: 'Reverse Sentences' },
  { category: 'sentences', id: 'duplicate-sentences', label: 'Duplicate Sentences' },
  { category: 'sentences', id: 'remove-sentences', label: 'Remove Sentences' },
  { category: 'sentences', id: 'sort-sentences', label: 'Sort Sentences' },
  { category: 'sentences', id: 'randomize-sentences', label: 'Randomize Sentences' },
  { category: 'sentences', id: 'filter-sentences', label: 'Filter Sentences' },
  { category: 'sentences', id: 'reverse-paragraphs', label: 'Reverse Paragraphs' },
  { category: 'sentences', id: 'randomize-paragraphs', label: 'Randomize Paragraphs' },
  { category: 'sentences', id: 'sort-paragraphs', label: 'Sort Paragraphs' },
  { category: 'sentences', id: 'filter-paragraphs', label: 'Filter Paragraphs' },
  { category: 'replace', id: 'find-replace', label: 'Find and Replace' },
  { category: 'replace', id: 'extract-fragment', label: 'Extract Fragment' },
  { category: 'analysis', id: 'length', label: 'Text Length' },
  { category: 'analysis', id: 'letter-sum', label: 'Letter Sum' },
  { category: 'analysis', id: 'top-letters', label: 'Top Letters' },
  { category: 'analysis', id: 'top-words', label: 'Top Words' },
  { category: 'analysis', id: 'entropy', label: 'Entropy' },
  { category: 'analysis', id: 'word-count', label: 'Word Count' },
  { category: 'analysis', id: 'unique-words', label: 'Unique Words' },
  { category: 'analysis', id: 'duplicate-words', label: 'Duplicate Words' },
  { category: 'analysis', id: 'unique-letters', label: 'Unique Letters' },
  { category: 'analysis', id: 'duplicate-letters', label: 'Duplicate Letters' },
  { category: 'analysis', id: 'remove-duplicate-words', label: 'Remove Duplicate Words' },
  { category: 'cleaning', id: 'remove-extra-spaces', label: 'Remove Extra Spaces' },
  { category: 'cleaning', id: 'remove-whitespace', label: 'Remove All Whitespace' },
  { category: 'cleaning', id: 'remove-punctuation', label: 'Remove Punctuation' },
  { category: 'cleaning', id: 'remove-diacritics', label: 'Remove Diacritics' },
  { category: 'cleaning', id: 'censor-words', label: 'Censor Words' },
  { category: 'cleaning', id: 'anonymize', label: 'Anonymize Text' },
  { category: 'cleaning', id: 'remove-letters', label: 'Remove Letters' },
  { category: 'encode', id: 'url-encode', label: 'URL Encode' },
  { category: 'encode', id: 'url-decode', label: 'URL Decode' },
  { category: 'encode', id: 'html-encode', label: 'HTML Encode' },
  { category: 'encode', id: 'html-decode', label: 'HTML Decode' },
  { category: 'encode', id: 'base64-encode', label: 'Base64 Encode' },
  { category: 'encode', id: 'base64-decode', label: 'Base64 Decode' },
  { category: 'encode', id: 'json-stringify', label: 'JSON Stringify' },
  { category: 'encode', id: 'json-parse', label: 'JSON Parse' },
  { category: 'encode', id: 'slash-escape', label: 'Slash Escape' },
  { category: 'encode', id: 'slash-unescape', label: 'Slash Unescape' },
  { category: 'encode', id: 'rot13', label: 'ROT13' },
  { category: 'encode', id: 'rot47', label: 'ROT47' },
  { category: 'encode', id: 'text-to-binary', label: 'Text to Binary' },
  { category: 'encode', id: 'binary-to-text', label: 'Binary to Text' },
  { category: 'encode', id: 'text-to-octal', label: 'Text to Octal' },
  { category: 'encode', id: 'octal-to-text', label: 'Octal to Text' },
  { category: 'encode', id: 'text-to-decimal', label: 'Text to Decimal' },
  { category: 'encode', id: 'decimal-to-text', label: 'Decimal to Text' },
  { category: 'encode', id: 'text-to-hex', label: 'Text to Hex' },
  { category: 'encode', id: 'hex-to-text', label: 'Hex to Text' },
  { category: 'quotes', id: 'add-quotes-text', label: 'Add Quotes to Text' },
  { category: 'quotes', id: 'remove-quotes-text', label: 'Remove Quotes from Text' },
  { category: 'quotes', id: 'add-quotes-words', label: 'Add Quotes to Words' },
  { category: 'quotes', id: 'remove-quotes-words', label: 'Remove Quotes from Words' },
  { category: 'quotes', id: 'add-quotes-lines', label: 'Add Quotes to Lines' },
  { category: 'quotes', id: 'remove-quotes-lines', label: 'Remove Quotes from Lines' },
  { category: 'visual', id: 'zalgo', label: 'Zalgo Text' },
  { category: 'visual', id: 'undo-zalgo', label: 'Undo Zalgo' },
  { category: 'visual', id: 'glitch', label: 'Glitch Text' },
  { category: 'visual', id: 'scroll-text', label: 'Scrolling Text' },
  { category: 'visual', id: 'marquee', label: 'Text Marquee' },
  { category: 'visual', id: 'zigzag', label: 'Zigzag Text' },
  { category: 'visual', id: 'draw-box', label: 'Draw Box Around Text' },
  { category: 'visual', id: 'underline', label: 'Underline' },
  { category: 'visual', id: 'strikethrough', label: 'Strikethrough' },
  { category: 'visual', id: 'bold', label: 'Bold' },
  { category: 'visual', id: 'italic', label: 'Italic' },
  { category: 'visual', id: 'cursive', label: 'Cursive' },
  { category: 'visual', id: 'superscript', label: 'Superscript' },
  { category: 'visual', id: 'subscript', label: 'Subscript' },
  { category: 'visual', id: 'tiny-text', label: 'Tiny Text' },
  { category: 'visual', id: 'change-font', label: 'Change Font' },
  { category: 'visual', id: 'remove-fancy-font', label: 'Remove Fancy Font' },
  { category: 'vowels', id: 'create-palindrome', label: 'Create Palindrome' },
  { category: 'vowels', id: 'check-palindrome', label: 'Check Palindrome' },
  { category: 'generation', id: 'generate-fake-text', label: 'Generate Fake Text' },
  { category: 'generation', id: 'unfake-text', label: 'Unfake Text' },
  { category: 'generation', id: 'check-fake-text', label: 'Check if Fake' },
  { category: 'encode', id: 'morse', label: 'Text to Morse' },
  { category: 'encode', id: 'from-morse', label: 'Morse to Text' },
  { category: 'replace', id: 'increment-letters', label: 'Increment Letters' },
  { category: 'replace', id: 'decrement-letters', label: 'Decrement Letters' },
  { category: 'replace', id: 'replace-letters-in-text', label: 'Replace Letters' },
  { category: 'vowels', id: 'replace-vowels', label: 'Replace Vowels' },
  { category: 'vowels', id: 'replace-consonants', label: 'Replace Consonants' },
  { category: 'vowels', id: 'duplicate-vowels', label: 'Duplicate Vowels' },
  { category: 'vowels', id: 'remove-vowels', label: 'Remove Vowels' },
  { category: 'vowels', id: 'duplicate-consonants', label: 'Duplicate Consonants' },
  { category: 'vowels', id: 'remove-consonants', label: 'Remove Consonants' },
  { category: 'randomization', id: 'add-random-words', label: 'Add Random Words' },
  { category: 'randomization', id: 'add-random-letters', label: 'Add Random Letters to Words' },
  { category: 'randomization', id: 'introduce-errors', label: 'Introduce Errors' },
  { category: 'visual', id: 'insert-symbols', label: 'Insert Symbols Between Letters' },
  { category: 'visual', id: 'add-symbols-around', label: 'Add Symbols Around Letters' },
  { category: 'visual', id: 'add-symbols-around-words', label: 'Add Symbols Around Words' },
  { category: 'visual', id: 'remove-symbols-around-words', label: 'Remove Symbols from Words' },
  { category: 'visual', id: 'remove-random-symbols', label: 'Remove Random Symbols' },
  { category: 'visual', id: 'sort-symbols', label: 'Sort Symbols' },
  { category: 'visual', id: 'highlight-letters', label: 'Highlight Letters' },
  { category: 'visual', id: 'highlight-words', label: 'Highlight Words' },
  { category: 'visual', id: 'highlight-patterns', label: 'Highlight Patterns' },
  { category: 'visual', id: 'highlight-sentences', label: 'Highlight Sentences' },
  { category: 'visual', id: 'visualize-structure', label: 'Visualize Structure' },
  { category: 'replace', id: 'change-alphabet', label: 'Change Alphabet' },
  { category: 'analysis', id: 'unigrams', label: 'Unigrams' },
  { category: 'analysis', id: 'bigrams', label: 'Bigrams' },
  { category: 'analysis', id: 'ngrams', label: 'N-grams' },
  { category: 'analysis', id: 'skipgrams', label: 'Skip-grams' },
  { category: 'linebreaks', id: 'add-line-breaks', label: 'Add Line Breaks' },
  { category: 'linebreaks', id: 'remove-line-breaks', label: 'Remove Line Breaks' },
  { category: 'linebreaks', id: 'replace-line-breaks', label: 'Replace Line Breaks' },
  { category: 'linebreaks', id: 'normalize-line-breaks', label: 'Normalize Line Breaks' },
  { category: 'linebreaks', id: 'fix-paragraph-spacing', label: 'Fix Paragraph Spacing' },
  { category: 'linebreaks', id: 'increase-spacing', label: 'Increase Spacing' },
  { category: 'linebreaks', id: 'normalize-spacing', label: 'Normalize Spacing' },
  { category: 'linebreaks', id: 'replace-spaces', label: 'Replace Spaces' },
  { category: 'linebreaks', id: 'spaces-to-newlines', label: 'Spaces to Newlines' },
  { category: 'linebreaks', id: 'newlines-to-spaces', label: 'Newlines to Spaces' },
  { category: 'linebreaks', id: 'spaces-to-tabs', label: 'Spaces to Tabs' },
  { category: 'linebreaks', id: 'tabs-to-spaces', label: 'Tabs to Spaces' },
  { category: 'linebreaks', id: 'comma-to-newline', label: 'Comma to Newline' },
  { category: 'linebreaks', id: 'newline-to-comma', label: 'Newline to Comma' },
  { category: 'linebreaks', id: 'column-to-comma', label: 'Column to Comma' },
  { category: 'linebreaks', id: 'comma-to-column', label: 'Comma to Column' },
  { category: 'linebreaks', id: 'commas-to-spaces', label: 'Commas to Spaces' },
  { category: 'linebreaks', id: 'spaces-to-commas', label: 'Spaces to Commas' },
  { category: 'linebreaks', id: 'replace-commas', label: 'Replace Commas' },
  { category: 'linebreaks', id: 'nice-columns', label: 'Nice Columns' },
  { category: 'linebreaks', id: 'columns-to-text', label: 'Columns to Text' },
  { category: 'transforms', id: 'rotate', label: 'Rotate Text' },
  { category: 'transforms', id: 'flip', label: 'Flip Vertically' },
  { category: 'replace', id: 'letters-to-digits', label: 'Letters to Digits' },
  { category: 'replace', id: 'digits-to-letters', label: 'Digits to Letters' },
  { category: 'replace', id: 'replace-words-digits', label: 'Words to Digits' },
  { category: 'replace', id: 'replace-digits-words', label: 'Digits to Words' },
  { category: 'basic', id: 'url-slug', label: 'URL Slug' },
  { category: 'generation', id: 'generate-regexp', label: 'Generate from RegExp' },
  { category: 'generation', id: 'regexp-matches', label: 'Extract Matches' },
  { category: 'generation', id: 'test-regexp', label: 'Test RegExp' },
  { category: 'generation', id: 'printf', label: 'Printf' },
  { category: 'generation', id: 'random-text', label: 'Random Text' },
  { category: 'analysis', id: 'complexity', label: 'Complexity' },
];

export function executeOperation(id: string, input: string, options: Record<string, string | number | boolean>): string {
  switch (id) {
    case 'split':
      return splitText(input, options);
    case 'join':
      return joinLines(input, options);
    case 'repeat':
      return repeatText(input, options);
    case 'reverse':
      return reverseChars(input);
    case 'truncate':
      return truncateText(input, options);
    case 'slice':
      return sliceText(input, options);
    case 'trim':
      return input.trim();
    case 'left-pad':
      return leftPad(input, options);
    case 'right-pad':
      return rightPad(input, options);
    case 'left-align':
      return leftAlign(input, options);
    case 'right-align':
      return rightAlign(input, options);
    case 'center':
      return centerAlign(input, options);
    case 'justify':
      return justifyText(input, options);
    case 'indent':
      return indentText(input, options);
    case 'unindent':
      return unindentText(input);
    case 'add-prefix-lines':
      return addPrefixToLines(input, options);
    case 'add-suffix-lines':
      return addSuffixToLines(input, options);
    case 'remove-prefix-lines':
      return removePrefixFromLines(input);
    case 'remove-suffix-lines':
      return removeSuffixFromLines(input);
    case 'remove-empty-lines':
      return removeEmptyLines(input);
    case 'remove-duplicate-lines':
      return removeDuplicateLines(input);
    case 'filter-lines':
      return filterLines(input, options);
    case 'sort-lines':
      return sortLines(input, options);
    case 'reverse-lines':
      return reverseLines(input);
    case 'randomize-lines':
      return randomizeLines(input);
    case 'add-line-numbers':
      return addLineNumbers(input, options);
    case 'remove-line-numbers':
      return removeLineNumbers(input);
    case 'count-lines':
      return countLines(input);
    case 'unwrap-lines':
      return unwrapLines(input);
    case 'wrap-words':
      return wrapWords(input, options);
    case 'reverse-words':
      return reverseWords(input);
    case 'swap-letters':
      return swapLettersInWords(input);
    case 'swap-words':
      return swapWords(input);
    case 'duplicate-words':
      return duplicateWords(input);
    case 'remove-words':
      return removeWords(input, options);
    case 'replace-words':
      return replaceWords(input, options);
    case 'prefix-words':
      return addPrefixToWords(input, options);
    case 'suffix-words':
      return addSuffixToWords(input, options);
    case 'remove-prefix-words':
      return removePrefixFromWords(input);
    case 'remove-suffix-words':
      return removeSuffixFromWords(input);
    case 'sort-words':
      return sortWords(input, options);
    case 'randomize-words':
      return randomizeWords(input);
    case 'scramble-words':
      return scrambleWords(input);
    case 'sort-letters-in-words':
      return sortLettersInWords(input);
    case 'randomize-letters-in-words':
      return randomizeLettersInWords(input);
    case 'remove-random-letters':
      return removeRandomLetters(input, options);
    case 'duplicate-letters-in-words':
      return duplicateLettersInWords(input);
    case 'erase-letters-from-words':
      return eraseLettersFromWords(input, options);
    case 'erase-words-from-text':
      return eraseWordsFromText(input, options);
    case 'reverse-sentences':
      return reverseSentences(input);
    case 'duplicate-sentences':
      return duplicateSentences(input);
    case 'remove-sentences':
      return removeSentences(input, options);
    case 'sort-sentences':
      return sortSentences(input, options);
    case 'randomize-sentences':
      return randomizeSentences(input);
    case 'filter-sentences':
      return filterSentences(input, options);
    case 'reverse-paragraphs':
      return reverseParagraphs(input);
    case 'randomize-paragraphs':
      return randomizeParagraphs(input);
    case 'sort-paragraphs':
      return sortParagraphs(input, options);
    case 'filter-paragraphs':
      return filterParagraphs(input, options);
    case 'find-replace':
      return findReplace(input, options);
    case 'extract-fragment':
      return extractFragment(input, options);
    case 'length':
      return String(input.length);
    case 'letter-sum':
      return String(letterSum(input));
    case 'top-letters':
      return topLetters(input, options);
    case 'top-words':
      return topWords(input, options);
    case 'entropy':
      return String(entropy(input));
    case 'word-count':
      return String(wordCount(input));
    case 'unique-words':
      return String(uniqueWordsCount(input));
    case 'duplicate-words':
      return listDuplicateWords(input);
    case 'unique-letters':
      return String(uniqueLettersCount(input));
    case 'duplicate-letters':
      return listDuplicateLetters(input);
    case 'remove-duplicate-words':
      return removeDuplicateWords(input);
    case 'remove-extra-spaces':
      return removeExtraSpaces(input);
    case 'remove-whitespace':
      return input.replace(/\s/g, '');
    case 'remove-punctuation':
      return input.replace(/[^\w\s]/g, '');
    case 'remove-diacritics':
      return input.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    case 'censor-words':
      return censorWords(input);
    case 'anonymize':
      return anonymizeText(input);
    case 'remove-letters':
      return removeLetters(input, options);
    case 'url-encode':
      return encodeURIComponent(input);
    case 'url-decode':
      return decodeURIComponent(input);
    case 'html-encode':
      return input.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    case 'html-decode':
      return input.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#x27;/g, "'").replace(/&#x2F;/g, '/');
    case 'base64-encode':
      return btoa(input);
    case 'base64-decode':
      return atob(input);
    case 'json-stringify':
      return JSON.stringify(input);
    case 'json-parse':
      return JSON.parse(input);
    case 'slash-escape':
      return input.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t');
    case 'slash-unescape':
      return input.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t').replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    case 'rot13':
      return rot13(input);
    case 'rot47':
      return rot47(input);
    case 'text-to-binary':
      return textToBase(input, 2);
    case 'binary-to-text':
      return baseToText(input, 2);
    case 'text-to-octal':
      return textToBase(input, 8);
    case 'octal-to-text':
      return baseToText(input, 8);
    case 'text-to-decimal':
      return textToBase(input, 10);
    case 'decimal-to-text':
      return baseToText(input, 10);
    case 'text-to-hex':
      return textToBase(input, 16);
    case 'hex-to-text':
      return baseToText(input, 16);
    case 'add-quotes-text':
      return addQuotesToText(input, options);
    case 'remove-quotes-text':
      return removeQuotesFromText(input, options);
    case 'add-quotes-words':
      return addQuotesToWords(input, options);
    case 'remove-quotes-words':
      return removeQuotesFromWords(input, options);
    case 'add-quotes-lines':
      return addQuotesToLines(input, options);
    case 'remove-quotes-lines':
      return removeQuotesFromLines(input, options);
    case 'zalgo':
      return zalgoText(input, options);
    case 'undo-zalgo':
      return input.replace(/[\u0300-\u036f\u0483-\u0489\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u0901-\u0903\u093c\u093e-\u094d\u0951-\u0954\u0962\u0963\u0981-\u0983\u09bc\u09be-\u09c4\u09c7\u09c8\u09cb-\u09cd\u09d7\u09e2\u09e3\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a70\u0a71\u0a81-\u0a83\u0abc\u0abe-\u0ac5\u0ac7-\u0ac9\u0acb-\u0acd\u0ae2\u0ae3\u0b01-\u0b03\u0b3c\u0b3e-\u0b43\u0b47\u0b48\u0b4b-\u0b4d\u0b56\u0b57\u0b82\u0bbe-\u0bc2\u0bc6-\u0bc8\u0bca-\u0bcd\u0bd7\u0c01-\u0c03\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c82\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0cd5\u0cd6\u0d02\u0d03\u0d3e-\u0d43\u0d46-\u0d48\u0d4a-\u0d4d\u0d57\u0d82\u0d83\u0dca\u0dcf-\u0dd4\u0dd6\u0dd8-\u0ddf\u0df2\u0df3\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f3e\u0f3f\u0f71-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102b-\u103e\u1056-\u1059\u105e-\u1060\u1062-\u1064\u1067-\u106d\u1071-\u1074\u1082-\u108d\u108f\u109a-\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b6-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u192b\u1930-\u193b\u19b0-\u19c0\u19c8\u19c9\u1a17-\u1a1b\u1dc0-\u1dc3\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua802\ua806\ua80b\ua823-\ua827\ufb1e\ufe00-\ufe0f\ufe20-\ufe23\uff9e\uff9f]/g, '');
    case 'glitch':
      return glitchText(input, options);
    case 'scroll-text':
      return scrollText(input, options);
    case 'marquee':
      return marqueeText(input, options);
    case 'zigzag':
      return zigzagText(input, options);
    case 'draw-box':
      return drawBox(input);
    case 'underline':
      return input.split('').join('\u0332') + '\u0332';
    case 'strikethrough':
      return input.split('').join('\u0336') + '\u0336';
    case 'bold':
      return convertFont(input, BOLD_MAP);
    case 'italic':
      return convertFont(input, ITALIC_MAP);
    case 'cursive':
      return convertFont(input, CURSIVE_MAP);
    case 'superscript':
      return convertFont(input, SUPERSCRIPT_MAP);
    case 'subscript':
      return convertFont(input, SUBSCRIPT_MAP);
    case 'tiny-text':
      return convertFont(input, TINY_MAP);
    case 'change-font':
      return changeFont(input, options);
    case 'remove-fancy-font':
      return removeFancyFont(input);
    case 'create-palindrome':
      return input + reverseChars(input);
    case 'check-palindrome': {
      const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleaned === cleaned.split('').reverse().join('') ? '✓ Palindrome' : '✗ Not a palindrome';
    }
    case 'generate-fake-text':
      return generateFakeText(options);
    case 'unfake-text':
      return unfakeText(input);
    case 'check-fake-text':
      return checkFakeText(input) ? '✓ Likely fake/lorem ipsum text' : '✗ Not fake text';
    case 'morse':
      return textToMorse(input);
    case 'from-morse':
      return morseToText(input);
    case 'increment-letters':
      return shiftLetters(input, getNum(options, 'count', 1));
    case 'decrement-letters':
      return shiftLetters(input, -getNum(options, 'count', 1));
    case 'replace-letters-in-text':
      return replaceLettersInText(input, options);
    case 'replace-vowels':
      return input.replace(/[aeiouAEIOU]/g, getStr(options, 'replacement', '_'));
    case 'replace-consonants':
      return input.replace(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g, getStr(options, 'replacement', '_'));
    case 'duplicate-vowels':
      return input.replace(/([aeiouAEIOU])/g, '$1$1');
    case 'remove-vowels':
      return input.replace(/[aeiouAEIOU]/g, '');
    case 'duplicate-consonants':
      return input.replace(/([bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ])/g, '$1$1');
    case 'remove-consonants':
      return input.replace(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g, '');
    case 'add-random-words':
      return addRandomWords(input, options);
    case 'add-random-letters':
      return addRandomLetters(input, options);
    case 'introduce-errors':
      return introduceErrors(input, options);
    case 'insert-symbols':
      return insertSymbols(input, options);
    case 'add-symbols-around':
      return addSymbolsAround(input, options);
    case 'add-symbols-around-words':
      return addSymbolsAroundWords(input, options);
    case 'remove-symbols-around-words':
      return removeSymbolsAroundWords(input);
    case 'remove-random-symbols':
      return removeRandomSymbols(input, options);
    case 'sort-symbols':
      return sortSymbols(input);
    case 'highlight-letters':
      return highlightLetters(input, options);
    case 'highlight-words':
      return highlightWords(input, options);
    case 'highlight-patterns':
      return highlightPatterns(input, options);
    case 'highlight-sentences':
      return highlightSentences(input);
    case 'visualize-structure':
      return visualizeStructure(input);
    case 'change-alphabet':
      return changeAlphabet(input, options);
    case 'unigrams':
      return ngramsOperation(input, 1);
    case 'bigrams':
      return ngramsOperation(input, 2);
    case 'ngrams':
      return ngramsOperation(input, getNum(options, 'n', 3));
    case 'skipgrams':
      return skipgramsOperation(input, options);
    case 'add-line-breaks':
      return addLineBreaks(input, options);
    case 'remove-line-breaks':
      return input.replace(/[\r\n]+/g, ' ');
    case 'replace-line-breaks':
      return input.replace(/[\r\n]+/g, getStr(options, 'replacement', ' '));
    case 'normalize-line-breaks':
      return input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    case 'fix-paragraph-spacing':
      return input.replace(/\n{3,}/g, '\n\n');
    case 'increase-spacing':
      return input.replace(/\n/g, '\n\n');
    case 'normalize-spacing':
      return input.replace(/[ \t]+/g, ' ').replace(/^\s+/gm, '').replace(/\s+$/gm, '').replace(/\n{3,}/g, '\n\n');
    case 'replace-spaces':
      return input.replace(/ /g, getStr(options, 'replacement', '_'));
    case 'spaces-to-newlines':
      return input.replace(/ /g, '\n');
    case 'newlines-to-spaces':
      return input.replace(/\n/g, ' ');
    case 'spaces-to-tabs':
      return input.replace(/ {1,}/g, '\t');
    case 'tabs-to-spaces':
      return input.replace(/\t/g, ' '.repeat(getNum(options, 'tabSize', 4)));
    case 'comma-to-newline':
      return input.replace(/,/g, '\n');
    case 'newline-to-comma':
      return input.replace(/\n/g, ',');
    case 'column-to-comma': {
      const cols = input.split(/\n/g).map(line => line.trim()).filter(Boolean);
      return cols.join(',');
    }
    case 'comma-to-column':
      return input.split(',').map(s => s.trim()).join('\n');
    case 'commas-to-spaces':
      return input.replace(/,/g, ' ');
    case 'spaces-to-commas':
      return input.replace(/ /g, ',');
    case 'replace-commas':
      return input.replace(/,/g, getStr(options, 'replacement', ';'));
    case 'nice-columns':
      return niceColumns(input, options);
    case 'columns-to-text': {
      const lines = input.split('\n').filter(l => l.trim());
      const parts = lines.map(l => l.trim());
      return parts.join(' ');
    }
    case 'rotate':
      return rotateText(input, options);
    case 'flip':
      return input.split('\n').reverse().join('\n');
    case 'letters-to-digits':
      return input.replace(/[a-zA-Z]/g, c => String(c.toUpperCase().charCodeAt(0) - 65));
    case 'digits-to-letters':
      return input.replace(/\d+/g, d => String.fromCharCode(65 + parseInt(d) % 26));
    case 'replace-words-digits':
      return input.replace(/zero|one|two|three|four|five|six|seven|eight|nine/gi, m => String(WORD_DIGIT_MAP[m.toLowerCase()]));
    case 'replace-digits-words':
      return input.replace(/\d/g, d => DIGIT_WORD_MAP[parseInt(d)]);
    case 'url-slug':
      return input.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    case 'generate-regexp': {
      const pattern = getStr(options, 'pattern', '\\d+');
      const regexp = new RegExp(pattern);
      return `${regexp}`;
    }
    case 'regexp-matches': {
      const pattern = getStr(options, 'pattern', '\\d+');
      const regexp = new RegExp(pattern, 'g');
      const matches = input.match(regexp);
      return matches ? matches.join('\n') : '(no matches)';
    }
    case 'test-regexp': {
      const pattern = getStr(options, 'pattern', '\\d+');
      const regexp = new RegExp(pattern);
      return regexp.test(input) ? '✓ Matches' : '✗ Does not match';
    }
    case 'printf': {
      const template = getStr(options, 'template', '%s');
      const parts = input.split(/\n/g).filter(l => l.trim());
      const tokens = template.split(/(%s|%d|%f)/g);
      let pi = 0;
      return tokens.map(t => {
        if (t === '%s' || t === '%d') {
          const val = pi < parts.length ? parts[pi++] : '';
          return t === '%d' ? String(parseInt(val) || 0) : val;
        }
        if (t === '%f') {
          const val = pi < parts.length ? parts[pi++] : '';
          return String(parseFloat(val) || 0);
        }
        return t;
      }).join('');
    }
    case 'random-text':
      return randomText(options);
    case 'complexity':
      return String(complexity(input));
    default:
      return input;
  }
}

export function getOperation(id: string): TextOperation | undefined {
  return OPERATIONS.find(op => op.id === id);
}

export function getOperationsByCategory(categoryId: string): TextOperation[] {
  return OPERATIONS.filter(op => op.category === categoryId);
}

function getStr(opts: Record<string, string | number | boolean>, key: string, def: string): string {
  const v = opts[key];
  return v !== undefined && v !== null ? String(v) : def;
}

function getNum(opts: Record<string, string | number | boolean>, key: string, def: number): number {
  const v = opts[key];
  if (v === undefined || v === null) return def;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  const n = parseInt(v);
  return isNaN(n) ? def : n;
}

function getBool(opts: Record<string, string | number | boolean>, key: string, def: boolean): boolean {
  const v = opts[key];
  if (v === undefined || v === null) return def;
  if (typeof v === 'boolean') return v;
  if (v === 'true' || v === '1') return true;
  if (v === 'false' || v === '0') return false;
  return def;
}

function splitText(input: string, opts: Record<string, string | number | boolean>): string {
  const delimiter = getStr(opts, 'delimiter', ',');
  return input.split(delimiter).join('\n');
}

function joinLines(input: string, opts: Record<string, string | number | boolean>): string {
  const delimiter = getStr(opts, 'delimiter', ',');
  return input.split('\n').join(delimiter);
}

function repeatText(input: string, opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 2);
  return Array(count).fill(input).join('');
}

function reverseChars(input: string): string {
  return input.split('').reverse().join('');
}

function truncateText(input: string, opts: Record<string, string | number | boolean>): string {
  const maxLength = getNum(opts, 'maxLength', 100);
  const suffix = getStr(opts, 'suffix', '...');
  if (input.length <= maxLength) return input;
  return input.slice(0, maxLength) + suffix;
}

function sliceText(input: string, opts: Record<string, string | number | boolean>): string {
  const start = getNum(opts, 'start', 0);
  const end = getNum(opts, 'end', 0);
  return end !== 0 ? input.slice(start, end) : input.slice(start);
}

function leftPad(input: string, opts: Record<string, string | number | boolean>): string {
  const length = getNum(opts, 'length', 10);
  const char = getStr(opts, 'char', ' ');
  return input.padStart(length, char);
}

function rightPad(input: string, opts: Record<string, string | number | boolean>): string {
  const length = getNum(opts, 'length', 10);
  const char = getStr(opts, 'char', ' ');
  return input.padEnd(length, char);
}

function leftAlign(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 80);
  return input.split('\n').map(line => line.padEnd(width, ' ').slice(0, width)).join('\n');
}

function rightAlign(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 80);
  return input.split('\n').map(line => line.padStart(width, ' ').slice(0, width)).join('\n');
}

function centerAlign(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 80);
  return input.split('\n').map(line => {
    if (line.length >= width) return line;
    const leftPadSize = Math.floor((width - line.length) / 2);
    return ' '.repeat(leftPadSize) + line + ' '.repeat(width - line.length - leftPadSize);
  }).join('\n');
}

function justifyText(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 80);
  return input.split('\n').map(line => {
    if (line.length >= width || !line.trim()) return line;
    const words = line.split(/\s+/);
    if (words.length === 1) return line.padEnd(width, ' ');
    const totalSpaces = width - words.join('').length;
    const gaps = words.length - 1;
    const spacePerGap = Math.floor(totalSpaces / gaps);
    const extraSpaces = totalSpaces % gaps;
    let result = words[0];
    for (let i = 1; i < words.length; i++) {
      const spaces = spacePerGap + (i <= extraSpaces ? 1 : 0);
      result += ' '.repeat(spaces) + words[i];
    }
    return result;
  }).join('\n');
}

function indentText(input: string, opts: Record<string, string | number | boolean>): string {
  const indent = getStr(opts, 'indent', '  ');
  return input.split('\n').map(line => indent + line).join('\n');
}

function unindentText(input: string): string {
  return input.split('\n').map(line => line.replace(/^[ \t]+/, '')).join('\n');
}

function addPrefixToLines(input: string, opts: Record<string, string | number | boolean>): string {
  const prefix = getStr(opts, 'prefix', '> ');
  return input.split('\n').map(line => prefix + line).join('\n');
}

function addSuffixToLines(input: string, opts: Record<string, string | number | boolean>): string {
  const suffix = getStr(opts, 'suffix', ' <');
  return input.split('\n').map(line => line + suffix).join('\n');
}

function removePrefixFromLines(input: string): string {
  return input.split('\n').map(line => line.replace(/^[^a-zA-Z0-9]*/, '')).join('\n');
}

function removeSuffixFromLines(input: string): string {
  return input.split('\n').map(line => line.replace(/[^a-zA-Z0-9]*$/, '')).join('\n');
}

function removeEmptyLines(input: string): string {
  return input.split('\n').filter(line => line.trim() !== '').join('\n');
}

function removeDuplicateLines(input: string): string {
  return Array.from(new Set(input.split('\n'))).join('\n');
}

function filterLines(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  const mode = getStr(opts, 'mode', 'contains');
  if (!term) return input;
  return input.split('\n').filter(line => {
    switch (mode) {
      case 'starts': return line.startsWith(term);
      case 'ends': return line.endsWith(term);
      case 'regex': try { return new RegExp(term).test(line); } catch { return false; }
      default: return line.includes(term);
    }
  }).join('\n');
}

function sortLines(input: string, opts: Record<string, string | number | boolean>): string {
  const order = getStr(opts, 'order', 'asc');
  const lines = input.split('\n');
  lines.sort((a, b) => a.localeCompare(b));
  return (order === 'desc' ? lines.reverse() : lines).join('\n');
}

function reverseLines(input: string): string {
  return input.split('\n').reverse().join('\n');
}

function randomizeLines(input: string): string {
  const lines = input.split('\n');
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  return lines.join('\n');
}

function addLineNumbers(input: string, opts: Record<string, string | number | boolean>): string {
  const start = getNum(opts, 'start', 1);
  const separator = getStr(opts, 'separator', '. ');
  return input.split('\n').map((line, i) => `${start + i}${separator}${line}`).join('\n');
}

function removeLineNumbers(input: string): string {
  return input.split('\n').map(line => line.replace(/^\s*\d+[.\s)]*\s*/, '')).join('\n');
}

function countLines(input: string): string {
  const lines = input.split('\n');
  return String(lines.filter(l => l.trim() || l === '').length);
}

function unwrapLines(input: string): string {
  return input.split('\n').map(l => l.trim()).filter(Boolean).join(' ');
}

function wrapWords(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 80);
  const words = input.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (current.length + word.length + (current ? 1 : 0) <= width) {
      current = current ? current + ' ' + word : word;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.join('\n');
}

function reverseWords(input: string): string {
  return input.split(/\s+/).reverse().join(' ');
}

function swapLettersInWords(input: string): string {
  return input.split(/\s+/).map(word => {
    if (word.length < 2) return word;
    const chars = word.split('');
    const mid = Math.floor(chars.length / 2);
    for (let i = 0; i < mid; i++) {
      const swapIdx = chars.length - 1 - i;
      [chars[i], chars[swapIdx]] = [chars[swapIdx], chars[i]];
    }
    return chars.join('');
  }).join(' ');
}

function swapWords(input: string): string {
  const words = input.split(/\s+/);
  if (words.length < 2) return input;
  const mid = Math.floor(words.length / 2);
  for (let i = 0; i < mid; i++) {
    const swapIdx = words.length - 1 - i;
    [words[i], words[swapIdx]] = [words[swapIdx], words[i]];
  }
  return words.join(' ');
}

function duplicateWords(input: string): string {
  return input.split(/\s+/).map(w => w + ' ' + w).join(' ');
}

function removeWords(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  if (!term) return input;
  return input.split(/\s+/).filter(w => w !== term).join(' ');
}

function replaceWords(input: string, opts: Record<string, string | number | boolean>): string {
  const find = getStr(opts, 'find', '');
  const replace = getStr(opts, 'replace', '');
  if (!find) return input;
  return input.split(/\s+/).map(w => w === find ? replace : w).join(' ');
}

function addPrefixToWords(input: string, opts: Record<string, string | number | boolean>): string {
  const prefix = getStr(opts, 'prefix', '');
  return input.split(/\s+/).map(w => prefix + w).join(' ');
}

function addSuffixToWords(input: string, opts: Record<string, string | number | boolean>): string {
  const suffix = getStr(opts, 'suffix', '');
  return input.split(/\s+/).map(w => w + suffix).join(' ');
}

function removePrefixFromWords(input: string): string {
  return input.split(/\s+/).map(w => w.replace(/^[^a-zA-Z0-9]+/, '')).join(' ');
}

function removeSuffixFromWords(input: string): string {
  return input.split(/\s+/).map(w => w.replace(/[^a-zA-Z0-9]+$/, '')).join(' ');
}

function sortWords(input: string, opts: Record<string, string | number | boolean>): string {
  const order = getStr(opts, 'order', 'asc');
  const words = input.split(/\s+/);
  words.sort((a, b) => a.localeCompare(b));
  return (order === 'desc' ? words.reverse() : words).join(' ');
}

function randomizeWords(input: string): string {
  const words = input.split(/\s+/);
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words.join(' ');
}

function scrambleWords(input: string): string {
  return input.split(/\s+/).map(word => {
    if (word.length <= 3) return word;
    const chars = word.split('');
    const mid = chars.slice(1, -1);
    for (let i = mid.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mid[i], mid[j]] = [mid[j], mid[i]];
    }
    return chars[0] + mid.join('') + chars[chars.length - 1];
  }).join(' ');
}

function sortLettersInWords(input: string): string {
  return input.split(/\s+/).map(word => word.split('').sort().join('')).join(' ');
}

function randomizeLettersInWords(input: string): string {
  return input.split(/\s+/).map(word => {
    const chars = word.split('');
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join('');
  }).join(' ');
}

function removeRandomLetters(input: string, opts: Record<string, string | number | boolean>): string {
  const chance = parseFloat(getStr(opts, 'chance', '0.2'));
  return input.split('').filter(() => Math.random() >= chance).join('');
}

function duplicateLettersInWords(input: string): string {
  return input.split(/\s+/).map(word => word.split('').map(c => c + c).join('')).join(' ');
}

function eraseLettersFromWords(input: string, opts: Record<string, string | number | boolean>): string {
  const letters = getStr(opts, 'letters', '');
  if (!letters) return input;
  const regex = new RegExp(`[${letters.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]`, 'g');
  return input.split(/\s+/).map(word => word.replace(regex, '')).join(' ');
}

function eraseWordsFromText(input: string, opts: Record<string, string | number | boolean>): string {
  const wordsToErase = getStr(opts, 'wordsToErase', '');
  if (!wordsToErase) return input;
  const words = wordsToErase.split(/\s+/).filter(Boolean);
  return input.split(/\s+/).filter(w => !words.includes(w)).join(' ');
}

function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(s => s.trim());
}

function joinSentences(sentences: string[]): string {
  return sentences.join(' ');
}

function reverseSentences(input: string): string {
  return joinSentences(splitSentences(input).reverse());
}

function duplicateSentences(input: string): string {
  return joinSentences(splitSentences(input).flatMap(s => [s, s]));
}

function removeSentences(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  if (!term) return input;
  return joinSentences(splitSentences(input).filter(s => !s.includes(term)));
}

function sortSentences(input: string, opts: Record<string, string | number | boolean>): string {
  const order = getStr(opts, 'order', 'asc');
  const s = splitSentences(input);
  s.sort((a, b) => a.localeCompare(b));
  return joinSentences(order === 'desc' ? s.reverse() : s);
}

function randomizeSentences(input: string): string {
  const s = splitSentences(input);
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return joinSentences(s);
}

function filterSentences(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  const mode = getStr(opts, 'mode', 'contains');
  if (!term) return input;
  return joinSentences(splitSentences(input).filter(s => {
    switch (mode) {
      case 'regex': try { return new RegExp(term).test(s); } catch { return false; }
      default: return s.includes(term);
    }
  }));
}

function reverseParagraphs(input: string): string {
  return input.split(/\n\s*\n/).reverse().join('\n\n');
}

function randomizeParagraphs(input: string): string {
  const p = input.split(/\n\s*\n/);
  for (let i = p.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p.join('\n\n');
}

function sortParagraphs(input: string, opts: Record<string, string | number | boolean>): string {
  const order = getStr(opts, 'order', 'asc');
  const p = input.split(/\n\s*\n/);
  p.sort((a, b) => a.localeCompare(b));
  return (order === 'desc' ? p.reverse() : p).join('\n\n');
}

function filterParagraphs(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  if (!term) return input;
  return input.split(/\n\s*\n/).filter(p => p.includes(term)).join('\n\n');
}

function findReplace(input: string, opts: Record<string, string | number | boolean>): string {
  const find = getStr(opts, 'find', '');
  const replace = getStr(opts, 'replace', '');
  const useRegex = getBool(opts, 'useRegex', false);
  if (!find) return input;
  if (useRegex) {
    try {
      return input.replace(new RegExp(find, 'g'), replace);
    } catch {
      return input;
    }
  }
  return input.split(find).join(replace);
}

function extractFragment(input: string, opts: Record<string, string | number | boolean>): string {
  const startText = getStr(opts, 'find', '');
  const endText = getStr(opts, 'replace', '');
  if (!startText && !endText) return input;
  const startIdx = startText ? input.indexOf(startText) : 0;
  if (startIdx === -1) return '';
  const searchFrom = startIdx + (startText ? startText.length : 0);
  const endIdx = endText ? input.indexOf(endText, searchFrom) : input.length;
  if (endIdx === -1) return '';
  return input.slice(startIdx, endText ? endIdx + endText.length : endIdx);
}

function letterSum(input: string): number {
  let sum = 0;
  for (const c of input.toLowerCase()) {
    if (c >= 'a' && c <= 'z') sum += c.charCodeAt(0) - 96;
  }
  return sum;
}

function topLetters(input: string, opts: Record<string, string | number | boolean>): string {
  const topN = getNum(opts, 'topN', 10);
  const freq: Record<string, number> = {};
  for (const c of input.toLowerCase()) {
    if (c >= 'a' && c <= 'z') freq[c] = (freq[c] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([c, n]) => `${c}: ${n}`)
    .join('\n');
}

function topWords(input: string, opts: Record<string, string | number | boolean>): string {
  const topN = getNum(opts, 'topN', 10);
  const freq: Record<string, number> = {};
  for (const w of input.toLowerCase().split(/\s+/).filter(Boolean)) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([w, n]) => `${w}: ${n}`)
    .join('\n');
}

function entropy(input: string): number {
  const len = input.length;
  if (!len) return 0;
  const freq: Record<string, number> = {};
  for (const c of input) freq[c] = (freq[c] || 0) + 1;
  return -Object.values(freq).reduce((sum, count) => {
    const p = count / len;
    return sum + p * Math.log2(p);
  }, 0);
}

function wordCount(input: string): number {
  return input.split(/\s+/).filter(Boolean).length;
}

function uniqueWordsCount(input: string): number {
  return new Set(input.toLowerCase().split(/\s+/).filter(Boolean)).size;
}

function listDuplicateWords(input: string): string {
  const freq: Record<string, number> = {};
  for (const w of input.toLowerCase().split(/\s+/).filter(Boolean)) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq).filter(([_, c]) => c > 1).map(([w, c]) => `${w}: ${c}`).join('\n');
}

function uniqueLettersCount(input: string): number {
  return new Set(input.toLowerCase().replace(/[^a-z]/g, '').split('')).size;
}

function listDuplicateLetters(input: string): string {
  const freq: Record<string, number> = {};
  for (const c of input.toLowerCase().replace(/[^a-z]/g, '')) {
    freq[c] = (freq[c] || 0) + 1;
  }
  return Object.entries(freq).filter(([_, c]) => c > 1).map(([c, n]) => `${c}: ${n}`).join('\n');
}

function removeDuplicateWords(input: string): string {
  const seen = new Set<string>();
  return input.split(/\s+/).filter(w => {
    const low = w.toLowerCase();
    if (seen.has(low)) return false;
    seen.add(low);
    return true;
  }).join(' ');
}

function removeExtraSpaces(input: string): string {
  return input.replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/gm, '').trim();
}

function censorWords(input: string): string {
  return input.split(/\s+/).map(w => w.length <= 2 ? w : w[0] + '*'.repeat(w.length - 2) + w[w.length - 1]).join(' ');
}

function anonymizeText(input: string): string {
  return input.replace(/[a-zA-Z]/g, 'X').replace(/[0-9]/g, '#');
}

function removeLetters(input: string, opts: Record<string, string | number | boolean>): string {
  const letters = getStr(opts, 'letters', '');
  if (!letters) return input;
  const regex = new RegExp(`[${letters.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]`, 'g');
  return input.replace(regex, '');
}

function rot13(input: string): string {
  return input.replace(/[a-zA-Z]/g, c => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCharCode(((code - 65 + 13) % 26) + 65);
    if (code >= 97 && code <= 122) return String.fromCharCode(((code - 97 + 13) % 26) + 97);
    return c;
  });
}

function rot47(input: string): string {
  return input.replace(/[!-~]/g, c => {
    const code = c.charCodeAt(0);
    return String.fromCharCode(33 + ((code - 33 + 47) % 94));
  });
}

function textToBase(input: string, base: number): string {
  return input.split('').map(c => c.charCodeAt(0).toString(base)).join(' ');
}

function baseToText(input: string, base: number): string {
  return input.split(/\s+/).map(s => String.fromCharCode(parseInt(s, base))).join('');
}

function addQuotesToText(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  return q + input + q;
}

function removeQuotesFromText(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  return input.replace(new RegExp(`^${escapeRegex(q)}+|${escapeRegex(q)}+$`, 'g'), '');
}

function addQuotesToWords(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  return input.split(/\s+/).map(w => q + w + q).join(' ');
}

function removeQuotesFromWords(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  const re = new RegExp(escapeRegex(q), 'g');
  return input.split(/\s+/).map(w => w.replace(re, '')).join(' ');
}

function addQuotesToLines(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  return input.split('\n').map(l => q + l + q).join('\n');
}

function removeQuotesFromLines(input: string, opts: Record<string, string | number | boolean>): string {
  const q = getStr(opts, 'quoteChar', '"');
  const re = new RegExp(escapeRegex(q), 'g');
  return input.split('\n').map(l => l.replace(re, '')).join('\n');
}

const ZALGO_MARKS = [
  '\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0305', '\u0306', '\u0307', '\u0308',
  '\u0309', '\u030a', '\u030b', '\u030c', '\u030d', '\u030e', '\u030f', '\u0310', '\u0311',
  '\u0312', '\u0313', '\u0314', '\u0315', '\u0316', '\u0317', '\u0318', '\u0319', '\u031a',
  '\u031b', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0321', '\u0322', '\u0323',
  '\u0324', '\u0325', '\u0326', '\u0327', '\u0328', '\u0329', '\u032a', '\u032b', '\u032c',
  '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0334', '\u0335',
  '\u0336', '\u0337', '\u0338', '\u0339', '\u033a', '\u033b', '\u033c', '\u033d', '\u033e',
  '\u033f', '\u0340', '\u0341', '\u0342', '\u0343', '\u0344', '\u0345', '\u0346', '\u0347',
  '\u0348', '\u0349', '\u034a', '\u034b', '\u034c', '\u034d', '\u034e', '\u034f', '\u0350',
  '\u0351', '\u0352', '\u0353', '\u0354', '\u0355', '\u0356', '\u0357', '\u0358', '\u0359',
  '\u035a', '\u035b', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0361', '\u0362',
  '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369', '\u036a', '\u036b',
  '\u036c', '\u036d', '\u036e', '\u036f',
];

function zalgoText(input: string, opts: Record<string, string | number | boolean>): string {
  const intensity = getNum(opts, 'intensity', 3);
  return input.split('').map(c => {
    if (c === ' ' || c === '\n') return c;
    let result = c;
    const marks = Math.floor(Math.random() * intensity) + 1;
    for (let i = 0; i < marks; i++) {
      result += ZALGO_MARKS[Math.floor(Math.random() * ZALGO_MARKS.length)];
    }
    return result;
  }).join('');
}

function glitchText(input: string, opts: Record<string, string | number | boolean>): string {
  const intensity = parseFloat(getStr(opts, 'intensity', '0.1'));
  return input.split('').map(c => {
    if (Math.random() < intensity) {
      return String.fromCharCode(Math.floor(Math.random() * 65535));
    }
    return c;
  }).join('');
}

function scrollText(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 40);
  const lines: string[] = [];
  for (let i = 0; i <= input.length; i++) {
    const line = ' '.repeat(Math.max(0, width - i)) + input.slice(0, i);
    lines.push(line.slice(0, width));
  }
  return lines.join('\n');
}

function marqueeText(input: string, opts: Record<string, string | number | boolean>): string {
  const width = getNum(opts, 'width', 40);
  const lines: string[] = [];
  const padded = input + ' '.repeat(width);
  for (let i = 0; i < padded.length; i++) {
    lines.push(padded.slice(i, i + width));
  }
  return lines.join('\n');
}

function zigzagText(input: string, opts: Record<string, string | number | boolean>): string {
  const height = getNum(opts, 'height', 3);
  const lines: string[] = [];
  for (let row = 0; row < height; row++) {
    let line = '';
    for (let i = 0; i < input.length; i++) {
      const col = i % (height * 2 - 2) || 0;
      const pos = col < height ? col : height * 2 - 2 - col;
      line += pos === row ? input[i] : ' ';
    }
    lines.push(line);
  }
  return lines.join('\n');
}

function drawBox(input: string): string {
  const lines = input.split('\n');
  const maxWidth = Math.max(...lines.map(l => l.length));
  const top = '\u250c' + '\u2500'.repeat(maxWidth + 2) + '\u2510';
  const middle = lines.map(l => '\u2502 ' + l + ' '.repeat(maxWidth - l.length) + ' \u2502').join('\n');
  const bottom = '\u2514' + '\u2500'.repeat(maxWidth + 2) + '\u2518';
  return top + '\n' + middle + '\n' + bottom;
}

const BOLD_MAP: Record<string, string> = {};
const ITALIC_MAP: Record<string, string> = {};
const CURSIVE_MAP: Record<string, string> = {};
const SUPERSCRIPT_MAP: Record<string, string> = {};
const SUBSCRIPT_MAP: Record<string, string> = {};
const TINY_MAP: Record<string, string> = {};

function initFontMaps() {
  const bold = {
    'a': '\uD835\uDDC4', 'b': '\uD835\uDDC5', 'c': '\uD835\uDDC6', 'd': '\uD835\uDDC7',
    'e': '\uD835\uDDC8', 'f': '\uD835\uDDC9', 'g': '\uD835\uDDCA', 'h': '\uD835\uDDCB',
    'i': '\uD835\uDDCC', 'j': '\uD835\uDDCD', 'k': '\uD835\uDDCE', 'l': '\uD835\uDDCF',
    'm': '\uD835\uDDD0', 'n': '\uD835\uDDD1', 'o': '\uD835\uDDD2', 'p': '\uD835\uDDD3',
    'q': '\uD835\uDDD4', 'r': '\uD835\uDDD5', 's': '\uD835\uDDD6', 't': '\uD835\uDDD7',
    'u': '\uD835\uDDD8', 'v': '\uD835\uDDD9', 'w': '\uD835\uDDDA', 'x': '\uD835\uDDDB',
    'y': '\uD835\uDDDC', 'z': '\uD835\uDDDD',
    'A': '\uD835\uDDC0', 'B': '\uD835\uDDC1', 'C': '\uD835\uDDC2', 'D': '\uD835\uDDC3',
    'E': '\uD835\uDDC4', 'F': '\uD835\uDDC5', 'G': '\uD835\uDDC6', 'H': '\uD835\uDDC7',
    'I': '\uD835\uDDC8', 'J': '\uD835\uDDC9', 'K': '\uD835\uDDCA', 'L': '\uD835\uDDCB',
    'M': '\uD835\uDDCC', 'N': '\uD835\uDDCD', 'O': '\uD835\uDDCE', 'P': '\uD835\uDDCF',
    'Q': '\uD835\uDDD0', 'R': '\uD835\uDDD1', 'S': '\uD835\uDDD2', 'T': '\uD835\uDDD3',
    'U': '\uD835\uDDD4', 'V': '\uD835\uDDD5', 'W': '\uD835\uDDD6', 'X': '\uD835\uDDD7',
    'Y': '\uD835\uDDD8', 'Z': '\uD835\uDDD9',
  };
  Object.assign(BOLD_MAP, bold);

  const italic: Record<string, string> = {
    'a': '\uD835\uDDD6', 'b': '\uD835\uDDD7', 'c': '\uD835\uDDD8', 'd': '\uD835\uDDD9',
    'e': '\uD835\uDDDA', 'f': '\uD835\uDDDB', 'g': '\uD835\uDDDC', 'h': '\uD835\uDDDD',
    'i': '\uD835\uDDDE', 'j': '\uD835\uDDDF', 'k': '\uD835\uDDE0', 'l': '\uD835\uDDE1',
    'm': '\uD835\uDDE2', 'n': '\uD835\uDDE3', 'o': '\uD835\uDDE4', 'p': '\uD835\uDDE5',
    'q': '\uD835\uDDE6', 'r': '\uD835\uDDE7', 's': '\uD835\uDDE8', 't': '\uD835\uDDE9',
    'u': '\uD835\uDDEA', 'v': '\uD835\uDDEB', 'w': '\uD835\uDDEC', 'x': '\uD835\uDDED',
    'y': '\uD835\uDDEE', 'z': '\uD835\uDDEF',
    'A': '\uD835\uDDB4', 'B': '\uD835\uDDB5', 'C': '\uD835\uDDB6', 'D': '\uD835\uDDB7',
    'E': '\uD835\uDDB8', 'F': '\uD835\uDDB9', 'G': '\uD835\uDDBA', 'H': '\uD835\uDDBB',
    'I': '\uD835\uDDBC', 'J': '\uD835\uDDBD', 'K': '\uD835\uDDBE', 'L': '\uD835\uDDBF',
    'M': '\uD835\uDDC0', 'N': '\uD835\uDDC1', 'O': '\uD835\uDDC2', 'P': '\uD835\uDDC3',
    'Q': '\uD835\uDDC4', 'R': '\uD835\uDDC5', 'S': '\uD835\uDDC6', 'T': '\uD835\uDDC7',
    'U': '\uD835\uDDC8', 'V': '\uD835\uDDC9', 'W': '\uD835\uDDCA', 'X': '\uD835\uDDCB',
    'Y': '\uD835\uDDCC', 'Z': '\uD835\uDDCD',
  };
  Object.assign(ITALIC_MAP, italic);

  const superscript: Record<string, string> = {
    '0': '\u2070', '1': '\u00B9', '2': '\u00B2', '3': '\u00B3',
    '4': '\u2074', '5': '\u2075', '6': '\u2076', '7': '\u2077',
    '8': '\u2078', '9': '\u2079',
    'a': '\u1D43', 'b': '\u1D47', 'c': '\u1D9C', 'd': '\u1D48',
    'e': '\u1D49', 'f': '\u1DA0', 'g': '\u1D4D', 'h': '\u02B0',
    'i': '\u2071', 'j': '\u02B2', 'k': '\u1D4F', 'l': '\u02E1',
    'm': '\u1D50', 'n': '\u207F', 'o': '\u1D52', 'p': '\u1D56',
    'r': '\u02B3', 's': '\u02E2', 't': '\u1D57', 'u': '\u1D58',
    'v': '\u1D5B', 'w': '\u02B7', 'x': '\u02E3', 'y': '\u02B8',
    'z': '\u1DBB',
  };
  Object.assign(SUPERSCRIPT_MAP, superscript);

  const subscript: Record<string, string> = {
    '0': '\u2080', '1': '\u2081', '2': '\u2082', '3': '\u2083',
    '4': '\u2084', '5': '\u2085', '6': '\u2086', '7': '\u2087',
    '8': '\u2088', '9': '\u2089',
    'a': '\u1D43', 'e': '\u1D49', 'i': '\u1D62', 'o': '\u1D52',
    'u': '\u1D58', 'x': '\u2093', 'h': '\u2095', 'k': '\u2096',
    'l': '\u2097', 'm': '\u2098', 'n': '\u2099', 'p': '\u209A',
    's': '\u209B', 't': '\u209C',
  };
  Object.assign(SUBSCRIPT_MAP, subscript);

  const tiny: Record<string, string> = {
    'a': '\u1D00', 'b': '\u0299', 'c': '\u1D04', 'd': '\u1D05',
    'e': '\u1D07', 'f': '\uA730', 'g': '\u0262', 'h': '\u029C',
    'i': '\u026A', 'j': '\u1D0A', 'k': '\u1D0B', 'l': '\u029F',
    'm': '\u1D0D', 'n': '\u0274', 'o': '\u1D0F', 'p': '\u1D18',
    'q': '\uA7B3', 'r': '\u0280', 's': '\uA731', 't': '\u1D1B',
    'u': '\u1D1C', 'v': '\u1D20', 'w': '\u1D21', 'x': '\u02E3',
    'y': '\u028F', 'z': '\u1D22',
  };
  Object.assign(TINY_MAP, tiny);
}

initFontMaps();

const FONT_MAPS: Record<string, Record<string, string>> = {
  bold: BOLD_MAP,
  italic: ITALIC_MAP,
  cursive: CURSIVE_MAP,
  superscript: SUPERSCRIPT_MAP,
  subscript: SUBSCRIPT_MAP,
  tiny: TINY_MAP,
};

function convertFont(input: string, map: Record<string, string>): string {
  return input.split('').map(c => map[c] || c).join('');
}

function changeFont(input: string, opts: Record<string, string | number | boolean>): string {
  const font = getStr(opts, 'font', 'bold');
  const map = FONT_MAPS[font] || BOLD_MAP;
  return convertFont(input, map);
}

function removeFancyFont(input: string): string {
  const allMaps = [BOLD_MAP, ITALIC_MAP, CURSIVE_MAP, SUPERSCRIPT_MAP, SUBSCRIPT_MAP, TINY_MAP];
  const reverseMap: Record<string, string> = {};
  for (const map of allMaps) {
    for (const [key, val] of Object.entries(map)) {
      reverseMap[val] = key;
    }
  }
  return input.split('').map(c => reverseMap[c] || c).join('');
}

function shiftLetters(input: string, shift: number): string {
  return input.replace(/[a-zA-Z]/g, c => {
    const code = c.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + shift) % 26 + 26) % 26 + base);
  });
}

function replaceLettersInText(input: string, opts: Record<string, string | number | boolean>): string {
  const find = getStr(opts, 'find', '');
  const replace = getStr(opts, 'replace', '');
  if (!find) return input;
  const regex = new RegExp(`[${escapeRegex(find)}]`, 'g');
  return input.replace(regex, replace);
}

const WORD_DIGIT_MAP: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4,
  five: 5, six: 6, seven: 7, eight: 8, nine: 9,
};

const DIGIT_WORD_MAP: Record<number, string> = {
  0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four',
  5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine',
};

const LOREM_IPSUM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'dolor', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'eu', 'fugiat', 'nulla', 'pariatur',
  'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa',
  'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum',
];

function generateFakeText(opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 50);
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(LOREM_IPSUM_WORDS[Math.floor(Math.random() * LOREM_IPSUM_WORDS.length)]);
  }
  return words.join(' ');
}

function unfakeText(input: string): string {
  return input;
}

function checkFakeText(input: string): boolean {
  const words = input.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return false;
  const fakeCount = words.filter(w => LOREM_IPSUM_WORDS.includes(w)).length;
  return fakeCount / words.length > 0.5;
}

const MORSE_MAP: Record<string, string> = {
  'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.',
  'f': '..-.', 'g': '--.', 'h': '....', 'i': '..', 'j': '.---',
  'k': '-.-', 'l': '.-..', 'm': '--', 'n': '-.', 'o': '---',
  'p': '.--.', 'q': '--.-', 'r': '.-.', 's': '...', 't': '-',
  'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-', 'y': '-.--', 'z': '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--',
  '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...',
  ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-',
  '"': '.-..-.', '$': '...-..-', '@': '.--.-.', ' ': '/',
};

const MORSE_REVERSE: Record<string, string> = {};
for (const [k, v] of Object.entries(MORSE_MAP)) MORSE_REVERSE[v] = k;

function textToMorse(input: string): string {
  return input.toLowerCase().split('').map(c => MORSE_MAP[c] || c).join(' ');
}

function morseToText(input: string): string {
  return input.split(/\s+/).map(s => MORSE_REVERSE[s] || s).join('');
}

function addRandomWords(input: string, opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 3);
  const words = [input];
  for (let i = 0; i < count; i++) {
    words.push(LOREM_IPSUM_WORDS[Math.floor(Math.random() * LOREM_IPSUM_WORDS.length)]);
  }
  return words.join(' ');
}

function addRandomLetters(input: string, opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 3);
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  return input.split(/\s+/).map(word => {
    for (let i = 0; i < count; i++) {
      const pos = Math.floor(Math.random() * (word.length + 1));
      word = word.slice(0, pos) + chars[Math.floor(Math.random() * chars.length)] + word.slice(pos);
    }
    return word;
  }).join(' ');
}

function introduceErrors(input: string, opts: Record<string, string | number | boolean>): string {
  const rate = parseFloat(getStr(opts, 'rate', '0.1'));
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  return input.split('').map(c => {
    if (Math.random() < rate) {
      if (Math.random() < 0.5) {
        return chars[Math.floor(Math.random() * chars.length)];
      } else {
        return '';
      }
    }
    return c;
  }).join('');
}

function insertSymbols(input: string, opts: Record<string, string | number | boolean>): string {
  const symbol = getStr(opts, 'symbol', '-');
  return input.split('').join(symbol);
}

function addSymbolsAround(input: string, opts: Record<string, string | number | boolean>): string {
  const symbol = getStr(opts, 'symbol', '*');
  return input.split('').map(c => symbol + c + symbol).join('');
}

function addSymbolsAroundWords(input: string, opts: Record<string, string | number | boolean>): string {
  const symbol = getStr(opts, 'symbol', '*');
  return input.split(/\s+/).map(w => symbol + w + symbol).join(' ');
}

function removeSymbolsAroundWords(input: string): string {
  return input.split(/\s+/).map(w => w.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '')).join(' ');
}

function removeRandomSymbols(input: string, opts: Record<string, string | number | boolean>): string {
  const chance = parseFloat(getStr(opts, 'chance', '0.2'));
  return input.split('').filter(c => {
    if (/[a-zA-Z0-9\s]/.test(c)) return true;
    return Math.random() >= chance;
  }).join('');
}

function sortSymbols(input: string): string {
  const symbols = input.replace(/[a-zA-Z0-9\s]/g, '').split('').sort().join('');
  const letters = input.replace(/[^a-zA-Z0-9\s]/g, '');
  return letters + symbols;
}

function highlightLetters(input: string, opts: Record<string, string | number | boolean>): string {
  const letters = getStr(opts, 'letters', '');
  if (!letters) return input;
  const set = new Set(letters.toLowerCase().split(''));
  return input.split('').map(c => set.has(c.toLowerCase()) ? `[${c}]` : c).join('');
}

function highlightWords(input: string, opts: Record<string, string | number | boolean>): string {
  const term = getStr(opts, 'term', '');
  if (!term) return input;
  return input.split(/\b/).map(w => w === term ? `[${w}]` : w).join('');
}

function highlightPatterns(input: string, opts: Record<string, string | number | boolean>): string {
  const pattern = getStr(opts, 'pattern', '');
  if (!pattern) return input;
  try {
    return input.replace(new RegExp(`(${pattern})`, 'g'), '[$1]');
  } catch {
    return input;
  }
}

function highlightSentences(input: string): string {
  return input.replace(/[^.!?\n]+[.!?]*/g, '[$&]');
}

function visualizeStructure(input: string): string {
  return input
    .replace(/\n{2,}/g, '\n\u00B6\n')
    .replace(/\n/g, '\u21B5\n')
    .replace(/ /g, '\u00B7');
}

function changeAlphabet(input: string, opts: Record<string, string | number | boolean>): string {
  const fromAlphabet = getStr(opts, 'fromAlphabet', '');
  const toAlphabet = getStr(opts, 'toAlphabet', '');
  if (!fromAlphabet || !toAlphabet) return input;
  const map: Record<string, string> = {};
  for (let i = 0; i < fromAlphabet.length && i < toAlphabet.length; i++) {
    map[fromAlphabet[i]] = toAlphabet[i];
  }
  return input.split('').map(c => map[c] || c).join('');
}

function ngramsOperation(input: string, n: number): string {
  const chars = input.replace(/\s+/g, '');
  const ngrams: string[] = [];
  for (let i = 0; i <= chars.length - n; i++) {
    ngrams.push(chars.slice(i, i + n));
  }
  return ngrams.join('\n');
}

function skipgramsOperation(input: string, opts: Record<string, string | number | boolean>): string {
  const n = getNum(opts, 'n', 3);
  const skip = getNum(opts, 'skip', 1);
  const chars = input.replace(/\s+/g, '');
  const ngrams: string[] = [];
  for (let i = 0; i <= chars.length - n - skip; i++) {
    let gram = '';
    for (let j = 0; j < n; j++) {
      gram += chars[i + j * (skip + 1)];
    }
    ngrams.push(gram);
  }
  return ngrams.join('\n');
}

function addLineBreaks(input: string, opts: Record<string, string | number | boolean>): string {
  const interval = getNum(opts, 'interval', 80);
  const result: string[] = [];
  for (let i = 0; i < input.length; i += interval) {
    result.push(input.slice(i, i + interval));
  }
  return result.join('\n');
}

function niceColumns(input: string, opts: Record<string, string | number | boolean>): string {
  const columns = getNum(opts, 'columns', 4);
  const words = input.split(/\s+/).filter(Boolean);
  const rows = Math.ceil(words.length / columns);
  const grid: string[][] = [];
  for (let r = 0; r < rows; r++) {
    grid.push(words.slice(r * columns, (r + 1) * columns));
  }
  return grid.map(row => row.join('\t')).join('\n');
}

function rotateText(input: string, opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 1);
  const n = ((count % input.length) + input.length) % input.length;
  return input.slice(n) + input.slice(0, n);
}

function randomText(opts: Record<string, string | number | boolean>): string {
  const count = getNum(opts, 'count', 20);
  const charset = getStr(opts, 'charset', 'abcdefghijklmnopqrstuvwxyz');
  let result = '';
  for (let i = 0; i < count; i++) {
    result += charset[Math.floor(Math.random() * charset.length)];
  }
  return result;
}

function complexity(input: string): number {
  if (!input) return 0;
  const uniqueChars = new Set(input).size;
  const entropyVal = entropy(input);
  const words = wordCount(input);
  return Math.round(entropyVal * uniqueChars * (1 + Math.log2(words + 1)) * 100) / 100;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
