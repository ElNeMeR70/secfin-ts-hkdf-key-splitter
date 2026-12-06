import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-hkdf-key-splitter', () => {
  assert.notEqual(mod.deriveSubkey('m', 'enc'), mod.deriveSubkey('m', 'mac'));
});
