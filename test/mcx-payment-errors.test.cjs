const test = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '..', 'lib', 'mcx-payment-errors.ts');
const source = fs.readFileSync(file, 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const mcxErrors = { exports: {} };
new Function('exports', compiled)(mcxErrors.exports);

test('invalid_client opens the MCX instability modal based on the response code', () => {
  assert.equal(mcxErrors.exports.classifyMcxPaymentError({ code: 'invalid_client', status: 502, message: 'provider error' }), 'mcx_unavailable');
});

test('timeouts stay in the uncertain payment state and advise support if debited', () => {
  assert.equal(mcxErrors.exports.classifyMcxPaymentError(new Error('The operation timed out')), 'uncertain');
  assert.match(mcxErrors.exports.UNCERTAIN_MCX_PAYMENT_MESSAGE, /Se o valor tiver sido descontado, contacte o suporte/);
  assert.doesNotMatch(mcxErrors.exports.UNCERTAIN_MCX_PAYMENT_MESSAGE, /envie o comprovativo|já realizou a transferência/i);
});

test('other structured errors keep their specific API message', () => {
  assert.equal(mcxErrors.exports.classifyMcxPaymentError({ code: 'INVALID_API_KEY', status: 502 }), 'specific');
});
