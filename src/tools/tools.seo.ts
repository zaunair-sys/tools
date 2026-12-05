interface ToolSeoInput {
  name: string
  description: string
  category: string
  keywords: string[]
  relatedTools: { name: string }[]
}

interface SeoSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

interface CategoryProfile {
  audience: string
  sections: SeoSection[]
  steps: string[]
}

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inlineSentence(value: string): string {
  const trimmed = value.trim().replace(/[.]+$/, '');
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
}

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}

const cryptoProfile: CategoryProfile = {
  audience: 'developers, security engineers, system administrators, and privacy-conscious users',
  sections: [
    {
      heading: 'Why local cryptographic processing matters',
      paragraphs: [
        'Security tasks usually involve values that should not be shared: passwords, API keys, tokens, and private identifiers. With {tool}, the calculation happens inside your browser, so the value you enter stays on your own machine instead of travelling to an external service.',
        'That does not replace a full security review, but it does remove one unnecessary point of exposure. For quick checks, test vectors, and development work, keeping the data local is a simple improvement over copying secrets into a third-party website.',
      ],
    },
    {
      heading: 'Security tasks this page supports',
      paragraphs: [
        '{tool} is built around the job described on this page: {description}. It is a focused utility rather than a broad security suite, so you can complete the task, review the result, and move on without learning a large interface.',
      ],
      list: [
        'Preparing sample values for tests, documentation, and local development.',
        'Checking how an algorithm or encoding behaves before using it in code.',
        'Comparing outputs when debugging authentication or data integrity issues.',
        'Generating placeholders that are safe to use outside production systems.',
        'Learning how a security concept works with visible inputs and outputs.',
      ],
    },
    {
      heading: 'Working safely with secrets',
      paragraphs: [
        'Avoid using sample values from any online tool in production. Real systems need strong, randomly generated secrets, and those secrets should be created and stored using the tools your platform recommends.',
        'Clear sensitive values from the clipboard when you are done, and avoid leaving them in screenshots, chat messages, or issue trackers. On a shared computer, close the page after use so the input is not left on screen.',
      ],
    },
    {
      heading: 'Fitting this tool into a security workflow',
      paragraphs: [
        'A practical workflow is to generate or transform the value with {tool}, compare the result against a known-good example, and then move it into your code or configuration. If the output is unexpected, check the algorithm, encoding, and input format before changing anything else.',
        'For anything that protects real accounts or production data, confirm the result with the official library for your platform. Local tools are excellent for verification and learning, but production security still depends on trusted implementations and good key management.',
      ],
    },
    {
      heading: 'Reading and reusing the output',
      paragraphs: [
        'Cryptographic output has a predictable shape. A hash keeps a fixed length, an encoded value uses a restricted character set, and a key or signature may include a short header. When the shape is wrong, the usual cause is that the selected operation does not match the value you supplied.',
        'Check the first and last few characters of the result. A hexadecimal hash should contain only the digits 0 to 9 and the letters a to f, while a base64 value may end with one or two padding characters when its length is not a multiple of three.',
        'If the value will be pasted into another system, confirm the expected case, encoding, and line wrapping. Some libraries accept upper-case hex while others expect lower-case, and a wrapped value with line breaks can fail in a single-line field.',
        'Save a short note of the algorithm and options next to any result you keep. Weeks later, a value without that context is hard to reproduce, and a teammate cannot tell whether two outputs should match.',
        'For repeatable checks, store the input, the selected options, and the expected output together as a small test case. That trio is enough to confirm the tool and your own code keep producing the same result after an update.',
      ],
    },
  ],
  steps: [
    'Open {tool} and choose the algorithm or option that matches your goal.',
    'Paste the value you want to process, such as a string, key, or token.',
    'Run the tool and review the output for the expected length and format.',
    'Compare the result with a known-good example if accuracy matters.',
    'Copy the value into your project or notes, then clear the clipboard.',
  ],
};

const pdfProfile: CategoryProfile = {
  audience: 'office workers, students, designers, administrators, and developers',
  sections: [
    {
      heading: 'Working with documents without uploading them',
      paragraphs: [
        'PDFs often contain contracts, invoices, reports, and personal records. Sending those files to an unknown server just to remove a page or add a signature creates avoidable risk. {tool} works on the file in your browser, so the document stays on your device.',
        'The result is a simpler workflow: choose the file, apply the operation, review the output, and save it under a new name. You keep the original document and decide exactly what leaves your computer.',
      ],
    },
    {
      heading: 'Everyday document tasks',
      paragraphs: [
        'This page focuses on one part of document work: {description}. You can use it as a single step before printing, sharing, or archiving a file.',
      ],
      list: [
        'Preparing a document for email by reducing size or removing unnecessary pages.',
        'Reorganising pages before sending a report to a client or colleague.',
        'Adding protective or identifying elements before distribution.',
        'Preparing a scanned document for storage or review.',
        'Checking the result before replacing an important original file.',
      ],
    },
    {
      heading: 'Protecting sensitive documents',
      paragraphs: [
        'Keep a copy of the original file until you have inspected the output. Some PDF operations are difficult to reverse, especially page removal, redaction, and strong compression.',
        'If a document contains personal or confidential information, work on a device you control and avoid leaving exported files in shared folders. For regulated material, follow your organisation retention and sharing rules.',
      ],
    },
    {
      heading: 'Preparing files for sharing and archiving',
      paragraphs: [
        'Before sending a document, check page order, orientation, and readability at full size. Compression can make a file easier to email, but aggressive settings may make small text or detailed images harder to read.',
        'Use clear file names that describe the content and version. When a document is part of a formal record, confirm that the output still opens correctly in the applications your recipients use.',
      ],
    },
    {
      heading: 'Checking the result before you rely on it',
      paragraphs: [
        'Open the exported file in the same viewer your recipients are likely to use, not only the browser where it was created. Fonts, form fields, and annotations can render differently across viewers, and a problem that is invisible on one screen may be obvious on another.',
        'Scroll through every page at a readable zoom level and confirm that nothing important was clipped at the edges. Adding or removing pages can shift the layout, so check headers, footers, page numbers, and signatures that must stay aligned.',
        'For documents that will be printed, inspect the margins and the order of pages before sending them to a printer or print shop. A file that reads well on screen can still waste paper if duplex settings or page orientation are wrong.',
        'If the file contains forms or links, test them after the operation. Some transformations flatten interactive elements, which is fine for archiving but not for a document that people still need to fill in or navigate.',
        'Keep the exported file separate from the original until the review is complete. Renaming the new version rather than overwriting the source gives you a safe point to return to if a detail is missing.',
      ],
      list: [
        'Compare the page count before and after the operation.',
        'Confirm that text is selectable when you expect to search or copy it.',
        'Check file size if the document must fit an email or upload limit.',
      ],
    },
  ],
  steps: [
    'Open {tool} and select the PDF file you want to work with.',
    'Choose the page range or options that match your goal.',
    'Run the operation and wait for the browser to finish processing.',
    'Review the output at full size to confirm the content and layout.',
    'Download the result and keep the original file as a backup.',
  ],
};

const converterProfile: CategoryProfile = {
  audience: 'developers, analysts, students, and anyone who moves data between tools',
  sections: [
    {
      heading: 'Why format conversion matters',
      paragraphs: [
        'Different systems expect different formats. A value that works in a spreadsheet may need to become JSON for an API, or a list may need to become comma-separated text for a report. {tool} handles that change so you do not have to rewrite it by hand.',
        'Because the conversion runs locally, the content stays on your device. That makes the tool practical for internal configuration, sample data, and documents you would rather not upload.',
      ],
    },
    {
      heading: 'Where conversions fit in real projects',
      paragraphs: [
        'This particular tool is focused on a single conversion: {description}. It is most useful when you need a clean result quickly and want to verify it before using it elsewhere.',
      ],
      list: [
        'Preparing data for an API, database import, or configuration file.',
        'Turning a readable example into a format required by a specific platform.',
        'Checking how escaping and special characters are handled.',
        'Converting sample content for documentation and tutorials.',
        'Comparing two representations of the same value during debugging.',
      ],
    },
    {
      heading: 'Getting clean, predictable output',
      paragraphs: [
        'Start with a small sample and confirm that the output matches the destination format. Pay attention to quoting, escaping, line endings, and whitespace, because those details often cause import errors.',
        'If the result looks wrong, check for hidden characters, mixed line endings, or a value that the target format cannot represent. Fix the input first rather than editing the output by hand.',
      ],
    },
    {
      heading: 'Moving data between systems',
      paragraphs: [
        'Treat conversion as one step in a pipeline. Convert the value with {tool}, validate it in the destination system, and keep the original input until the new version is confirmed working.',
        'For repeatable workflows, document the exact settings and test them with representative samples. That reduces surprises when data changes or when a teammate repeats the process later.',
      ],
    },
    {
      heading: 'Spotting conversion mistakes early',
      paragraphs: [
        'Most conversion problems appear in the first few lines of output. Read those lines before you trust the rest of the result, because a wrong delimiter or a missing escape at the start usually repeats throughout the file.',
        'Watch for invisible characters that copy and paste can add, such as a trailing space, a non-breaking space, or a carriage return from an older text editor. These characters are easy to miss and often cause the destination system to reject an otherwise correct value.',
        'If the conversion supports several output modes, try the one closest to your target format and compare the result with the official example in that format documentation. That comparison catches small differences in quoting and nesting that are hard to see by eye.',
        'When the input is large, convert a representative slice first. Confirm that the slice imports cleanly, then apply the same settings to the full set so a single mistake does not spread through the entire output.',
        'Compare the output against the official example for the target format rather than against a format you remember. Specifications change, and an old example can lead you to accept a value that a current parser rejects.',
        'Check how empty values and nulls are represented. Some formats require an explicit marker, while others omit the field entirely, and a mismatch here is a common cause of silent data loss.',
        'If the result is meant for a person to read, review the indentation and line wrapping as well as the values. Readable output is easier to review and reduces the chance that a formatting mistake survives to production.',
      ],
    },
  ],
  steps: [
    'Open {tool} and paste the content you want to convert.',
    'Select any options that affect the output format or escaping.',
    'Run the conversion and inspect a small part of the result first.',
    'Check that quotes, spaces, and line endings match the destination.',
    'Copy or download the output and keep the original input as a backup.',
  ],
};

const webProfile: CategoryProfile = {
  audience: 'front-end and back-end developers, SEO specialists, and technical marketers',
  sections: [
    {
      heading: 'Built for everyday web development',
      paragraphs: [
        'Web work is full of small, precise checks: encoding a query string, inspecting a token, confirming a status code, or preparing metadata. {tool} keeps one of those tasks in a focused page so you can complete it without leaving your workflow.',
        'The tool runs in your browser, which is important when the value you are checking contains session data, internal URLs, or unpublished content.',
      ],
    },
    {
      heading: 'Debugging requests and metadata',
      paragraphs: [
        'This page is designed for the specific task described here: {description}. It is useful during development, code review, and launch checks when you need to see exactly how a value is represented.',
      ],
      list: [
        'Inspecting how a browser or server will interpret an encoded value.',
        'Preparing links, redirects, and query strings for testing.',
        'Checking tokens, headers, and status information during integration work.',
        'Preparing metadata for a page, template, or content management system.',
        'Reproducing a bug with a small, isolated example.',
      ],
    },
    {
      heading: 'Preparing content for search and sharing',
      paragraphs: [
        'Search engines and social platforms read metadata in specific ways. When you prepare titles, descriptions, tags, or slugs, keep them accurate, readable, and within recommended limits.',
        'Use {tool} as a drafting aid, then review the result in context. A description that looks correct in a generator still needs to match the actual page content.',
      ],
    },
    {
      heading: 'Practical tips for web workflows',
      paragraphs: [
        'Test critical values in the environment where they will be used. Browsers, servers, and content management systems can differ in how they handle edge cases such as plus signs, spaces, and Unicode characters.',
        'Keep representative examples in your notes so you can re-check behavior after a dependency or configuration change. Small regressions in encoding or metadata can be easy to miss otherwise.',
      ],
    },
    {
      heading: 'Common web edge cases to test',
      paragraphs: [
        'Spaces, plus signs, ampersands, and non-Latin characters are the usual source of web surprises. A space may become a plus sign or an encoded triplet depending on the context, and the two forms are not interchangeable in every system.',
        'Double encoding is another frequent mistake. If a value is encoded once for a URL and then encoded again by a template layer, the receiving server decodes it only once and sees the wrong result. Inspect the value at each stage rather than only at the end.',
        'Relative and absolute URLs behave differently when moved between staging and production. Check the scheme, host, path, and query separately so you can confirm which part is responsible when a link breaks after deployment.',
        'When you change a redirect or canonical value, clear any cached copies in the browser and in your content delivery network before you judge the result. A stale cache can make a correct change appear broken for hours.',
        'Log the smallest failing example you can produce. A short URL with one unusual character is far easier to diagnose than a long address that hides the real problem in the middle.',
        'Keep the original and transformed values next to each other when reviewing a change. Seeing both sides at once makes it obvious whether a character was encoded, removed, or left untouched.',
        'When a fix works locally but fails in production, compare the environment rather than the value. A different web server, proxy, or framework version can change how the same input is handled.',
      ],
    },
  ],
  steps: [
    'Open {tool} and paste the value or content you want to inspect.',
    'Choose any options that affect encoding, formatting, or output.',
    'Run the tool and review the result carefully.',
    'Compare the output with the expected behavior in your application.',
    'Copy the value into your code, CMS, or test case.',
  ],
};

const mediaProfile: CategoryProfile = {
  audience: 'designers, marketers, content creators, and developers',
  sections: [
    {
      heading: 'Creating and converting visual assets',
      paragraphs: [
        'Visual assets often need a quick adjustment before they can be used: a different format, a cleaner size, a new colour value, or a simpler version for the web. {tool} handles one of those tasks without a full editing suite.',
        'Your files stay on your device while the tool works, which is helpful for client material, unpublished designs, and personal media.',
      ],
    },
    {
      heading: 'Where media tools help',
      paragraphs: [
        'This page is built for a specific media task: {description}. It is useful when you need a clean result quickly and do not want to open a large desktop application.',
      ],
      list: [
        'Preparing an asset for a website, presentation, or social post.',
        'Converting a file into a format another platform accepts.',
        'Creating graphics for documents, campaigns, or events.',
        'Checking colours and visual values for consistency.',
        'Producing a simple asset when a design tool is not available.',
      ],
    },
    {
      heading: 'Quality and compatibility',
      paragraphs: [
        'Start with the best source file you have. Converting a small or heavily compressed asset rarely improves quality, and repeated conversion can introduce visible artefacts.',
        'Check the output on the device and platform where it will be displayed. A file that looks fine on a desktop monitor may need different dimensions or contrast on a phone.',
      ],
    },
    {
      heading: 'Publishing media with confidence',
      paragraphs: [
        'Keep the original asset until the new version has been reviewed in context. Use descriptive file names and note any settings that affect quality or size.',
        'For anything public, follow the licensing terms of the source material and the platform guidelines. Test interactive assets such as QR codes with more than one scanner before publishing.',
      ],
    },
    {
      heading: 'Practical checks for visual output',
      paragraphs: [
        'View the result at the size it will actually appear. A graphic that looks sharp on a large monitor can look soft in a small social card, and fine details such as thin lines or small text may disappear at that scale.',
        'Compare the exported file with the original side by side, not from memory. Colour shifts, cropped edges, and lost transparency are easy to overlook when you only look at one version at a time.',
        'Check the file size against the limit of the place you will upload it. Many platforms recompress images on upload, so a file that meets the limit locally may still lose quality after the platform processes it.',
        'For assets that include text, confirm that the words are still legible after resizing. If the intended use spans several sizes, prepare a version for each size rather than scaling a single file up and down.',
        'Name exported files so the version and format are obvious. When several teammates share a folder, clear names prevent the wrong asset from being published by mistake.',
        'Review the asset in the context of the page or document where it will sit. A graphic can look balanced on its own and still feel crowded or too small once headings, captions, and margins surround it.',
        'If the original was produced in a layered editor, export a flattened copy for sharing and keep the source project for future changes. Flattened files are smaller and easier to send, while the project remains editable.',
        'Check that any text inside the asset is spelled correctly and remains readable. Text baked into an image cannot be edited by the recipient, so a typo becomes a new export rather than a quick correction.',
      ],
      list: [
        'Check transparency if the asset will sit on a coloured background.',
        'Confirm that the aspect ratio matches the destination layout.',
        'Review the asset on a phone as well as on a desktop screen.',
      ],
    },
  ],
  steps: [
    'Open {tool} and add the file or values you want to work with.',
    'Choose the format, size, or options that match the destination.',
    'Run the tool and preview the result before downloading.',
    'Check quality, dimensions, and colours on a representative device.',
    'Download the output and keep the original asset as a backup.',
  ],
};

const qrProfile: CategoryProfile = {
  audience: 'marketers, event organisers, small businesses, and developers',
  sections: [
    {
      heading: 'What a QR code can do',
      paragraphs: [
        'A QR code turns a short piece of information into a square image that a phone camera can read instantly. The image itself is simple, but the content behind it determines whether the scan opens a link, starts a message, or connects to a network.',
        '{tool} lets you create a QR code for one specific type of information. The code is generated in your browser, so the content you enter stays on your device.',
      ],
    },
    {
      heading: 'Where QR codes are used',
      paragraphs: [
        'QR codes are common on posters, packaging, business cards, menus, and event signage. This page is focused on the following use: {description}.',
      ],
      list: [
        'Linking printed material to a website or landing page.',
        'Sharing contact details at events or in presentations.',
        'Starting a message with a pre-filled recipient and text.',
        'Connecting guests to a WiFi network without typing a password.',
        'Sharing product, menu, or campaign information quickly.',
      ],
    },
    {
      heading: 'Designing a reliable QR code',
      paragraphs: [
        'Keep the content short when possible, because simpler data produces a less dense pattern that is easier to scan. Leave enough white space around the code and avoid placing it on a busy background.',
        'If you customise colours or add a logo, test the result with several phones and in different lighting. A code that scans on your screen may fail when printed at a small size.',
      ],
    },
    {
      heading: 'Scanning and compatibility',
      paragraphs: [
        'Modern iOS and Android cameras read most QR codes without a separate app. Older devices may need a scanner application, so test with the audience you expect to reach.',
        'After you download the image, open the destination on a real phone to confirm that the link, message, or network details are correct before printing or publishing.',
      ],
    },
    {
      heading: 'Printing and placing QR codes',
      paragraphs: [
        'A QR code needs contrast to work. Dark modules on a light background are the most reliable combination, and inverting the colours can confuse some scanners even when the code looks clear to you.',
        'Size matters more than many people expect. A code on a poster can be large, but a code on a business card needs to be big enough to scan from a comfortable distance. As a rule, keep it at least two centimetres wide for close scanning and larger for signs people read from far away.',
        'Leave an empty margin around the code. This quiet zone helps the scanner separate the pattern from surrounding text, borders, and images, and removing it is one of the most common reasons a printed code fails.',
        'Print a test copy before ordering a full run of posters or packaging. Screens and printers reproduce colour and sharpness differently, so a code that scans on a phone may need adjustment on paper.',
        'Place the code where people can reach it comfortably and where light will not reflect directly off the surface. Glossy paper and glass can create glare that hides part of the pattern from the camera.',
      ],
    },
  ],
  steps: [
    'Open {tool} and enter the information the QR code should contain.',
    'Choose any size, colour, or style options available on the page.',
    'Generate the code and preview it on screen.',
    'Download the image and test it with more than one phone.',
    'Place the code with enough quiet space around it before printing.',
  ],
};

const developmentProfile: CategoryProfile = {
  audience: 'software developers, DevOps engineers, testers, and technical teams',
  sections: [
    {
      heading: 'Supporting a faster development loop',
      paragraphs: [
        'Development work involves many small formatting, validation, and configuration tasks. Opening a dedicated tool for each one can interrupt your flow, while a quick browser utility keeps you in context.',
        '{tool} handles a focused developer task and runs locally, so snippets, configuration values, and test data do not need to leave your machine.',
      ],
    },
    {
      heading: 'Where developer utilities help',
      paragraphs: [
        'This page is centred on a specific task: {description}. It is useful during implementation, code review, testing, and incident troubleshooting.',
      ],
      list: [
        'Formatting or validating structured data before committing it.',
        'Preparing configuration snippets for containers, servers, or pipelines.',
        'Checking a small expression or value without opening a full environment.',
        'Generating sample data for tests, fixtures, and documentation.',
        'Converting between formats used by different build tools and services.',
      ],
    },
    {
      heading: 'Keeping configuration reliable',
      paragraphs: [
        'Configuration mistakes are often small: an indentation change, a missing quote, or a value in the wrong format. Use {tool} to check the value, then verify the final file with your project own validation or test suite.',
        'Keep secrets out of shared snippets. If you need to demonstrate a problem, replace real credentials with placeholder values before posting logs or examples.',
      ],
    },
    {
      heading: 'Best practices for developer workflows',
      paragraphs: [
        'Treat generated output as a starting point. Run your tests, review the diff, and make sure the change matches the conventions of the project before merging.',
        'When an output looks wrong, reduce the input to the smallest example that reproduces the problem. A small, isolated case is easier to debug and easier to share with teammates.',
      ],
    },
    {
      heading: 'Working with snippets and test data',
      paragraphs: [
        'Keep example inputs short enough to read in one screen. A long block hides the unexpected character or missing field that caused the problem, while a short block makes the difference obvious.',
        'Use placeholder values for anything that looks like a credential. Even in a private repository, a realistic token can end up in a screenshot, a ticket, or a log that is shared more widely than intended.',
        'When you generate data for tests, make it clearly fictional. Names, addresses, and identifiers that resemble real records can cause confusion later and may create privacy obligations you did not intend.',
        'Confirm the behaviour on the versions your project actually uses. A formatter, parser, or language runtime can change rules between releases, so a snippet that works in one environment may fail in another.',
        'Save the final input and output as part of the test fixture. Future changes can then be checked against the same example without reconstructing it from memory.',
        'When a value spans several lines, copy it from the editor rather than retyping. Manual entry is the most common way an invisible tab or a lost newline enters a test case.',
        'Compare the output with the format specification if one is available. A quick look at the official example often explains a difference that seems arbitrary at first.',
        'If the tool offers several options, change one at a time and save the results. That way you can tell which setting caused the difference and keep the combination that works for your project.',
      ],
      list: [
        'Remove trailing whitespace and hidden characters before comparing results.',
        'Prefer small, named examples over one large block of sample data.',
        'Document the version and options used to produce a saved output.',
      ],
    },
  ],
  steps: [
    'Open {tool} and paste the snippet, value, or data you want to process.',
    'Choose the options that match your target environment or language.',
    'Run the tool and review the output for formatting or errors.',
    'Apply the result to your project and run your tests.',
    'Keep a small sample of the input for future regression checks.',
  ],
};

const networkProfile: CategoryProfile = {
  audience: 'network administrators, system engineers, developers, and IT support teams',
  sections: [
    {
      heading: 'Planning networks with accurate values',
      paragraphs: [
        'Network configuration depends on exact numbers. A single incorrect mask, range, or identifier can cause connectivity problems that are difficult to trace. {tool} helps you calculate and verify those values before they reach a device.',
        'The calculation runs in your browser, so internal addressing details do not need to be pasted into an external service.',
      ],
    },
    {
      heading: 'Where network utilities help',
      paragraphs: [
        'This page supports a specific networking task: {description}. It is useful during planning, documentation, and troubleshooting.',
      ],
      list: [
        'Planning subnets before assigning addresses to devices and services.',
        'Converting addresses between formats used by different systems.',
        'Expanding ranges to inspect hosts for firewall or routing rules.',
        'Generating sample identifiers for labs and documentation.',
        'Verifying values during incident response and configuration reviews.',
      ],
    },
    {
      heading: 'Avoiding common addressing mistakes',
      paragraphs: [
        'Double-check mask boundaries, network and broadcast addresses, and the range you actually intend to use. Off-by-one errors are common when a range is described in prose rather than calculated.',
        'Keep internal addressing details out of public screenshots and support posts. If you need to share an example, replace real addresses with documentation ranges.',
      ],
    },
    {
      heading: 'Documenting network changes',
      paragraphs: [
        'Record the purpose of each range and the date it was assigned. Good documentation makes future changes safer and helps teammates understand why a value exists.',
        'Test changes in a lab or staging environment before applying them to production. Even a correct calculation can interact badly with existing routes, firewalls, or policies.',
      ],
    },
    {
      heading: 'Reading network results correctly',
      paragraphs: [
        'A subnet result usually includes the network address, the broadcast address, the usable host range, and the mask. Treat each value as a separate fact and confirm the one your device actually expects, because different systems label these fields in different ways.',
        'The number of usable hosts depends on the convention in use. Some modern point-to-point links use a prefix where older guidance would reserve network and broadcast addresses differently, so confirm the rule for the equipment you are configuring.',
        'Watch the boundary between one range and the next. A host address that appears to belong to a subnet can sit just outside it when the prefix is smaller than expected, which leads to routing and firewall rules that silently miss the intended device.',
        'Convert borrowed values back into the notation your team uses before pasting them into a ticket. Mixing dotted masks, prefix lengths, and wildcard masks in one document invites mistakes during implementation.',
        'If two results disagree, compare the exact input rather than the display. A stray space, a missing prefix, or an address written in a different base can produce a completely different calculation.',
        'Label the purpose of a range in your notes, not only the numbers. A subnet that is obvious during the change becomes mysterious six months later when the original context is gone.',
        'Check overlapping ranges before you assign new addresses. Two teams can independently choose ranges that look fine alone but collide once the network is connected.',
        'Remember that private addressing is a convention, not a guarantee. Any range can be routed if the surrounding network is configured that way, so do not assume an address is safe merely because it falls inside a private block.',
        'When you copy results into a configuration file, avoid curly quotes and en dashes added by rich text editors. Network software expects plain characters and may reject a value that looks correct on screen.',
      ],
    },
  ],
  steps: [
    'Open {tool} and enter the address, range, or values you need to check.',
    'Select the prefix, format, or options required by your network.',
    'Run the calculation and review the resulting ranges and boundaries.',
    'Compare the result with your existing documentation and plan.',
    'Copy the values into your runbook or configuration after verification.',
  ],
};

const mathProfile: CategoryProfile = {
  audience: 'students, developers, analysts, and anyone who needs a quick calculation',
  sections: [
    {
      heading: 'Using calculators with confidence',
      paragraphs: [
        'A calculator is only useful if you can see what it did. {tool} keeps the inputs visible and produces a result you can review, which makes it easier to spot a typo or an incorrect assumption.',
        'The calculation happens in your browser, so personal numbers, budgets, and health inputs stay on your device.',
      ],
    },
    {
      heading: 'Where calculations help',
      paragraphs: [
        'This page is designed for a specific calculation: {description}. It is useful for quick estimates, comparisons, and planning.',
      ],
      list: [
        'Checking a value before using it in a report or application.',
        'Comparing several scenarios with different inputs.',
        'Estimating costs, percentages, or changes for a budget.',
        'Working through a formula for study or teaching.',
        'Sanity-checking a result produced by another tool or spreadsheet.',
      ],
    },
    {
      heading: 'Checking assumptions and units',
      paragraphs: [
        'Make sure every input uses the unit the calculator expects. Mixing centimetres and inches, or monthly and annual values, is one of the most common sources of misleading results.',
        'Round only at the end when precision matters. Intermediate rounding can change the final value, especially when percentages or compounding are involved.',
      ],
    },
    {
      heading: 'Turning results into decisions',
      paragraphs: [
        'Compare more than one scenario before making an important decision. A single result is less useful than a range of outcomes based on different assumptions.',
        'For financial, medical, or engineering decisions, treat the result as an estimate and consult a qualified professional. A calculator cannot account for every real-world factor.',
      ],
    },
    {
      heading: 'Understanding what the result includes',
      paragraphs: [
        'A calculator answer is only as good as the definition behind it. Two tools can share a name but measure slightly different things, so read the labels and the formula summary before you trust a number.',
        'Check whether the result is rounded, truncated, or shown to a fixed number of decimals. A value that looks different from your own calculation may simply be displayed at a lower precision rather than computed incorrectly.',
        'Know which costs, fees, or adjustments are included. A percentage change that ignores a base fee, or a total that excludes tax, can lead to a decision that looks correct on screen but is wrong in practice.',
        'Try a boundary case you can verify by hand. Feeding a simple input such as a round number or a known example is a quick way to confirm that the calculator behaves the way you expect.',
        'Keep the units visible when you save a result. A bare number in a report is easy to misread, especially when several calculators and currencies are part of the same project.',
        'Write the formula in plain words next to an important result. If you cannot explain how the number was produced, you probably cannot defend it when someone questions it later.',
        'Change the inputs one at a time when comparing scenarios. Adjusting several values at once makes the final difference hard to attribute and can hide a mistake in one of them.',
        'Be cautious with percentages near zero or near one hundred. Small changes in the base can produce large swings in the result, and a value that looks extreme may simply reflect a tiny starting number.',
        'When a result feeds a contract, a budget, or a plan, keep a dated copy of the inputs. Rates, prices, and assumptions change, and an undated calculation can be impossible to audit.',
      ],
      list: [
        'Record every input, not only the final number.',
        'Check whether the answer uses monthly or annual figures.',
        'Repeat the calculation with a second tool when the stake is high.',
      ],
    },
  ],
  steps: [
    'Open {tool} and enter the values requested by the form.',
    'Check that all inputs use the same units and time period.',
    'Run the calculation and review the result and any intermediate values.',
    'Change one input at a time to compare scenarios.',
    'Record the inputs alongside the result so it can be reproduced.',
  ],
};

const measurementProfile: CategoryProfile = {
  audience: 'developers, testers, students, and anyone who needs timing or unit conversion',
  sections: [
    {
      heading: 'Measuring time and units accurately',
      paragraphs: [
        'Measurement tools help you replace guesswork with a recorded value. {tool} focuses on one measurement task and presents the result in a way that is easy to read and reuse.',
        'The tool runs locally, so measurements from experiments, devices, or internal tests stay on your machine.',
      ],
    },
    {
      heading: 'Where measurement tools help',
      paragraphs: [
        'This page is built for a specific measurement or conversion: {description}. It is useful for quick experiments and everyday planning.',
      ],
      list: [
        'Timing a task, break, workout, or presentation.',
        'Comparing performance between runs or devices.',
        'Converting values for recipes, travel, or study.',
        'Recording measurements in a consistent format.',
        'Checking a value before adding it to a report.',
      ],
    },
    {
      heading: 'Reducing errors in measurements',
      paragraphs: [
        'Use the same conditions when comparing results. Background applications, network load, and device temperature can all affect timing on a computer.',
        'For manual timing, account for human reaction time. If precision matters, take several readings and use an average rather than relying on a single measurement.',
      ],
    },
    {
      heading: 'Recording and comparing results',
      paragraphs: [
        'Write down the units and conditions with each value. A number without context is hard to compare later, especially when several sessions or devices are involved.',
        'Keep a simple log of repeated measurements so you can see trends and outliers. That makes the result more useful than a single snapshot.',
      ],
    },
    {
      heading: 'Choosing a measurement method',
      paragraphs: [
        'Decide in advance whether you need a quick estimate or a repeatable reading. A single stopwatch value is fine for a rough task, while a comparison between devices needs the same start, stop, and rounding rules every time.',
        'Start and stop from a consistent position. For manual timing, the person holding the device introduces a small delay that changes between runs, so keep one operator and one method when the difference between results matters.',
        'Remove background load before timing a computer task. Updates, backups, and other applications compete for the same processor, memory, and network, and they can make a fast operation look slow without any change to the code.',
        'For unit conversion, write the source unit next to the original value before converting. Rechecking the direction of a conversion is much easier when the starting unit is still visible in your notes.',
        'Take several readings and report a range rather than a single number when precision is limited. A range such as four to five seconds is more honest than a decimal value that implies accuracy the method cannot provide.',
        'Repeat the whole measurement after a break if the result seems unusual. A misclick, a background pause, or a forgotten start can produce an outlier that is easy to mistake for a real change.',
        'If you compare two devices, run them under the same conditions rather than one after the other. Temperature, battery state, and running applications all shift over time and can bias a back-to-back test.',
        'Write down whether the reading is a duration, a value, or a converted figure. Mixing these types in one column makes later analysis confusing and invites unit errors.',
        'Use a separate note for the raw numbers and keep the cleaned summary apart. The raw log lets you recheck the summary, while the summary stays readable for anyone who does not need every reading.',
        'When a measurement drives a safety or compliance decision, replace the casual method with calibrated equipment and a documented procedure. A browser tool is helpful for planning, not for regulated verification.',
      ],
      list: [
        'Use the same device and method for every reading in a comparison.',
        'Note the time of day when measurements might vary with load.',
        'Round only after you have finished comparing raw values.',
      ],
    },
  ],
  steps: [
    'Open {tool} and review the controls or units available.',
    'Start the measurement or enter the value you want to convert.',
    'Record the result and the unit while the page is still open.',
    'Repeat the measurement if precision matters.',
    'Copy the value into your notes with the conditions used.',
  ],
};

const textProfile: CategoryProfile = {
  audience: 'writers, editors, developers, students, and content teams',
  sections: [
    {
      heading: 'Working with text efficiently',
      paragraphs: [
        'Text tasks can be small but repetitive: changing case, removing extra spaces, sorting lines, or checking statistics. {tool} handles one of those jobs so you can make the change consistently instead of editing by hand.',
        'Your text stays in the browser while the tool works, which keeps drafts and private notes on your device.',
      ],
    },
    {
      heading: 'Where text tools help',
      paragraphs: [
        'This page focuses on a specific text operation: {description}. It is useful for writing, editing, coding, and data preparation.',
      ],
      list: [
        'Cleaning up content copied from another application.',
        'Formatting text for a publishing platform or CMS.',
        'Checking word count, character count, or repetition.',
        'Comparing versions of a document before publishing.',
        'Preparing sample or placeholder text for a layout.',
      ],
    },
    {
      heading: 'Keeping content clean and consistent',
      paragraphs: [
        'Watch for hidden characters, non-breaking spaces, and mixed line endings. These are common when text moves between word processors, spreadsheets, and code editors.',
        'Keep the original text until you have reviewed the transformed version. If something looks wrong, compare the two versions and fix the input rather than patching the output.',
      ],
    },
    {
      heading: 'Preparing text for publishing',
      paragraphs: [
        'Read the result in context before publishing. Formatting that looks correct in a plain text box can behave differently inside a web page or email template.',
        'For important documents, use a diff or backup copy so you can see exactly what changed. Consistency in spelling, spacing, and punctuation improves readability and search performance.',
      ],
    },
    {
      heading: 'Avoiding lost content and hidden characters',
      paragraphs: [
        'Always keep a copy of the original text before a large transformation. Even a simple change such as removing spaces can merge two words that were meant to stay separate, and a backup is the fastest way to recover.',
        'Smart quotes, em dashes, and special spaces often travel with text copied from a word processor. They can look identical to plain characters on screen but break code, form fields, and search filters, so check the output with a tool that shows hidden characters when accuracy matters.',
        'Line endings differ between Windows, macOS, and Linux. A block that is one paragraph on your screen may contain carriage returns that the destination treats as extra blank lines, or the reverse.',
        'Be careful with uppercase and lowercase conversions of names, acronyms, and code. An automatic change can alter an identifier that must keep its exact case, so review those sections by hand.',
        'Work in small sections when the text is long. Processing a whole manuscript at once makes it harder to locate the source of a problem, while section-by-section edits keep each change easy to verify.',
        'When you compare two versions, scan the first and last character of each line. Editors and converters often remove or add a trailing space there, and the change stays invisible unless you look at the boundaries rather than the middle of the text.',
        'If the result will be pasted into a form or an API, test it with a value that includes quotes and line breaks. Those characters are the most likely to be escaped differently from what you expect.',
        'Keep a short checklist of the transformations you apply most often, such as trimming spaces, normalising line endings, and replacing smart quotes. Reusing the checklist keeps output consistent across documents.',
      ],
      list: [
        'Compare word and character counts before and after editing.',
        'Check that blank lines and indentation survived the change.',
        'Paste into the destination editor before publishing to catch layout issues.',
      ],
    },
  ],
  steps: [
    'Open {tool} and paste the text you want to process.',
    'Choose the case, formatting, or transformation options you need.',
    'Run the tool and review the output next to the original.',
    'Check for unwanted changes such as lost line breaks or extra spaces.',
    'Copy the result and keep a backup of the original text.',
  ],
};

const dataProfile: CategoryProfile = {
  audience: 'developers, analysts, data teams, and operations staff',
  sections: [
    {
      heading: 'Validating data before it spreads',
      paragraphs: [
        'Bad data becomes expensive when it reaches a database, report, or billing system. {tool} helps you check a value early, while it is still easy to correct.',
        'The validation runs in your browser, so customer records, contact details, and internal identifiers stay on your device.',
      ],
    },
    {
      heading: 'Where data validation helps',
      paragraphs: [
        'This page supports a specific validation or parsing task: {description}. It is useful during imports, onboarding, and troubleshooting.',
      ],
      list: [
        'Checking a value before storing it in a database.',
        'Investigating why a downstream system rejected a record.',
        'Preparing clean sample data for tests and demos.',
        'Comparing formats between source and destination systems.',
        'Documenting the rules that a value must follow.',
      ],
    },
    {
      heading: 'Common causes of invalid data',
      paragraphs: [
        'Leading zeros, country codes, separators, and invisible characters are frequent culprits. A value that looks correct on screen may include characters that the destination system does not accept.',
        'Validate against the rules of the system that will store the data, not only the format you see in the source. When in doubt, test a small batch before processing everything.',
      ],
    },
    {
      heading: 'Building reliable data workflows',
      paragraphs: [
        'Document the validation rules and keep a set of representative test values. That makes it easier to re-check the process after a library, API, or data source changes.',
        'Use anonymised examples whenever possible. If you need to share a failing case, replace personal details with realistic but fictional values.',
      ],
    },
    {
      heading: 'Interpreting validation messages',
      paragraphs: [
        'A validation message is a clue, not a verdict. Read the exact wording and compare it with the value you entered, because a generic error often hides a small issue such as a leading space or an unexpected separator.',
        'Test one field at a time when several values are rejected. Changing everything at once makes it impossible to tell which correction actually fixed the problem, and it can introduce a new error while you work.',
        'Check the region and format settings before you conclude that a value is wrong. A number, phone number, or date that is valid in one country may fail under the rules of another, so match the settings to the data source.',
        'Keep the raw value alongside the cleaned value during a review. The original form shows what a user or system actually sent, while the cleaned form shows how your process interpreted it.',
        'Record the rule that rejected the value in your notes. Repeatedly rediscovering the same constraint wastes time and makes onboarding new teammates harder than it needs to be.',
        'Clean data in a separate copy before overwriting the source. If a rule turns out to be wrong, you can correct the rule and reprocess the original values instead of trying to reverse an edit.',
        'Look for patterns in rejected values rather than treating each one as unique. A group of failures often points to a single cause such as a missing country code or a different date order.',
        'Confirm how the destination stores leading zeros and symbols before you remove them. A value that looks cleaner after editing may lose meaning, as happens with postal codes and account numbers.',
        'When you share a problematic sample, include the rule that should apply and the result you expected. That context lets someone reproduce the issue without guessing your business requirements.',
      ],
      list: [
        'Compare the failing value with a known-good example from the same source.',
        'Check for invisible characters before editing the visible part.',
        'Confirm the rules with the destination system, not only the source.',
      ],
    },
  ],
  steps: [
    'Open {tool} and enter the value or record you need to check.',
    'Select the format or region options required by your data.',
    'Run the validation and review any reported problems.',
    'Correct the input and validate again until it passes.',
    'Test a small batch before applying the same rules to a larger dataset.',
  ],
};

const seoProfile: CategoryProfile = {
  audience: 'SEO specialists, content marketers, bloggers, and web developers',
  sections: [
    {
      heading: 'Supporting search and content work',
      paragraphs: [
        'Search work combines content, technical health, and consistent metadata. {tool} helps with one specific part of that process so you can prepare or check a value quickly.',
        'The tool runs in your browser, so drafts, keyword notes, and unpublished content stay private.',
      ],
    },
    {
      heading: 'Where SEO utilities help',
      paragraphs: [
        'This page is focused on the following task: {description}. It is useful while planning, drafting, and publishing content.',
      ],
      list: [
        'Preparing titles, descriptions, tags, and slugs for a page.',
        'Reviewing metadata before a launch or site migration.',
        'Creating sample values for templates and staging sites.',
        'Comparing keyword variations while drafting a content brief.',
        'Checking consistency across a group of related pages.',
      ],
    },
    {
      heading: 'Writing metadata that works',
      paragraphs: [
        'Write metadata for people first. A title and description should explain the page clearly and encourage a click without repeating the same phrase unnaturally.',
        'Keep titles and descriptions within the limits used by search engines, and make sure they match the visible content. Mismatched metadata can reduce trust and performance.',
      ],
    },
    {
      heading: 'Improving pages over time',
      paragraphs: [
        'Use one primary topic per page and build supporting sections around it. Avoid stuffing unrelated keywords into a single page just to capture more searches.',
        'Review performance after publishing, update pages that lose relevance, and keep metadata consistent when templates change. Small improvements compound over time.',
      ],
    },
    {
      heading: 'Reviewing metadata before launch',
      paragraphs: [
        'Read the title and description as they would appear in a search result. If the meaning is unclear without the page around it, rewrite the wording before you publish rather than after.',
        'Check that the title matches the main heading and that the description summarises the actual content. A mismatch between the promise and the page is one of the quickest ways to lose trust and clicks.',
        'Look for duplicate metadata across pages, especially after a migration or a template change. Two pages that share the same title and description compete with each other and make the site harder to understand.',
        'Confirm the canonical address and the language settings at the same time as the metadata. These values work together, and a correct description on the wrong canonical URL still sends mixed signals.',
        'Keep a small spreadsheet of titles, descriptions, and target topics for your most important pages. It makes inconsistencies easy to spot and gives writers a shared reference when new content is added.',
        'Preview how the metadata looks with a long title as well as a short one. Search engines truncate text at different points, so a phrase that fits perfectly at one length can be cut off mid-sentence at another.',
        'Avoid changing metadata for many pages at once unless you can measure the effect. A single controlled update is easier to evaluate and easier to reverse if performance drops.',
        'Remember that metadata cannot rescue a page that does not answer the query. Use the tool to sharpen the presentation, but invest most of your effort in the content people actually read.',
        'Check the metadata on mobile previews, where descriptions are often shortened further. The first few words carry the most weight, so place the clearest benefit at the start.',
        'Group related pages and compare their metadata as a set. Pages that target neighbouring topics should complement each other rather than repeat the same promise in slightly different words.',
        'Reread the description after a week away from the page. Fresh eyes catch awkward phrasing and claims that no longer match the content, which is exactly the kind of issue automated checks miss.',
      ],
      list: [
        'Avoid repeating the same opening phrase on every page.',
        'Match the description to the user intent behind the query.',
        'Recheck metadata whenever a page title or purpose changes.',
      ],
    },
  ],
  steps: [
    'Open {tool} and enter the topic, page, or content you are working on.',
    'Generate or prepare the metadata values you need.',
    'Review the result for accuracy, length, and readability.',
    'Compare the values with the actual page content.',
    'Apply the result in your CMS and check the preview before publishing.',
  ],
};

const defaultProfile: CategoryProfile = {
  audience: 'developers, IT professionals, students, and anyone working with digital content',
  sections: [
    {
      heading: 'A focused browser-based tool',
      paragraphs: [
        '{tool} is part of the Allinonekit collection of small utilities. Each tool is designed to do one job clearly, so you can complete a task without installing a large application or creating an account.',
        'Everything runs in your browser, which keeps your input on your device and makes the tool quick to open when you need it.',
      ],
    },
    {
      heading: 'Everyday uses',
      paragraphs: [
        'This page is built for the following task: {description}. It is useful for quick checks, preparation work, and learning how a format or value behaves.',
      ],
      list: [
        'Completing a small task without switching to a heavier application.',
        'Preparing content for another tool or workflow.',
        'Checking a value before sharing it with a system or teammate.',
        'Creating sample data for tests, documentation, and prototypes.',
        'Comparing inputs and outputs while learning a new concept.',
      ],
    },
    {
      heading: 'Privacy and control',
      paragraphs: [
        'Because the processing happens locally, your input is not sent to an Allinonekit server. That is useful for internal notes, sample data, and content you would rather not upload.',
        'On a shared device, close the page when you finish and clear any sensitive values from the clipboard. For confidential material, follow your organisation security policy.',
      ],
    },
    {
      heading: 'Getting reliable results',
      paragraphs: [
        'Review the output before using it in an important workflow. If something looks wrong, check the input for extra characters or missing values and try a smaller sample.',
        'Keep a copy of the original input until you are satisfied with the result. That makes it easy to retry with different options without starting over.',
      ],
    },
    {
      heading: 'Why small local tools are useful',
      paragraphs: [
        'Not every task deserves a full application. A quick conversion, a format check, or a small calculation is often the only thing standing between you and the next step, and a focused browser page keeps that step short.',
        'Local processing also simplifies privacy. When the work happens in your browser, you do not need to decide whether a server can be trusted with the input, which makes the tool suitable for drafts, samples, and internal notes.',
        'The narrow scope is a feature. A tool that does one job well is easier to learn, easier to test, and less likely to hide a setting that changes the result in a surprising way.',
        'Because nothing is installed, you can use the same tool on a work laptop, a personal machine, or a borrowed computer. There is no account to create and no background process left running after you close the tab.',
        'The trade-off is that you should still check the output for your specific case. A general-purpose utility cannot know the conventions of every project, so review the result and confirm it fits the destination.',
        'Start with a small, realistic example rather than a carefully chosen perfect one. Real input includes the odd character and uneven formatting that are most likely to cause trouble later.',
        'Bookmark the tools you use often so they are one click away. Keeping a short list of favourites is faster than searching every time and helps you apply the same method consistently.',
        'If the page offers options, note which ones you selected. The default may change over time, and a saved result without the settings is hard to reproduce exactly.',
        'Treat the tool as one step in a process, not the whole process. The result becomes valuable when it is checked, stored, and used in the right place, which is usually a job for your own workflow.',
      ],
      list: [
        'Use the tool for quick checks rather than long-running jobs.',
        'Keep sensitive inputs on a device you control.',
        'Verify the result in the system that will consume it.',
      ],
    },
  ],
  steps: [
    'Open {tool} and review the available inputs.',
    'Enter or paste the content you want to process.',
    'Choose any options that affect the result.',
    'Run the tool and check the output carefully.',
    'Copy or download the result and keep a backup of the input.',
  ],
};

const profiles: { match: string[]; profile: CategoryProfile }[] = [
  { match: ['crypto'], profile: cryptoProfile },
  { match: ['pdf'], profile: pdfProfile },
  { match: ['converter'], profile: converterProfile },
  { match: ['seo'], profile: seoProfile },
  { match: ['web'], profile: webProfile },
  { match: ['qr'], profile: qrProfile },
  { match: ['images', 'multimedia', 'color', 'signature'], profile: mediaProfile },
  { match: ['development', 'compiler', 'password'], profile: developmentProfile },
  { match: ['network'], profile: networkProfile },
  { match: ['math', 'calculator'], profile: mathProfile },
  { match: ['measurement'], profile: measurementProfile },
  { match: ['text'], profile: textProfile },
  { match: ['data'], profile: dataProfile },
];

function pickProfile(category: string): CategoryProfile {
  const normalized = category.toLowerCase();

  return profiles.find(({ match }) => match.some(keyword => normalized.includes(keyword)))?.profile ?? defaultProfile;
}

function renderSection(section: SeoSection, vars: Record<string, string>): string {
  const paragraphs = section.paragraphs.map(paragraph => `<p>${fill(paragraph, vars)}</p>`).join('\n');
  const list = section.list
    ? `\n<ul>\n${section.list.map(item => `<li>${fill(item, vars)}</li>`).join('\n')}\n</ul>`
    : '';

  return `<h3>${fill(section.heading, vars)}</h3>\n${paragraphs}${list}`;
}

export function buildToolSeoContent(input: ToolSeoInput): { title: string; content: string } {
  const name = input.name.trim();
  const category = input.category.trim() || 'Tools';
  const description = input.description.trim();
  const summary = description ? inlineSentence(description) : `a free browser-based ${category.toLowerCase()} utility`;
  const profile = pickProfile(category);
  const keywords = [...new Set(input.keywords.map(keyword => keyword.trim()).filter(Boolean))].slice(0, 12);
  const keywordText = keywords.join(', ');
  const related = input.relatedTools.slice(0, 4).map(tool => tool.name);
  const relatedText = related.length > 0
    ? `Other tools in the ${category} collection include ${related.join(', ')}.`
    : `Browse the ${category} collection to find more utilities that work in a similar way.`;

  const vars: Record<string, string> = {
    tool: esc(name),
    category: esc(category),
    description: esc(summary),
    keywords: esc(keywordText || category),
    related: esc(relatedText),
  };

  const intro = [
    `<p><strong>${vars.tool}</strong> is a free online tool from Allinonekit that helps you ${vars.description}. It is built for ${esc(profile.audience)} who want a clear result without installing software or sending data to a third-party service.</p>`,
    `<h3>What is ${vars.tool}?</h3>`,
    `<p>${vars.tool} is a dedicated workspace for the ${vars.category} task described on this page. You can open it whenever you need it, enter the input you already have, and get a result that is ready for your next step. Nothing needs to be configured before you begin.</p>`,
    `<p>The tool is intentionally focused on one job. That keeps the interface small and makes the result easier to check. If you need a different operation, the related ${vars.category} tools linked at the bottom of the page can help you continue without starting over.</p>`,
  ].join('\n');

  const sectionHtml = profile.sections.map(section => renderSection(section, vars)).join('\n');

  const howTo = [
    `<h3>How to use ${vars.tool}</h3>`,
    `<ol>\n${profile.steps.map(step => `<li>${fill(step, vars)}</li>`).join('\n')}\n</ol>`,
    `<p>Work on a small sample first if the input is large or the result is important. That makes it easier to confirm that ${vars.tool} is doing what you expect before you apply the same step to everything.</p>`,
  ].join('\n');

  const reference = [
    '<h3>Related tools and keywords</h3>',
    `<p>${vars.related}</p>`,
    `<p>Related topics and searches include ${vars.keywords}.</p>`,
    '<p>Allinonekit is a free collection of browser-based tools for developers, IT professionals, and anyone who works with digital content. Every tool is designed to be quick to open, simple to understand, and private by default, because processing happens on your own device rather than on a remote server.</p>',
  ].join('\n');

  const content = [intro, sectionHtml, howTo, reference].join('\n');

  return {
    title: `${name} - Free Online ${category} Tool`,
    content,
  };
}
