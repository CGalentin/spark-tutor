// PIN hashing for multi-child profiles (v3).
// SERVER-ONLY — import from API routes / server code, never from Client Components.
// Raw PINs must never be stored, logged, returned in responses, or kept in Zustand.

import bcrypt from 'bcryptjs';

/** bcrypt cost factor — matches ROADMAP-v3 PR 4-03. */
const BCRYPT_ROUNDS = 10;

/** Child PINs are exactly four digits (0–9). */
const PIN_PATTERN = /^\d{4}$/;

/**
 * Returns true when the string is a 4-digit PIN.
 * Does not log or echo the value.
 */
export function isValidPinFormat(pin: string): boolean {
  return PIN_PATTERN.test(pin);
}

/**
 * Hashes a 4-digit PIN with bcrypt (10 rounds).
 * Rejects non-4-digit input so callers cannot accidentally hash garbage.
 */
export async function hashPin(pin: string): Promise<string> {
  try {
    if (!isValidPinFormat(pin)) {
      throw new Error('PIN must be exactly 4 digits.');
    }

    return await bcrypt.hash(pin, BCRYPT_ROUNDS);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Could not hash PIN.');
  }
}

/**
 * Compares a raw 4-digit PIN to a stored bcrypt hash.
 * Uses bcrypt.compare (constant-time). Never logs the PIN or hash.
 */
export async function verifyPin(pin: string, hash: string): Promise<boolean> {
  try {
    if (!isValidPinFormat(pin)) {
      return false;
    }
    if (typeof hash !== 'string' || hash.trim().length === 0) {
      return false;
    }

    return await bcrypt.compare(pin, hash);
  } catch {
    // Fail closed — a compare error must never look like a successful match
    return false;
  }
}
