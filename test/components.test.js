const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

const root = join(__dirname, '..');

test('app component defines key auth and partner headers', () => {
  const source = readFileSync(join(root, 'components/makepay/makepay.app.mjs'), 'utf8');
  assert.match(source, /type:\s*"app"/);
  assert.match(source, /type:\s*"keys"/);
  assert.match(source, /X-MakeCrypto-Key-Id/);
  assert.match(source, /X-MakeCrypto-Key-Secret/);
});

test('action components use Pipedream action type', () => {
  for (const file of [
    'create-payment-link',
    'get-payment-link',
    'create-customer',
    'create-bookkeeping-invoice',
    'create-invoice-payment-link',
  ]) {
    const source = readFileSync(join(root, `components/makepay/actions/${file}/${file}.mjs`), 'utf8');
    assert.match(source, /type:\s*"action"/);
    assert.match(source, /async run/);
  }
});

test('source components define timer interface and emit events', () => {
  for (const file of ['new-payment-links', 'new-webhook-requests']) {
    const source = readFileSync(join(root, `components/makepay/sources/${file}/${file}.mjs`), 'utf8');
    assert.match(source, /type:\s*"source"/);
    assert.match(source, /\$\.interface\.timer/);
    assert.match(source, /\$emit/);
  }
});

