// Unit tests for PIN hash + verify (ROADMAP-v3 PR 4-03).
// Run with: npx ts-node --compiler-options "{\"module\":\"commonjs\"}" src/lib/__tests__/pin.test.ts
// Uses Node's built-in test runner — no Vitest/Jest in this repo yet.

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hashPin, isValidPinFormat, verifyPin } from '../pin';

describe('isValidPinFormat', () => {
  it('accepts exactly four digits', () => {
    assert.equal(isValidPinFormat('1234'), true);
    assert.equal(isValidPinFormat('0000'), true);
  });

  it('rejects non-four-digit values', () => {
    assert.equal(isValidPinFormat('123'), false);
    assert.equal(isValidPinFormat('12345'), false);
    assert.equal(isValidPinFormat('12a4'), false);
    assert.equal(isValidPinFormat(''), false);
  });
});

describe('hashPin + verifyPin', () => {
  it('round-trips a valid PIN', async () => {
    const pin = '4820';
    const hash = await hashPin(pin);

    assert.equal(typeof hash, 'string');
    assert.ok(hash.length > 0);
    assert.notEqual(hash, pin);

    const matched = await verifyPin(pin, hash);
    assert.equal(matched, true);
  });

  it('rejects a wrong PIN against the same hash', async () => {
    const hash = await hashPin('4820');
    const matched = await verifyPin('4821', hash);
    assert.equal(matched, false);
  });

  it('throws when hashing an invalid PIN format', async () => {
    await assert.rejects(async () => hashPin('12'), /4 digits/);
  });

  it('returns false for verify with invalid PIN format', async () => {
    const hash = await hashPin('9999');
    const matched = await verifyPin('999', hash);
    assert.equal(matched, false);
  });
});
