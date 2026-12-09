// Offline checks: catalogs, interpolation, React option values, and visible copy.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const React = require('react');
const root = path.resolve(__dirname, '..');
require.extensions['.tsx'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, file);
const { translate, localize, languages } = require('../src/i18n.tsx');
const catalog = require('../src/locales/catalog.json');
const tokens = value => [...value.matchAll(/\{\d+\}/g)].map(m => m[0]).sort();
for (const [source, translations] of Object.entries(catalog)) {
  assert.equal(translations.length, languages.length - 1, source);
  translations.forEach(value => {
    assert(value.trim(), source);
    assert.deepEqual(tokens(value), tokens(source), source);
  });
}
for (const { code } of languages.filter(l => l.code !== 'en')) {
  for (const file of ['App.tsx', 'PropertyMap.tsx', 'PropertyPhoto.tsx']) {
    const tree = ts.createSourceFile(file, fs.readFileSync(path.join(root, 'src', file), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    function check(node) {
      let text;
      if (ts.isJsxText(node)) text = node.text.replace(/\s+/g, ' ').trim();
      if (ts.isJsxAttribute(node) && ['aria-label', 'placeholder', 'alt', 'title'].includes(node.name.text) && node.initializer && ts.isStringLiteral(node.initializer)) text = node.initializer.text;
      if (text && /[a-z]/i.test(text) && text !== 'CAMBRIDGE HOUSING AUTHORITY') assert(Object.hasOwn(catalog, text) || translate(text, code) !== text, `${file}: ${code}: ${text}`);
      ts.forEachChild(node, check);
    }
    check(tree);
  }
  const option = localize(React.createElement('option', {}, 'Officer review'), code);
  assert.equal(option.props.value, 'Officer review');
  assert.equal(option.props.children, translate('Officer review', code));
  const custom = localize(React.createElement('p', { translate: 'no' }, 'Documents'), code);
  assert.equal(custom.props.children, 'Documents');
  for (const source of [
    'Nov 20, 2022 · Signed notice received; application completed and filed.',
    'Alicia · Property team A',
    'Jordan · Leasing officer',
    'Hello Maria, please review the outstanding items in your checklist: Proof of income. Let us know if you need help.',
    '12/9/2026, 2:00:00 PM · Application stage changed to Officer review.',
    'Nov 10, 2022 · Assigned officer completed review.',
  ]) {
    const result = translate(source, code);
    assert.notEqual(result, source);
    assert(!/Property team|Leasing officer|Officer review|Proof of income|Signature|Signed notice|Assigned officer/.test(result), result);
  }
}
assert.equal(translate('Dec 18, 2026', 'ht'), '18 des. 2026');
assert.equal(translate('Jackson Gardens', 'zh'), 'Jackson Gardens');
assert.equal(translate('CHA-2026-1842', 'ar'), 'CHA-2026-1842');
console.log(`PASS: ${Object.keys(catalog).length} keys across six translations, visible copy coverage, interpolation, dates, identifiers, user text and stable dropdown values.`);
const { initialLanguage } = require('../src/i18n.tsx');
global.window = { localStorage: { getItem: () => 'ar' } };
assert.equal(initialLanguage(), 'ar');
window.localStorage.getItem = () => 'invalid';
assert.equal(initialLanguage(), 'en');
window.localStorage.getItem = () => { throw new Error('Storage blocked'); };
assert.equal(initialLanguage(), 'en');
