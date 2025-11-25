# File 3 Analysis and Deobfuscation

## Overview

`file_3.js` is a large file (7,508 lines) containing:
1. **ProtobufJS Library** - Protobuf parser, encoder, decoder, and utilities
2. **gRPC-js Client Library** - gRPC client implementation for Node.js

This file is the bundled version of:
- `protobufjs` - JavaScript implementation of Protocol Buffers
- `@grpc/grpc-js` - Pure JavaScript gRPC client library

## Main Exports

### Protobuf Components

| Original Export | Deobfuscated Name | Purpose |
|----------------|-------------------|---------|
| `jK` | `ProtobufType` | Protobuf Type class - represents message types |
| `dK` | `ProtobufRoot` | Protobuf Root class - root namespace for definitions |
| `sO` | `ProtobufUtil` | Protobuf utility functions |
| `Jc` | `ProtobufLight` | Light build of protobufjs (minimal features) |
| `P9` | `ProtobufFull` | Full build of protobufjs (with parser) |
| `jL` | `ProtobufTokenizer` | Tokenizer for .proto file parsing |
| `PL` | `ProtobufEncoder` | Encoder for protobuf messages |
| `zL` | `ProtobufDecoder` | Decoder for protobuf messages |
| `AL` | `ProtobufVerifier` | Verifier for protobuf messages |
| `IL` | `ProtobufConverter` | Object converter (fromObject/toObject) |

### gRPC Components

| Original Export | Deobfuscated Name | Purpose |
|----------------|-------------------|---------|
| `Cp` | `GrpcConfig` | gRPC configuration (alternative resolver flag) |
| `_0x5921f0` | `GrpcSubchannel` | gRPC subchannel for connection management |
| `_0x113e97` | `GrpcCall` | gRPC call implementation |
| `_0x4ab36a` | `CompressionFilter` | gRPC compression filter |
| `_0x37c2a0` | `CompressionFilterFactory` | Factory for compression filters |
| `eX` | `GrpcControlPlaneUtils` | Control plane status code utilities |
| `AQ` | `GrpcDeadlineUtils` | Deadline/timeout utilities |

## Component Details

### 1. Protobuf Type Class (`jK` → `ProtobufType`)

The main class for representing protobuf message types.

**Key Methods:**
- `encode(message, writer)` - Encode message to binary
- `decode(reader, length)` - Decode binary to message
- `fromObject(object)` - Convert plain object to message
- `toObject(message, options)` - Convert message to plain object
- `verify(message)` - Verify message validity
- `create(values)` - Create new message instance
- `generateConstructor()` - Generate constructor function

**Properties:**
- `fields` - Field definitions
- `oneofs` - Oneof groups
- `fieldsById` - Fields indexed by ID
- `fieldsArray` - Fields as array
- `ctor` - Constructor function

### 2. Protobuf Root Class (`dK` → `ProtobufRoot`)

Root namespace for protobuf definitions. Manages loading and resolving .proto files.

**Key Methods:**
- `load(filename, callback)` - Load .proto file asynchronously
- `loadSync(filename)` - Load .proto file synchronously
- `addJSON(json)` - Add definitions from JSON
- `resolveAll()` - Resolve all type references
- `lookup(path)` - Lookup type by path
- `resolvePath(filename, importPath)` - Resolve import paths

**Properties:**
- `files` - Loaded file descriptors
- `deferred` - Deferred extensions
- `_fullyQualifiedObjects` - Fully qualified type names

### 3. Protobuf Utilities (`sO` → `ProtobufUtil`)

Utility functions for protobuf operations.

**Key Functions:**
- `codegen()` - Code generation utilities
- `toArray(object)` - Convert object to array
- `toObject(array)` - Convert array to object
- `safeProp(name)` - Get safe property accessor
- `isReserved(name)` - Check if name is reserved keyword
- `merge(target, source)` - Merge objects
- `oneOfGetter(oneof)` - Get oneof getter
- `oneOfSetter(oneof)` - Get oneof setter

### 4. Protobuf Parser (`Jc` → `ProtobufLight`, `P9` → `ProtobufFull`)

Two builds of protobufjs:
- **Light build** (`Jc`): Minimal features, no parser
- **Full build** (`P9`): Includes parser for .proto files

**Exports:**
- `load()` - Load .proto files
- `loadSync()` - Load .proto files synchronously
- `Type`, `Root`, `Enum`, `Field`, `Service`, `Method` - Core classes
- `encoder`, `decoder`, `verifier`, `converter` - Codec functions
- `util` - Utility functions

### 5. gRPC Subchannel (`_0x5921f0` → `GrpcSubchannel`)

Manages gRPC connection to a server endpoint.

**Key Methods:**
- `getConnectivityState()` - Get current connection state
- `startConnecting()` - Start connection attempt
- `getCallCredentials()` - Get call credentials
- `createCall(metadata, host, method, callbacks)` - Create gRPC call
- `addDataProducer(producer)` - Add data producer
- `removeDataProducer(producer)` - Remove data producer

**Properties:**
- `address` - Server address
- `options` - Connection options
- `dataProducers` - Active data producers

### 6. gRPC Call (`_0x113e97` → `GrpcCall`)

Represents a gRPC RPC call.

**Key Methods:**
- `start(metadata, callbacks)` - Start the call
- `sendMessage(message)` - Send message
- `halfClose()` - Half-close the call
- `cancelWithStatus(code, details)` - Cancel with status
- `getPeer()` - Get peer address

**Properties:**
- `method` - RPC method name
- `subchannel` - Associated subchannel
- `options` - Call options
- `filterStack` - Filter stack for interceptors

### 7. Compression Filter (`_0x4ab36a` → `CompressionFilter`)

Handles message compression/decompression in gRPC.

**Key Methods:**
- `sendMessage(message, flags)` - Compress and send message
- `receiveMessage(message)` - Decompress received message

### 8. Deadline Utilities (`AQ` → `GrpcDeadlineUtils`)

Functions for handling gRPC deadlines and timeouts.

**Key Functions:**
- `minDeadline(...deadlines)` - Get minimum deadline
- `getDeadlineTimeoutString(deadline)` - Format deadline as string
- `getRelativeTimeout(deadline)` - Get relative timeout in ms
- `deadlineToString(deadline)` - Convert deadline to ISO string
- `formatDateDifference(date1, date2)` - Format time difference

## Connection to Other Files

### Connection to file_1.js

**file_1.js** provides:
- Module helper functions (`y`, `a`) used to create modules
- Protobuf definitions (`NI`) - Google Cloud Secret Manager API definitions

**file_3.js** uses:
- Module helpers to create its exports
- Protobuf definitions from file_1.js to parse GCP API messages

**Relationship:**
```
file_1.js (protobuf definitions) 
    ↓
file_3.js (protobuf parser/encoder) 
    ↓
GCP Secrets Manager client (uses both)
```

### Connection to file_2.js

**file_2.js** provides:
- gRPC constants (`G1`) - Status codes, log verbosity
- Logger (`p1`) - gRPC logging

**file_3.js** uses:
- gRPC constants for status codes
- Logger for gRPC operations

**Relationship:**
```
file_2.js (gRPC constants & logger)
    ↓
file_3.js (gRPC client implementation)
    ↓
GCP Secrets Manager (uses gRPC client)
```

## Usage in Codebase

### Protobuf Usage

The protobuf components are used to:
1. **Parse protobuf definitions** from file_1.js
2. **Encode/decode messages** for GCP API calls
3. **Convert between objects and protobuf messages**

Example flow:
```javascript
// Load protobuf definitions from file_1.js
const root = ProtobufRoot.fromJSON(protobufDefinitions);

// Get Secret type
const SecretType = root.lookupType('google.cloud.secretmanager.v1.Secret');

// Encode message
const message = SecretType.create({ name: 'projects/.../secrets/...' });
const buffer = SecretType.encode(message).finish();

// Decode message
const decoded = SecretType.decode(buffer);
const object = SecretType.toObject(decoded);
```

### gRPC Usage

The gRPC components are used to:
1. **Establish connections** to GCP services
2. **Make RPC calls** to Secret Manager API
3. **Handle compression** and message encoding
4. **Manage deadlines** and timeouts

Example flow:
```javascript
// Create subchannel
const subchannel = new GrpcSubchannel(address, options);

// Create call
const call = subchannel.createCall(metadata, host, method, {
  onReceiveMessage: (message) => { ... },
  onReceiveStatus: (status) => { ... }
});

// Start call
call.start(metadata, callbacks);
```

## File Structure

```
file_3.js (7,508 lines)
├── Protobuf Components (lines 1-5979)
│   ├── Type class (jK)
│   ├── Root class (dK)
│   ├── Utilities (sO)
│   ├── Encoder (PL)
│   ├── Decoder (zL)
│   ├── Verifier (AL)
│   ├── Converter (IL)
│   ├── Parser (Jc, P9)
│   └── Tokenizer (jL)
└── gRPC Components (lines 5980-7508)
    ├── Subchannel (_0x5921f0)
    ├── Call (_0x113e97)
    ├── CompressionFilter (_0x4ab36a)
    ├── DeadlineUtils (AQ)
    └── Config (Cp)
```

## Dependencies

### Internal Dependencies (from other files)
- Uses module helpers from `file_1.js` (`y`, `a`)
- Uses protobuf definitions from `file_1.js` (`NI`)
- Uses gRPC constants from `file_2.js` (`G1`)

### External Dependencies
- Node.js built-in modules (fs, path, etc.)
- Network libraries for gRPC transport

## Key Functions and Classes

### Protobuf Encoding/Decoding
- `encode()` - Binary encoding
- `decode()` - Binary decoding
- `fromObject()` - Object to message
- `toObject()` - Message to object
- `verify()` - Message validation

### gRPC Communication
- `Subchannel` - Connection management
- `Call` - RPC call handling
- `CompressionFilter` - Message compression
- Deadline management - Timeout handling

## Usage in the Codebase

### Connection to GCP Secrets Manager

The protobuf and gRPC components from `file_3.js` are used by the GCP Secrets Manager client (found in `file_12.js`):

1. **Protobuf Definitions** (`file_1.js` → `file_3.js`):
   - Protobuf definitions from `file_1.js` are loaded using the Root class
   - The Type class is used to encode/decode Secret Manager API messages
   - Messages are serialized/deserialized for gRPC communication

2. **gRPC Client** (`file_3.js`):
   - Subchannel manages connections to `secretmanager.googleapis.com`
   - Call objects handle individual RPC calls (ListSecrets, AccessSecretVersion, etc.)
   - Compression filters handle message compression
   - Deadline utilities manage request timeouts

3. **GCP Client** (`file_12.js`):
   - Uses `SecretManagerServiceClient` which internally uses:
     - Protobuf parser to load API definitions
     - gRPC client to make RPC calls
     - Protobuf encoder/decoder for message serialization

### Data Flow

```
file_1.js (protobuf definitions)
    ↓
file_3.js (protobuf parser) → Parse definitions
    ↓
file_3.js (gRPC client) → Create service client
    ↓
file_12.js (GCP Secrets Manager) → Use client to call APIs
    ↓
Google Cloud Secret Manager API
```

### Example Usage Pattern

```javascript
// 1. Load protobuf definitions (from file_1.js)
const root = ProtobufRoot.fromJSON(protobufDefinitions);

// 2. Get Secret Manager service type
const SecretManagerService = root.lookupService('google.cloud.secretmanager.v1.SecretManagerService');

// 3. Create gRPC client
const subchannel = new GrpcSubchannel('secretmanager.googleapis.com:443', options);
const call = subchannel.createCall(metadata, host, method, callbacks);

// 4. Encode request message
const ListSecretsRequest = root.lookupType('google.cloud.secretmanager.v1.ListSecretsRequest');
const request = ListSecretsRequest.create({ parent: 'projects/my-project' });
const requestBuffer = ListSecretsRequest.encode(request).finish();

// 5. Make gRPC call
call.start(metadata, {
  onReceiveMessage: (responseBuffer) => {
    const ListSecretsResponse = root.lookupType('google.cloud.secretmanager.v1.ListSecretsResponse');
    const response = ListSecretsResponse.decode(responseBuffer);
    return response;
  }
});
```

## Notes

- This is **bundled third-party library code** (protobufjs + @grpc/grpc-js)
- The code is heavily obfuscated but follows standard library patterns
- It's used by GCP Secrets Manager client (in `file_12.js`) to communicate with Google Cloud APIs
- The protobuf definitions in `file_1.js` are parsed by the protobuf parser in this file
- The gRPC client here is used to make actual API calls to GCP services
- The gRPC constants from `file_2.js` (Status codes, LogVerbosity) are used throughout the gRPC client code

