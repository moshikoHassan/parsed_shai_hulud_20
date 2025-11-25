# Protobuf Definitions

This directory contains protobuf definitions extracted from `file_1.js`.

## Overview

The protobuf definitions (`NI` in the original code) are a large data structure (approximately 4,899 lines) that define:

1. **Google Cloud Secret Manager APIs** (v1, v1beta2, v1beta1)
2. **Google API Common Definitions**
3. **Standard Protobuf Definitions**
4. **IAM Policy Definitions**
5. **Common Type Definitions**

## Structure

### Google Cloud Secret Manager

#### v1 API
- **Secret**: Secret resource definition with fields (name, replication, createTime, labels, topics, expireTime, ttl, etag, rotation, versionAliases, annotations, versionDestroyTtl, customerManagedEncryption, tags)
- **SecretVersion**: Version of a secret with state management
- **Replication**: Replication configuration (automatic or user-managed)
- **SecretPayload**: Secret data payload
- **SecretManagerService**: Service with methods:
  - ListSecrets
  - CreateSecret
  - AddSecretVersion
  - GetSecret
  - UpdateSecret
  - DeleteSecret
  - ListSecretVersions
  - GetSecretVersion
  - AccessSecretVersion
  - DisableSecretVersion
  - EnableSecretVersion
  - DestroySecretVersion
  - SetIamPolicy
  - GetIamPolicy
  - TestIamPermissions

#### v1beta2 API
Similar structure to v1 but with beta API paths

#### v1beta1 API
Older version of the API with simpler structure

### Google API Common Definitions

- **FieldBehavior**: Field behavior annotations (REQUIRED, OPTIONAL, OUTPUT_ONLY, etc.)
- **ResourceDescriptor**: Resource type definitions
- **HttpRule**: HTTP method and path mappings
- **MethodSettings**: Method-specific settings
- **ClientLibrarySettings**: Client library generation settings

### Standard Protobuf Definitions

- **FileDescriptorProto**: File descriptor structure
- **DescriptorProto**: Message type descriptor
- **FieldDescriptorProto**: Field descriptor
- **EnumDescriptorProto**: Enum descriptor
- **ServiceDescriptorProto**: Service descriptor
- **MethodDescriptorProto**: Method descriptor
- **FileOptions, MessageOptions, FieldOptions**: Various option types
- **FeatureSet**: Protobuf feature sets
- **Timestamp, Duration, FieldMask, Empty**: Common well-known types

### IAM Policy Definitions

- **Policy**: IAM policy with bindings and audit configs
- **Binding**: Role binding with members and conditions
- **SetIamPolicyRequest/Response**: Set policy requests
- **GetIamPolicyRequest/Response**: Get policy requests
- **TestIamPermissionsRequest/Response**: Test permissions requests

### Common Type Definitions

- **Expr**: Expression type for IAM conditions

## Usage

The protobuf definitions are used by the GCP Secrets Manager client to:
1. Define API request/response types
2. Generate client code
3. Validate API calls
4. Serialize/deserialize messages

## Original Location

These definitions were originally in `file_1.js` as the `NI` variable, wrapped in a module factory function using the `y()` (createModule) helper.

## Note

The full protobuf definitions are very large (nearly 5,000 lines) and are primarily data structures rather than executable code. They don't require extensive deobfuscation as they're mostly declarative API definitions.

