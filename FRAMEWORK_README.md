# Playwright Test Automation Framework

## Overview
Enterprise test automation framework for Salesforce application testing with advanced features including logging, self-healing, and encryption.

## Features Created/Fixed

### ✅ Utilities
- **LoggerUtil.ts**: Comprehensive logging with timestamps and log levels
- **SelfHealingUtill.ts**: Self-healing element locator that tries multiple selectors
- **CryptojsUtil.ts**: Password encryption/decryption for secure credential storage

### ✅ Fixed Issues
- Fixed missing utility imports in all page objects and tests
- Fixed `navigateToCaseTab()` method in HomePage.ts to properly navigate to Cases
- Created config directory and auth.json structure

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env` and update with your encrypted credentials:

```bash
cp .env.example .env
```

### 2. Encrypt Your Credentials
Use the encryption utility to secure your login credentials:

```typescript
import { encryptAndDisplay } from "./src/utils/CryptojsUtil";

// Run this to get encrypted values for your .env file
encryptAndDisplay("your_salesforce_username");
encryptAndDisplay("your_salesforce_password");
```

### 3. Run Tests
```bash
npx playwright test
```

## Usage Examples

### Logging
```typescript
import logger from "../utils/LoggerUtil";

logger.info("Test started");
logger.error("Something went wrong");
logger.warn("Warning message");
logger.debug("Debug information");
```

### Self-Healing Elements
```typescript
import findValidElement from "../utils/SelfHealingUtill";

const selectors = ["#username", 'input[name="username"]', ".username"];
const element = await findValidElement(page, selectors);
if (element) {
    await element.fill("username");
}
```

### Encryption/Decryption
```typescript
import { encrypt, decrypt } from "../utils/CryptojsUtil";

const encrypted = encrypt("my_password");
const decrypted = decrypt(encrypted);
```

## File Structure
```
src/
├── config/
│   └── auth.json          # Authentication state storage
├── pages/
│   ├── HomePage.ts        # ✅ Fixed navigateToCaseTab method
│   ├── LoginPage.ts       # ✅ Fixed imports
│   ├── ContactPage.ts     # ✅ Fixed imports
│   └── CasePage.ts        # ✅ Fixed imports
├── tests/
│   ├── loginTest.spec.ts  # ✅ Fixed imports
│   └── example.spec.ts
└── utils/
    ├── LoggerUtil.ts      # ✅ Created
    ├── SelfHealingUtill.ts # ✅ Created
    └── CryptojsUtil.ts    # ✅ Created
```

## Error Resolution Summary

| Error Type | Status | Description |
|------------|--------|-------------|
| Missing LoggerUtil | ✅ Fixed | Created comprehensive logging utility |
| Missing SelfHealingUtill | ✅ Fixed | Created self-healing element locator |
| Missing CryptojsUtil | ✅ Fixed | Created encryption utility with crypto-js |
| Wrong navigateToCaseTab logic | ✅ Fixed | Fixed to navigate to Cases instead of Contacts |
| Missing config directory | ✅ Fixed | Created config/auth.json structure |
| Missing crypto-js dependency | ✅ Fixed | Installed crypto-js and @types/crypto-js |

All import errors have been resolved and the framework is now ready for use!