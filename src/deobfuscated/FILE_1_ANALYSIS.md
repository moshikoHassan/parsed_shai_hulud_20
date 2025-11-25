# File 1 Analysis and Deobfuscation

## Overview

`file_1.js` contains two main components:
1. **Module Helper Functions** (lines 1-34) - Custom module system utilities
2. **Protobuf Definitions** (lines 35-4899) - Google Cloud Secret Manager API definitions

## Component 1: Module Helper Functions

### Deobfuscated Functions

| Original Name | Deobfuscated Name | Purpose |
|--------------|-------------------|---------|
| `rL0` | `objectCreate` | Object.create wrapper |
| `sL0` | `getPrototypeOf` | Object.getPrototypeOf wrapper |
| `KI` | `defineProperty` | Object.defineProperty wrapper |
| `eL0` | `getOwnPropertyNames` | Object.getOwnPropertyNames wrapper |
| `OM0` | `hasOwnProperty` | Object.prototype.hasOwnProperty wrapper |
| `a` | `createModuleWrapper` | Creates ES module-like wrapper from CommonJS exports |
| `y` | `createModule` | Creates lazy-loaded module factory (CommonJS pattern) |
| `e1` | `defineGetters` | Defines getter properties on objects |
| `_0` | `lazyInit` | Lazy initialization with caching |
| `e` | `requireModule` | import.meta.require wrapper |

### Function Details

#### `createModuleWrapper` (original: `a`)
Creates a proxy object that wraps a source object and exposes its properties as getters. This is used to convert CommonJS-style exports into ES module-like exports.

**Usage Pattern:**
```javascript
const wrapped = a(moduleExports, false, targetObject);
```

#### `createModule` (original: `y`)
Creates a module factory function that follows the CommonJS pattern. The factory receives `(exports, module)` and can populate `module.exports`.

**Usage Pattern:**
```javascript
const myModule = y((exports, module) => {
  exports.myFunction = () => {};
});
const instance = myModule(); // Returns exports
```

#### `defineGetters` (original: `e1`)
Defines getter/setter properties on a target object. Used for creating property accessors.

#### `lazyInit` (original: `_0`)
Implements lazy initialization pattern. The initializer function is called only once, and the result is cached.

## Component 2: Protobuf Definitions

### Structure

The protobuf definitions (`NI` in original code) contain:

1. **Google Cloud Secret Manager APIs**
   - v1: Full API with all features
   - v1beta2: Beta version 2
   - v1beta1: Beta version 1 (legacy)

2. **Google API Common Definitions**
   - Field behavior annotations
   - Resource descriptors
   - HTTP method mappings
   - Client library settings

3. **Standard Protobuf Definitions**
   - File descriptors
   - Message type descriptors
   - Field descriptors
   - Enum descriptors
   - Service descriptors
   - Well-known types (Timestamp, Duration, etc.)

4. **IAM Policy Definitions**
   - Policy structure
   - Bindings
   - Policy operations (Set, Get, Test)

5. **Common Type Definitions**
   - Expression types for IAM conditions

### Key Services Defined

#### SecretManagerService (v1)
Main service for managing secrets with methods:
- **CRUD Operations**: CreateSecret, GetSecret, UpdateSecret, DeleteSecret
- **Version Management**: AddSecretVersion, ListSecretVersions, GetSecretVersion, AccessSecretVersion
- **Version Lifecycle**: DisableSecretVersion, EnableSecretVersion, DestroySecretVersion
- **IAM Operations**: SetIamPolicy, GetIamPolicy, TestIamPermissions

### Message Types

#### Secret
Represents a secret with:
- Metadata: name, createTime, labels, topics
- Configuration: replication, expiration (expireTime/ttl), rotation
- Security: customerManagedEncryption, tags
- Management: versionAliases, annotations, versionDestroyTtl

#### SecretVersion
Represents a version of a secret with:
- State: ENABLED, DISABLED, DESTROYED
- Timestamps: createTime, destroyTime, scheduledDestroyTime
- Replication status
- Encryption status

## File Organization

### Deobfuscated Structure

```
deobfuscated/
├── utils/
│   └── moduleHelpers.js      # Module helper functions
└── protobuf/
    ├── protobufDefinitions.js # Protobuf definitions wrapper
    └── README.md              # Protobuf documentation
```

## Usage in Codebase

The module helpers (`y`, `a`) are used extensively throughout the codebase to:
1. Create module factories for bundled dependencies
2. Wrap module exports for ES module compatibility
3. Implement lazy loading of modules

The protobuf definitions are used by:
1. GCP Secrets Manager client code
2. API request/response serialization
3. Type validation

## Notes

- The protobuf definitions are primarily **data structures**, not executable code
- They don't require extensive deobfuscation as they're declarative API definitions
- The module helpers are **critical infrastructure** used throughout the codebase
- The `y()` (createModule) function is used to create all module factories in the obfuscated code

## Original Code Pattern

```javascript
// Original obfuscated pattern
var NI = y((_0x472caa, _0x21af4a) => {
  _0x21af4a.exports = {
    nested: { /* protobuf definitions */ }
  };
});
```

## Deobfuscated Pattern

```javascript
// Deobfuscated pattern
import { createModule } from './utils/moduleHelpers.js';

export const protobufDefinitions = createModule((exports) => {
  exports.nested = { /* protobuf definitions */ };
});
```

