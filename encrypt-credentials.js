const { encrypt } = require('./src/utils/CryptojsUtil.ts');

// Function to encrypt and display credentials
function encryptAndDisplay(plainText) {
  try {
    const encrypted = encrypt(plainText);
    console.log(`Original: ${plainText}`);
    console.log(`Encrypted: ${encrypted}`);
    console.log('---');
    return encrypted;
  } catch (error) {
    console.error(`Error encrypting: ${error.message}`);
  }
}

// Encrypt credentials for secure storage
console.log('\n=== Encrypting Credentials ===\n');

// Replace these with your actual Salesforce credentials
const username = 'shafiq.003623@agentforce.com';
const password = '21#Fishingcrescent';

console.log('Encrypting username...');
const encryptedUsername = encryptAndDisplay(username);

console.log('Encrypting password...');
const encryptedPassword = encryptAndDisplay(password);

console.log('\n=== Instructions ===');
console.log('1. Copy the encrypted values above');
console.log('2. Update your .env file with the encrypted values');
console.log('3. Set environment variables before running tests');
console.log('\nExample .env file:');
console.log(`username=${encryptedUsername}`);
console.log(`password=${encryptedPassword}`);