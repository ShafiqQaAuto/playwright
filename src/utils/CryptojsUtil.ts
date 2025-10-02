import * as CryptoJS from 'crypto-js';
import logger from './LoggerUtil';

// Secret key for encryption/decryption - In production, this should be stored securely
const SECRET_KEY = 'playwright-automation-secret-key-2024';

/**
 * Encrypts a plain text string using AES encryption
 * @param plainText - The text to encrypt
 * @returns Encrypted string
 */
export function encrypt(plainText: string): string {
  try {
    const encrypted = CryptoJS.AES.encrypt(plainText, SECRET_KEY).toString();
    logger.debug('Text encrypted successfully');
    return encrypted;
  } catch (error) {
    logger.error(`Encryption failed: ${error}`);
    throw new Error('Failed to encrypt text');
  }
}

/**
 * Decrypts an encrypted string using AES decryption
 * @param encryptedText - The encrypted text to decrypt
 * @returns Decrypted plain text string
 */
export function decrypt(encryptedText: string): string {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedText, SECRET_KEY);
    const plainText = decrypted.toString(CryptoJS.enc.Utf8);
    
    if (!plainText) {
      throw new Error('Decryption resulted in empty string - invalid encrypted text or wrong key');
    }
    
    logger.debug('Text decrypted successfully');
    return plainText;
  } catch (error) {
    logger.error(`Decryption failed: ${error}`);
    throw new Error('Failed to decrypt text');
  }
}

/**
 * Utility function to encrypt and display encrypted text (for setup purposes)
 * @param plainText - The text to encrypt and display
 */
export function encryptAndDisplay(plainText: string): void {
  const encrypted = encrypt(plainText);
  logger.info(`Encrypted text: ${encrypted}`);
  console.log(`\nOriginal: ${plainText}`);
  console.log(`Encrypted: ${encrypted}`);
  console.log(`Verification (decrypted): ${decrypt(encrypted)}\n`);
}