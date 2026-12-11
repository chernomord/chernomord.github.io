import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';
import Typograf from 'typograf';

const outputDirectory = path.resolve(process.argv[2] ?? 'public');
const rule = 'common/nbsp/afterShortWordByList';
const processors = new Map([
  ['ru', new Typograf({
    locale: 'ru',
    disableRule: ['*'],
    enableRule: [rule],
    htmlEntity: { type: 'name', onlyInvisible: true },
  })],
  ['en', new Typograf({
    locale: 'en-US',
    disableRule: ['*'],
    enableRule: [rule],
    htmlEntity: { type: 'name', onlyInvisible: true },
  })],
]);

function htmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(entryPath);
    return entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
  });
}

function languageFor(document) {
  const html = document.childNodes.find((node) => node.tagName === 'html');
  const lang = html?.attrs.find((attribute) => attribute.name === 'lang')?.value;
  if (lang?.toLowerCase().startsWith('ru')) return 'ru';
  if (lang?.toLowerCase().startsWith('en')) return 'en';
  return null;
}

const textBlockTags = new Set([
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'figcaption', 'summary', 'td', 'th',
]);
const textBlockClasses = new Set(['prose', 'author-bio']);

function isTextBlock(node) {
  if (textBlockTags.has(node.tagName)) return true;
  const classValue = node.attrs?.find((attribute) => attribute.name === 'class')?.value;
  return classValue?.split(/\s+/).some((className) => textBlockClasses.has(className)) ?? false;
}

function textBlockRanges(node, ranges = []) {
  if (isTextBlock(node)) {
    const location = node.sourceCodeLocation;
    if (!location?.startTag || !location.endTag) {
      throw new Error(`Found a <${node.tagName}> text block without source locations.`);
    }
    ranges.push({ start: location.startOffset, end: location.endOffset });
    return ranges;
  }
  for (const child of node.childNodes ?? []) textBlockRanges(child, ranges);
  return ranges;
}

if (!fs.existsSync(outputDirectory)) {
  throw new Error(`Hugo output directory does not exist: ${outputDirectory}`);
}

const totals = {
  files: 0,
  changedFiles: 0,
  changedBlocks: 0,
  insertedNbsp: 0,
  byLanguage: { ru: 0, en: 0 },
};

for (const file of htmlFiles(outputDirectory)) {
  totals.files += 1;
  const source = fs.readFileSync(file, 'utf8');
  const document = parse(source, { sourceCodeLocationInfo: true });
  const language = languageFor(document);
  const processor = processors.get(language);
  if (!processor) continue;

  const ranges = textBlockRanges(document).sort((a, b) => b.start - a.start);
  let output = source;
  let fileChanged = false;

  for (const range of ranges) {
    const before = output.slice(range.start, range.end);
    const after = processor.execute(before);
    if (after === before) continue;

    const nbspBefore = (before.match(/&nbsp;/g) ?? []).length;
    const nbspAfter = (after.match(/&nbsp;/g) ?? []).length;
    totals.insertedNbsp += Math.max(0, nbspAfter - nbspBefore);
    totals.byLanguage[language] += Math.max(0, nbspAfter - nbspBefore);
    totals.changedBlocks += 1;
    fileChanged = true;
    output = output.slice(0, range.start) + after + output.slice(range.end);
  }

  if (fileChanged) {
    fs.writeFileSync(file, output);
    totals.changedFiles += 1;
  }
}

console.log(
  `Typograf: ${totals.files} HTML files scanned; ${totals.changedFiles} files and ${totals.changedBlocks} text blocks changed; ` +
  `${totals.insertedNbsp} nonbreaking spaces added (ru: ${totals.byLanguage.ru}, en-US: ${totals.byLanguage.en}).`,
);
