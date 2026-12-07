const assert = require('node:assert/strict');
const test = require('node:test');

test('generates YAML defaults without overwriting existing files', async t => {
  const fs = require('node:fs');
  const dir = fs.mkdtempSync('/tmp/backkit-autoconf-');
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const generator = require('..')('example');
  generator.skipAutoconf = false;
  generator.skipPrompt = true;
  const file = dir + '/example.yml';
  generator.default(() => ({enabled: true})).generator(self => [{putFileOnce: file, contentYml: self.config}]);
  await generator.promise();
  assert.match(fs.readFileSync(file, 'utf8'), /enabled: true/);
  fs.writeFileSync(file, 'existing');
  await generator.promise();
  assert.equal(fs.readFileSync(file, 'utf8'), 'existing');
});
