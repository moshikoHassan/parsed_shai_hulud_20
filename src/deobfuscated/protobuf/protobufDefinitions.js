// Protobuf Definitions - deobfuscated from file_1.js (NI variable)
// This file contains Google Cloud Secret Manager protobuf definitions
// 
// The original code wraps this in a module factory function using the 'y' (createModule) helper
// This is a large data structure (4899 lines) containing:
// - Google Cloud Secret Manager API definitions (v1, v1beta2, v1beta1)
// - Google API protobuf definitions
// - Standard protobuf definitions
// - IAM protobuf definitions

// Note: The full protobuf definitions are in the original file_1.js
// This is a reference/wrapper file that documents what the definitions contain

import { createModule } from '../utils/moduleHelpers.js';

/**
 * Google Cloud Secret Manager Protobuf Definitions
 * 
 * Structure:
 * - google.cloud.secretmanager.v1: Secret Manager API v1
 *   - Secret, SecretVersion, Replication, etc.
 *   - SecretManagerService with methods (ListSecrets, CreateSecret, etc.)
 * - google.cloud.secretmanager.v1beta2: Secret Manager API v1beta2
 * - google.cloud.secretmanager.v1beta1: Secret Manager API v1beta1
 * - google.api: Google API common definitions
 *   - FieldBehavior, ResourceDescriptor, HttpRule, etc.
 * - google.protobuf: Standard protobuf definitions
 *   - FileDescriptorProto, DescriptorProto, FieldDescriptorProto, etc.
 * - google.iam.v1: IAM policy definitions
 *   - Policy, Binding, SetIamPolicyRequest, etc.
 * - google.type: Common type definitions
 *   - Expr (for IAM conditions)
 */
export const protobufDefinitions = createModule((exports) => {
  // The actual definitions would be imported from file_1.js
  // For now, this is a placeholder that documents the structure
  
  exports.nested = {
    google: {
      nested: {
        cloud: {
          nested: {
            secretmanager: {
              nested: {
                v1: {
                  // Secret Manager v1 API definitions
                  // Contains: Secret, SecretVersion, Replication, SecretManagerService, etc.
                },
                v1beta2: {
                  // Secret Manager v1beta2 API definitions
                },
                secrets: {
                  nested: {
                    v1beta1: {
                      // Secret Manager v1beta1 API definitions
                    }
                  }
                }
              }
            }
          }
        },
        api: {
          // Google API common definitions
          // FieldBehavior, ResourceDescriptor, HttpRule, MethodSettings, etc.
        },
        protobuf: {
          // Standard protobuf definitions
          // FileDescriptorProto, DescriptorProto, FieldDescriptorProto, etc.
        },
        iam: {
          nested: {
            v1: {
              // IAM policy definitions
              // Policy, Binding, SetIamPolicyRequest, GetIamPolicyRequest, etc.
            }
          }
        },
        type: {
          // Common type definitions
          // Expr (for IAM conditions)
        }
      }
    }
  };
});

// Export with original name for compatibility
export { protobufDefinitions as NI };

