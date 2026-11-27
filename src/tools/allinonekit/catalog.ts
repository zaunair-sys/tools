import type { ToolWithCategory } from '../tools.types';

export interface AllInOneKitCatalogEntry {
  category: string
  label: string
  href: string
  description: string
  toolPath?: string
}

export const allinonekitCatalog: AllInOneKitCatalogEntry[] = [
  {
    category: 'Multimedia',
    label: 'audio convertor',
    href: '/audio-converter',
    description: 'Convert Audio in multiple Formate',
  },
  {
    category: 'Multimedia',
    label: 'image convertor',
    href: '/image-converter',
    description: 'Convert Images in multiple Formate',
  },
  {
    category: 'Multimedia',
    label: 'video convertor',
    href: '/video-converter',
    description: 'Convert Video in multiple Formate',
  },
  {
    category: 'Multimedia',
    label: 'video to image convertor',
    href: '/video-to-image-converter',
    description: 'Convert Video in Images',
  },

  {
    category: 'QR Code',
    label: 'email qrcode',
    href: '/email-qrcode',
    description: 'Convert your texts into Bionic Reading mode to read them faster than before',
  },
  {
    category: 'QR Code',
    label: 'link qrcode',
    href: '/link-qrcode',
    description: 'Convert your text or string to uppercase, lowercase, title case & sentence case',
  },
  {
    category: 'QR Code',
    label: 'sms qrcode',
    href: '/sms-qrcode',
    description: 'Enter binary code to convert it into readable text. Ensure the binary is separated by spaces for accurate conversion.',
  },
  {
    category: 'QR Code',
    label: 'text qrcode',
    href: '/text-qrcode',
    description: 'enerate clean and customizable slugs from your text with advanced options like removing numbers, changing case, and selecting separators. Simple, fast, and perfect for your SEO needs.',
  },
  {
    category: 'QR Code',
    label: 'vcard qrcode',
    href: '/vcard-qrcode',
    description: 'Convert your Morse Code input into readable text. Ensure proper formatting with spaces between letters and double spaces between words.',
  },
  {
    category: 'QR Code',
    label: 'whatsapp qrcode',
    href: '/whatsapp-qrcode',
    description: 'Quickly sort a list of words in either ascending or descending order. Use this tool for better organization, SEO, or content management.',
  },
  {
    category: 'QR Code',
    label: 'wifi qrcode',
    href: '/wifi-qrcode',
    description: 'Generate clean and customizable slugs from your text with advanced options like removing numbers, changing case, and selecting separators. Simple, fast, and perfect for your SEO needs.',
  },

  {
    category: 'signature generators',
    label: 'draw signature',
    href: '/draw-signature',
    description: 'Draw and save your signature.',
  },

  {
    category: 'calculator',
    label: 'age calculator',
    href: '/calculator/age-calculator',
    description: 'Calculate your age by entering your date of birth.',
  },
  {
    category: 'calculator',
    label: 'bmi calculator',
    href: '/calculator/bmi-calculator',
    description: 'Determine your Body Mass Index (BMI) based on your height and weight.',
  },
  {
    category: 'calculator',
    label: 'body fat calculator',
    href: '/calculator/body-fat-calculator',
    description: 'Calculate your body fat percentage using various inputs.',
  },
  {
    category: 'calculator',
    label: 'calories calculator',
    href: '/calculator/calories-calculator',
    description: 'Estimate the number of calories you need to maintain, lose, or gain weight.',
  },
  {
    category: 'calculator',
    label: 'electricity calculator',
    href: '/calculator/electricity-calculator',
    description: 'Calculate your electricity consumption and cost based on usage.',
  },
  {
    category: 'calculator',
    label: 'length calculator',
    href: '/calculator/length-calculator',
    description: 'Convert between different units of length, such as meters, feet, and inches.',
  },
  {
    category: 'calculator',
    label: 'loan calculator',
    href: '/calculator/loan-calculator',
    description: 'Calculate loan repayments based on interest rate, loan amount, and term.',
  },
  {
    category: 'calculator',
    label: 'mortgage calculator',
    href: '/calculator/mortgage-calculator',
    description: 'Estimate your monthly mortgage payments based on loan details.',
  },
  {
    category: 'calculator',
    label: 'ovulation calculator',
    href: '/calculator/ovulation-calculator',
    description: 'Predict your ovulation days and track your fertility cycle.',
  },
  {
    category: 'calculator',
    label: 'patio calculator',
    href: '/calculator/patio-calculator',
    description: 'Calculate the materials needed for building a patio of given dimensions.',
  },
  {
    category: 'calculator',
    label: 'paypal fee calculator',
    href: '/calculator/paypal-fee-calculator',
    description: 'Calculate the fees PayPal charges for transactions.',
  },
  {
    category: 'calculator',
    label: 'percentage calculator',
    href: '/calculator/percentage-calculator',
    description: 'Calculate percentages, percentage increase or decrease, and more.',
    toolPath: '/percentage-calculator',
  },
  {
    category: 'calculator',
    label: 'sales tax calculator',
    href: '/calculator/sales-tax-calculator',
    description: 'Calculate sales tax for different products or services.',
  },
  {
    category: 'calculator',
    label: 'scientific calculator',
    href: '/calculator/scientific-calculator',
    description: 'Perform advanced mathematical calculations and functions.',
    toolPath: '/math-evaluator',
  },
  {
    category: 'calculator',
    label: 'speed calculator',
    href: '/calculator/speed-calculator',
    description: 'Calculate speed, distance, or time based on two inputs.',
  },
  {
    category: 'calculator',
    label: 'stripe fee calculator',
    href: '/calculator/stripe-fee-calculator',
    description: 'Calculate the fees Stripe charges for transactions.',
  },
  {
    category: 'calculator',
    label: 'temperature calculator',
    href: '/calculator/temperature-calculator',
    description: 'Convert between different temperature units, like Celsius and Fahrenheit.',
    toolPath: '/temperature-converter',
  },
  {
    category: 'calculator',
    label: 'tile calculator',
    href: '/calculator/tile-calculator',
    description: 'Estimate the number of tiles needed for a flooring or wall area.',
  },
  {
    category: 'calculator',
    label: 'time calculator',
    href: '/calculator/time-calculator',
    description: 'Add, subtract, or calculate differences between times.',
  },
  {
    category: 'calculator',
    label: 'VAT calculator',
    href: '/calculator/vat-calculator',
    description: 'Calculate the Value Added Tax (VAT) for goods or services.',
  },
  {
    category: 'calculator',
    label: 'volume calculator',
    href: '/calculator/volume-calculator',
    description: 'Convert between different units of volume, such as liters and gallons.',
  },
  {
    category: 'calculator',
    label: 'weight calculator',
    href: '/calculator/weight-calculator',
    description: 'Convert between different units of weight, such as kilograms and pounds.',
  },

  {
    category: 'color picker',
    label: 'color picker',
    href: '/color-picker',
    description: 'Pick and convert colors.',
    toolPath: '/color-converter',
  },

  {
    category: 'password generator',
    label: 'password generator',
    href: '/password-generator',
    description: 'Generate secure random passwords.',
  },

  {
    category: 'text tools',
    label: 'bionic reading converter',
    href: '/text-tools/bionic-reading-converter',
    description: 'Convert your texts into Bionic Reading mode to read them faster than before',
  },
  {
    category: 'text tools',
    label: 'case convertor',
    href: '/text-tools/case-convertor',
    description: 'Convert your text or string to uppercase, lowercase, title case & sentence case',
    toolPath: '/case-converter',
  },
  {
    category: 'text tools',
    label: 'convert binary to text',
    href: '/text-tools/convert-binary-to-text',
    description: 'Enter binary code to convert it into readable text. Ensure the binary is separated by spaces for accurate conversion.',
    toolPath: '/text-to-binary',
  },
  {
    category: 'text tools',
    label: 'convert text to binary',
    href: '/text-tools/convert-text-to-binary',
    description: 'Generate clean and customizable slugs from your text with advanced options like removing numbers, changing case, and selecting separators. Simple, fast, and perfect for your SEO needs.',
    toolPath: '/text-to-binary',
  },
  {
    category: 'text tools',
    label: 'converter morse code to text',
    href: '/text-tools/converter-morse-code-to-text',
    description: 'Convert your Morse Code input into readable text. Ensure proper formatting with spaces between letters and double spaces between words.',
    toolPath: '/morse-code',
  },
  {
    category: 'text tools',
    label: 'converter text to morse code',
    href: '/text-tools/converter-text-to-morse-code',
    description: 'Quickly sort a list of words in either ascending or descending order. Use this tool for better organization, SEO, or content management.',
    toolPath: '/morse-code',
  },
  {
    category: 'text tools',
    label: 'multi line slug generator',
    href: '/text-tools/multi-line-slug-generator',
    description: 'Generate clean and customizable slugs from your text with advanced options like removing numbers, changing case, and selecting separators. Simple, fast, and perfect for your SEO needs.',
    toolPath: '/slugify-string',
  },
  {
    category: 'text tools',
    label: 'multiple whitespace remover',
    href: '/text-tools/multiple-whitespace-remover',
    description: 'Enter binary code to convert it into readable text. Ensure the binary is separated by spaces for accurate conversion',
    toolPath: '/text-cleanup',
  },
  {
    category: 'text tools',
    label: 'replace word from text',
    href: '/text-tools/replace-word-from-text',
    description: 'Quickly replace words in a text for better organization, SEO, or content management',
    toolPath: '/find-replace',
  },
  {
    category: 'text tools',
    label: 'sort text',
    href: '/text-tools/sort-text',
    description: 'Quickly sort a list of words in either ascending or descending order. Use this tool for better organization, SEO, or content management',
    toolPath: '/text-lines',
  },
  {
    category: 'text tools',
    label: 'text to handwriting converter',
    href: '/text-tools/text-to-handwriting-converter',
    description: 'Convert text into handwriting styles.',
    toolPath: '/font-styles',
  },
  {
    category: 'text tools',
    label: 'word frequency checker',
    href: '/text-tools/word-frequency-checker',
    description: 'Analyze the frequency of each word in your text for better insights and organization.',
    toolPath: '/text-ngrams',
  },
  {
    category: 'text tools',
    label: 'words count',
    href: '/text-tools/words-count',
    description: 'Analyze text to calculate word count, number count, character count, and line count.',
    toolPath: '/text-statistics',
  },

  {
    category: 'compiler',
    label: 'c++ compiler',
    href: '/cpp-compiler',
    description: 'Compile and run C++ code online.',
  },
  {
    category: 'compiler',
    label: 'javascript compiler',
    href: '/javascript-compiler',
    description: 'Compile and run JavaScript code online.',
  },
  {
    category: 'compiler',
    label: 'python compiler',
    href: '/python-compiler',
    description: 'Compile and run Python code online.',
  },

  {
    category: 'SEO Tools',
    label: 'youtube tag generator',
    href: '/youtube-tag-generator',
    description: 'Generate relevant YouTube tags for your videos.',
  },

  {
    category: 'PDF Tools',
    label: 'merge pdf',
    href: '/merge-pdf',
    description: 'Combine multiple PDF files into a single document quickly and easily.',
    toolPath: '/merge-pdf',
  },
  {
    category: 'PDF Tools',
    label: 'split pdf',
    href: '/split-pdf',
    description: 'Divide a PDF file into multiple smaller files by page range or custom selection.',
    toolPath: '/split-pdf',
  },
  {
    category: 'PDF Tools',
    label: 'pdf compressor',
    href: '/pdf-compressor',
    description: 'Reduce PDF file size without losing quality. Perfect for email attachments and storage.',
    toolPath: '/compress-pdf',
  },
  {
    category: 'PDF Tools',
    label: 'watermark pdf',
    href: '/watermark-pdf',
    description: 'Add text or image watermarks to your PDF documents for branding and protection.',
    toolPath: '/add-watermark',
  },
  {
    category: 'PDF Tools',
    label: 'delete pdf pages',
    href: '/delete-pdf-pages',
    description: 'Remove unwanted pages from your PDF documents with just a few clicks.',
    toolPath: '/remove-pdf-pages',
  },
];

export const allinonekitCatalogByPath = new Map(allinonekitCatalog.map(entry => [entry.href, entry]));

export function getCatalogTool(tool: ToolWithCategory) {
  return allinonekitCatalog.find(entry => entry.href === tool.path);
}
