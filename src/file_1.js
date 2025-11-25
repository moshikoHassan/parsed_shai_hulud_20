var rL0 = Object.create;
var {
  getPrototypeOf: sL0,
  defineProperty: KI,
  getOwnPropertyNames: eL0
} = Object;
var OM0 = Object.prototype.hasOwnProperty;
var a = (_0x679b62, _0x4830ad, _0x5434bd) => {
  _0x5434bd = _0x679b62 != null ? rL0(sL0(_0x679b62)) : {};
  let _0x277045 = _0x4830ad || !_0x679b62 || !_0x679b62.__esModule ? KI(_0x5434bd, "default", {
    'value': _0x679b62,
    'enumerable': true
  }) : _0x5434bd;
  for (let _0xf9807e of eL0(_0x679b62)) if (!OM0.call(_0x277045, _0xf9807e)) {
    KI(_0x277045, _0xf9807e, {
      'get': () => _0x679b62[_0xf9807e],
      'enumerable': true
    });
  }
  return _0x277045;
};
var y = (_0x1cda43, _0xee15d8) => () => (_0xee15d8 || _0x1cda43((_0xee15d8 = {
  'exports': {}
}).exports, _0xee15d8), _0xee15d8.exports);
var e1 = (_0xe5c5b2, _0x560cf6) => {
  for (var _0xcf92ec in _0x560cf6) KI(_0xe5c5b2, _0xcf92ec, {
    'get': _0x560cf6[_0xcf92ec],
    'enumerable': true,
    'configurable': true,
    'set': _0x25a2cf => _0x560cf6[_0xcf92ec] = () => _0x25a2cf
  });
};
var _0 = (_0x4fa655, _0x453910) => () => (_0x4fa655 && (_0x453910 = _0x4fa655(_0x4fa655 = 0x0)), _0x453910);
var e = import.meta.require;
var NI = y((_0x472caa, _0x21af4a) => {
  _0x21af4a.exports = {
    'nested': {
      'google': {
        'nested': {
          'cloud': {
            'nested': {
              'secretmanager': {
                'nested': {
                  'v1': {
                    'options': {
                      'csharp_namespace': "Google.Cloud.SecretManager.V1",
                      'go_package': "cloud.google.com/go/secretmanager/apiv1/secretmanagerpb;secretmanagerpb",
                      'java_multiple_files': true,
                      'java_outer_classname': "ServiceProto",
                      'java_package': 'com.google.cloud.secretmanager.v1',
                      'objc_class_prefix': "GSM",
                      'php_namespace': "Google\\Cloud\\SecretManager\\V1",
                      'ruby_package': 'Google::Cloud::SecretManager::V1'
                    },
                    'nested': {
                      'Secret': {
                        'options': {
                          '(google.api.resource).type': 'secretmanager.googleapis.com/Secret',
                          '(google.api.resource).pattern': "projects/{project}/locations/{location}/secrets/{secret}",
                          '(google.api.resource).plural': "secrets",
                          '(google.api.resource).singular': "secret"
                        },
                        'oneofs': {
                          'expiration': {
                            'oneof': ['expireTime', 'ttl']
                          }
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'OUTPUT_ONLY'
                            }
                          },
                          'replication': {
                            'type': 'Replication',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'createTime': {
                            'type': 'google.protobuf.Timestamp',
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': 'OUTPUT_ONLY'
                            }
                          },
                          'labels': {
                            'keyType': 'string',
                            'type': "string",
                            'id': 0x4
                          },
                          'topics': {
                            'rule': "repeated",
                            'type': 'Topic',
                            'id': 0x5,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'expireTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x6,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'ttl': {
                            'type': "google.protobuf.Duration",
                            'id': 0x7,
                            'options': {
                              '(google.api.field_behavior)': "INPUT_ONLY"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x8,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'rotation': {
                            'type': "Rotation",
                            'id': 0x9,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'versionAliases': {
                            'keyType': "string",
                            'type': "int64",
                            'id': 0xb,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'annotations': {
                            'keyType': "string",
                            'type': "string",
                            'id': 0xd,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'versionDestroyTtl': {
                            'type': "google.protobuf.Duration",
                            'id': 0xe,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'customerManagedEncryption': {
                            'type': "CustomerManagedEncryption",
                            'id': 0xf,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'tags': {
                            'keyType': "string",
                            'type': "string",
                            'id': 0x10,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'SecretVersion': {
                        'options': {
                          '(google.api.resource).type': "secretmanager.googleapis.com/SecretVersion",
                          '(google.api.resource).pattern': 'projects/{project}/locations/{location}/secrets/{secret}/versions/{secret_version}',
                          '(google.api.resource).plural': 'secretVersions',
                          '(google.api.resource).singular': "secretVersion"
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'createTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'destroyTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'state': {
                            'type': "State",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'replicationStatus': {
                            'type': 'ReplicationStatus',
                            'id': 0x5
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x6,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'clientSpecifiedPayloadChecksum': {
                            'type': "bool",
                            'id': 0x7,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'scheduledDestroyTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x8,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'customerManagedEncryption': {
                            'type': "CustomerManagedEncryptionStatus",
                            'id': 0x9,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          }
                        },
                        'nested': {
                          'State': {
                            'values': {
                              'STATE_UNSPECIFIED': 0x0,
                              'ENABLED': 0x1,
                              'DISABLED': 0x2,
                              'DESTROYED': 0x3
                            }
                          }
                        }
                      },
                      'Replication': {
                        'oneofs': {
                          'replication': {
                            'oneof': ["automatic", "userManaged"]
                          }
                        },
                        'fields': {
                          'automatic': {
                            'type': "Automatic",
                            'id': 0x1
                          },
                          'userManaged': {
                            'type': "UserManaged",
                            'id': 0x2
                          }
                        },
                        'nested': {
                          'Automatic': {
                            'fields': {
                              'customerManagedEncryption': {
                                'type': 'CustomerManagedEncryption',
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': 'OPTIONAL'
                                }
                              }
                            }
                          },
                          'UserManaged': {
                            'fields': {
                              'replicas': {
                                'rule': "repeated",
                                'type': 'Replica',
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "REQUIRED"
                                }
                              }
                            },
                            'nested': {
                              'Replica': {
                                'fields': {
                                  'location': {
                                    'type': "string",
                                    'id': 0x1
                                  },
                                  'customerManagedEncryption': {
                                    'type': 'CustomerManagedEncryption',
                                    'id': 0x2,
                                    'options': {
                                      '(google.api.field_behavior)': "OPTIONAL"
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      },
                      'CustomerManagedEncryption': {
                        'fields': {
                          'kmsKeyName': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED'
                            }
                          }
                        }
                      },
                      'ReplicationStatus': {
                        'oneofs': {
                          'replicationStatus': {
                            'oneof': ["automatic", "userManaged"]
                          }
                        },
                        'fields': {
                          'automatic': {
                            'type': "AutomaticStatus",
                            'id': 0x1
                          },
                          'userManaged': {
                            'type': "UserManagedStatus",
                            'id': 0x2
                          }
                        },
                        'nested': {
                          'AutomaticStatus': {
                            'fields': {
                              'customerManagedEncryption': {
                                'type': 'CustomerManagedEncryptionStatus',
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': 'OUTPUT_ONLY'
                                }
                              }
                            }
                          },
                          'UserManagedStatus': {
                            'fields': {
                              'replicas': {
                                'rule': 'repeated',
                                'type': "ReplicaStatus",
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "OUTPUT_ONLY"
                                }
                              }
                            },
                            'nested': {
                              'ReplicaStatus': {
                                'fields': {
                                  'location': {
                                    'type': "string",
                                    'id': 0x1,
                                    'options': {
                                      '(google.api.field_behavior)': 'OUTPUT_ONLY'
                                    }
                                  },
                                  'customerManagedEncryption': {
                                    'type': "CustomerManagedEncryptionStatus",
                                    'id': 0x2,
                                    'options': {
                                      '(google.api.field_behavior)': "OUTPUT_ONLY"
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      },
                      'CustomerManagedEncryptionStatus': {
                        'fields': {
                          'kmsKeyVersionName': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED'
                            }
                          }
                        }
                      },
                      'Topic': {
                        'options': {
                          '(google.api.resource).type': "pubsub.googleapis.com/Topic",
                          '(google.api.resource).pattern': "projects/{project}/topics/{topic}"
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'IDENTIFIER'
                            }
                          }
                        }
                      },
                      'Rotation': {
                        'fields': {
                          'nextRotationTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'rotationPeriod': {
                            'type': "google.protobuf.Duration",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "INPUT_ONLY"
                            }
                          }
                        }
                      },
                      'SecretPayload': {
                        'oneofs': {
                          '_dataCrc32c': {
                            'oneof': ["dataCrc32c"]
                          }
                        },
                        'fields': {
                          'data': {
                            'type': "bytes",
                            'id': 0x1
                          },
                          'dataCrc32c': {
                            'type': 'int64',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL",
                              'proto3_optional': true
                            }
                          }
                        }
                      },
                      'SecretManagerService': {
                        'options': {
                          '(google.api.default_host)': "secretmanager.googleapis.com",
                          '(google.api.oauth_scopes)': "https://www.googleapis.com/auth/cloud-platform"
                        },
                        'methods': {
                          'ListSecrets': {
                            'requestType': "ListSecretsRequest",
                            'responseType': "ListSecretsResponse",
                            'options': {
                              '(google.api.http).get': "/v1/{parent=projects/*}/secrets",
                              '(google.api.http).additional_bindings.get': "/v1/{parent=projects/*/locations/*}/secrets",
                              '(google.api.method_signature)': "parent"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{parent=projects/*}/secrets",
                                'additional_bindings': {
                                  'get': "/v1/{parent=projects/*/locations/*}/secrets"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent"
                            }]
                          },
                          'CreateSecret': {
                            'requestType': "CreateSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).post': '/v1/{parent=projects/*}/secrets',
                              '(google.api.http).body': "secret",
                              '(google.api.http).additional_bindings.post': '/v1/{parent=projects/*/locations/*}/secrets',
                              '(google.api.http).additional_bindings.body': "secret",
                              '(google.api.method_signature)': 'parent,secret_id,secret'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1/{parent=projects/*}/secrets',
                                'body': "secret",
                                'additional_bindings': {
                                  'post': '/v1/{parent=projects/*/locations/*}/secrets',
                                  'body': "secret"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent,secret_id,secret"
                            }]
                          },
                          'AddSecretVersion': {
                            'requestType': 'AddSecretVersionRequest',
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1/{parent=projects/*/secrets/*}:addVersion",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1/{parent=projects/*/locations/*/secrets/*}:addVersion",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': 'parent,payload'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1/{parent=projects/*/secrets/*}:addVersion',
                                'body': '*',
                                'additional_bindings': {
                                  'post': '/v1/{parent=projects/*/locations/*/secrets/*}:addVersion',
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent,payload"
                            }]
                          },
                          'GetSecret': {
                            'requestType': "GetSecretRequest",
                            'responseType': 'Secret',
                            'options': {
                              '(google.api.http).get': "/v1/{name=projects/*/secrets/*}",
                              '(google.api.http).additional_bindings.get': "/v1/{name=projects/*/locations/*/secrets/*}",
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{name=projects/*/secrets/*}",
                                'additional_bindings': {
                                  'get': "/v1/{name=projects/*/locations/*/secrets/*}"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'UpdateSecret': {
                            'requestType': "UpdateSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).patch': "/v1/{secret.name=projects/*/secrets/*}",
                              '(google.api.http).body': 'secret',
                              '(google.api.http).additional_bindings.patch': '/v1/{secret.name=projects/*/locations/*/secrets/*}',
                              '(google.api.http).additional_bindings.body': 'secret',
                              '(google.api.method_signature)': "secret,update_mask"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'patch': '/v1/{secret.name=projects/*/secrets/*}',
                                'body': "secret",
                                'additional_bindings': {
                                  'patch': "/v1/{secret.name=projects/*/locations/*/secrets/*}",
                                  'body': "secret"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "secret,update_mask"
                            }]
                          },
                          'DeleteSecret': {
                            'requestType': 'DeleteSecretRequest',
                            'responseType': "google.protobuf.Empty",
                            'options': {
                              '(google.api.http).delete': "/v1/{name=projects/*/secrets/*}",
                              '(google.api.http).additional_bindings.delete': "/v1/{name=projects/*/locations/*/secrets/*}",
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'delete': '/v1/{name=projects/*/secrets/*}',
                                'additional_bindings': {
                                  'delete': '/v1/{name=projects/*/locations/*/secrets/*}'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'ListSecretVersions': {
                            'requestType': "ListSecretVersionsRequest",
                            'responseType': "ListSecretVersionsResponse",
                            'options': {
                              '(google.api.http).get': "/v1/{parent=projects/*/secrets/*}/versions",
                              '(google.api.http).additional_bindings.get': '/v1/{parent=projects/*/locations/*/secrets/*}/versions',
                              '(google.api.method_signature)': "parent"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{parent=projects/*/secrets/*}/versions",
                                'additional_bindings': {
                                  'get': "/v1/{parent=projects/*/locations/*/secrets/*}/versions"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent"
                            }]
                          },
                          'GetSecretVersion': {
                            'requestType': "GetSecretVersionRequest",
                            'responseType': 'SecretVersion',
                            'options': {
                              '(google.api.http).get': '/v1/{name=projects/*/secrets/*/versions/*}',
                              '(google.api.http).additional_bindings.get': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}",
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{name=projects/*/secrets/*/versions/*}",
                                'additional_bindings': {
                                  'get': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'AccessSecretVersion': {
                            'requestType': "AccessSecretVersionRequest",
                            'responseType': "AccessSecretVersionResponse",
                            'options': {
                              '(google.api.http).get': "/v1/{name=projects/*/secrets/*/versions/*}:access",
                              '(google.api.http).additional_bindings.get': '/v1/{name=projects/*/locations/*/secrets/*/versions/*}:access',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{name=projects/*/secrets/*/versions/*}:access",
                                'additional_bindings': {
                                  'get': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:access"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'DisableSecretVersion': {
                            'requestType': "DisableSecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1/{name=projects/*/secrets/*/versions/*}:disable",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:disable",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1/{name=projects/*/secrets/*/versions/*}:disable",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:disable",
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'EnableSecretVersion': {
                            'requestType': "EnableSecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1/{name=projects/*/secrets/*/versions/*}:enable",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:enable",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1/{name=projects/*/secrets/*/versions/*}:enable",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:enable",
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'DestroySecretVersion': {
                            'requestType': "DestroySecretVersionRequest",
                            'responseType': 'SecretVersion',
                            'options': {
                              '(google.api.http).post': "/v1/{name=projects/*/secrets/*/versions/*}:destroy",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:destroy",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1/{name=projects/*/secrets/*/versions/*}:destroy",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1/{name=projects/*/locations/*/secrets/*/versions/*}:destroy",
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'SetIamPolicy': {
                            'requestType': "google.iam.v1.SetIamPolicyRequest",
                            'responseType': "google.iam.v1.Policy",
                            'options': {
                              '(google.api.http).post': "/v1/{resource=projects/*/secrets/*}:setIamPolicy",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': '/v1/{resource=projects/*/locations/*/secrets/*}:setIamPolicy',
                              '(google.api.http).additional_bindings.body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1/{resource=projects/*/secrets/*}:setIamPolicy",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1/{resource=projects/*/locations/*/secrets/*}:setIamPolicy",
                                  'body': '*'
                                }
                              }
                            }]
                          },
                          'GetIamPolicy': {
                            'requestType': "google.iam.v1.GetIamPolicyRequest",
                            'responseType': 'google.iam.v1.Policy',
                            'options': {
                              '(google.api.http).get': "/v1/{resource=projects/*/secrets/*}:getIamPolicy",
                              '(google.api.http).additional_bindings.get': "/v1/{resource=projects/*/locations/*/secrets/*}:getIamPolicy"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1/{resource=projects/*/secrets/*}:getIamPolicy",
                                'additional_bindings': {
                                  'get': "/v1/{resource=projects/*/locations/*/secrets/*}:getIamPolicy"
                                }
                              }
                            }]
                          },
                          'TestIamPermissions': {
                            'requestType': "google.iam.v1.TestIamPermissionsRequest",
                            'responseType': "google.iam.v1.TestIamPermissionsResponse",
                            'options': {
                              '(google.api.http).post': '/v1/{resource=projects/*/secrets/*}:testIamPermissions',
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1/{resource=projects/*/locations/*/secrets/*}:testIamPermissions",
                              '(google.api.http).additional_bindings.body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1/{resource=projects/*/secrets/*}:testIamPermissions',
                                'body': '*',
                                'additional_bindings': {
                                  'post': '/v1/{resource=projects/*/locations/*/secrets/*}:testIamPermissions',
                                  'body': '*'
                                }
                              }
                            }]
                          }
                        }
                      },
                      'ListSecretsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).child_type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'pageSize': {
                            'type': 'int32',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'pageToken': {
                            'type': "string",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'filter': {
                            'type': "string",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'ListSecretsResponse': {
                        'fields': {
                          'secrets': {
                            'rule': "repeated",
                            'type': 'Secret',
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': "string",
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': "int32",
                            'id': 0x3
                          }
                        }
                      },
                      'CreateSecretRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).child_type': 'secretmanager.googleapis.com/Secret'
                            }
                          },
                          'secretId': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'secret': {
                            'type': "Secret",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED'
                            }
                          }
                        }
                      },
                      'AddSecretVersionRequest': {
                        'fields': {
                          'parent': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED',
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'payload': {
                            'type': 'SecretPayload',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'GetSecretRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          }
                        }
                      },
                      'ListSecretVersionsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'pageSize': {
                            'type': 'int32',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'pageToken': {
                            'type': "string",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'filter': {
                            'type': "string",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          }
                        }
                      },
                      'ListSecretVersionsResponse': {
                        'fields': {
                          'versions': {
                            'rule': "repeated",
                            'type': 'SecretVersion',
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': 'string',
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': "int32",
                            'id': 0x3
                          }
                        }
                      },
                      'GetSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      },
                      'UpdateSecretRequest': {
                        'fields': {
                          'secret': {
                            'type': "Secret",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'updateMask': {
                            'type': "google.protobuf.FieldMask",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'AccessSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      },
                      'AccessSecretVersionResponse': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          },
                          'payload': {
                            'type': "SecretPayload",
                            'id': 0x2
                          }
                        }
                      },
                      'DeleteSecretRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'DisableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED',
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'EnableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          }
                        }
                      },
                      'DestroySecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      }
                    }
                  },
                  'v1beta2': {
                    'options': {
                      'csharp_namespace': "Google.Cloud.SecretManager.V1Beta2",
                      'go_package': "cloud.google.com/go/secretmanager/apiv1beta2/secretmanagerpb;secretmanagerpb",
                      'java_multiple_files': true,
                      'java_outer_classname': 'ServiceProto',
                      'java_package': 'com.google.cloud.secretmanager.v1beta2',
                      'objc_class_prefix': "GSM",
                      'php_namespace': "Google\\Cloud\\SecretManager\\V1beta2",
                      'ruby_package': "Google::Cloud::SecretManager::V1beta2"
                    },
                    'nested': {
                      'Secret': {
                        'options': {
                          '(google.api.resource).type': "secretmanager.googleapis.com/Secret",
                          '(google.api.resource).pattern': 'projects/{project}/locations/{location}/secrets/{secret}',
                          '(google.api.resource).plural': "secrets",
                          '(google.api.resource).singular': "secret"
                        },
                        'oneofs': {
                          'expiration': {
                            'oneof': ["expireTime", "ttl"]
                          }
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'OUTPUT_ONLY'
                            }
                          },
                          'replication': {
                            'type': 'Replication',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'createTime': {
                            'type': 'google.protobuf.Timestamp',
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'labels': {
                            'keyType': "string",
                            'type': 'string',
                            'id': 0x4
                          },
                          'topics': {
                            'rule': 'repeated',
                            'type': "Topic",
                            'id': 0x5,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'expireTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x6,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'ttl': {
                            'type': "google.protobuf.Duration",
                            'id': 0x7,
                            'options': {
                              '(google.api.field_behavior)': "INPUT_ONLY"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x8,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'rotation': {
                            'type': "Rotation",
                            'id': 0x9,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'versionAliases': {
                            'keyType': "string",
                            'type': 'int64',
                            'id': 0xb,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'annotations': {
                            'keyType': 'string',
                            'type': "string",
                            'id': 0xd,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'versionDestroyTtl': {
                            'type': 'google.protobuf.Duration',
                            'id': 0xe,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'customerManagedEncryption': {
                            'type': "CustomerManagedEncryption",
                            'id': 0xf,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          }
                        }
                      },
                      'SecretVersion': {
                        'options': {
                          '(google.api.resource).type': "secretmanager.googleapis.com/SecretVersion",
                          '(google.api.resource).pattern': "projects/{project}/locations/{location}/secrets/{secret}/versions/{secret_version}",
                          '(google.api.resource).plural': 'secretVersions',
                          '(google.api.resource).singular': 'secretVersion'
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'createTime': {
                            'type': 'google.protobuf.Timestamp',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'destroyTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'state': {
                            'type': 'State',
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'replicationStatus': {
                            'type': 'ReplicationStatus',
                            'id': 0x5
                          },
                          'etag': {
                            'type': 'string',
                            'id': 0x6,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'clientSpecifiedPayloadChecksum': {
                            'type': "bool",
                            'id': 0x7,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'scheduledDestroyTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x8,
                            'options': {
                              '(google.api.field_behavior)': 'OUTPUT_ONLY'
                            }
                          },
                          'customerManagedEncryption': {
                            'type': "CustomerManagedEncryptionStatus",
                            'id': 0x9,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          }
                        },
                        'nested': {
                          'State': {
                            'values': {
                              'STATE_UNSPECIFIED': 0x0,
                              'ENABLED': 0x1,
                              'DISABLED': 0x2,
                              'DESTROYED': 0x3
                            }
                          }
                        }
                      },
                      'Replication': {
                        'oneofs': {
                          'replication': {
                            'oneof': ['automatic', "userManaged"]
                          }
                        },
                        'fields': {
                          'automatic': {
                            'type': 'Automatic',
                            'id': 0x1
                          },
                          'userManaged': {
                            'type': "UserManaged",
                            'id': 0x2
                          }
                        },
                        'nested': {
                          'Automatic': {
                            'fields': {
                              'customerManagedEncryption': {
                                'type': "CustomerManagedEncryption",
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "OPTIONAL"
                                }
                              }
                            }
                          },
                          'UserManaged': {
                            'fields': {
                              'replicas': {
                                'rule': "repeated",
                                'type': "Replica",
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "REQUIRED"
                                }
                              }
                            },
                            'nested': {
                              'Replica': {
                                'fields': {
                                  'location': {
                                    'type': "string",
                                    'id': 0x1
                                  },
                                  'customerManagedEncryption': {
                                    'type': "CustomerManagedEncryption",
                                    'id': 0x2,
                                    'options': {
                                      '(google.api.field_behavior)': "OPTIONAL"
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      },
                      'CustomerManagedEncryption': {
                        'fields': {
                          'kmsKeyName': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'ReplicationStatus': {
                        'oneofs': {
                          'replicationStatus': {
                            'oneof': ['automatic', "userManaged"]
                          }
                        },
                        'fields': {
                          'automatic': {
                            'type': "AutomaticStatus",
                            'id': 0x1
                          },
                          'userManaged': {
                            'type': "UserManagedStatus",
                            'id': 0x2
                          }
                        },
                        'nested': {
                          'AutomaticStatus': {
                            'fields': {
                              'customerManagedEncryption': {
                                'type': 'CustomerManagedEncryptionStatus',
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "OUTPUT_ONLY"
                                }
                              }
                            }
                          },
                          'UserManagedStatus': {
                            'fields': {
                              'replicas': {
                                'rule': "repeated",
                                'type': "ReplicaStatus",
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': "OUTPUT_ONLY"
                                }
                              }
                            },
                            'nested': {
                              'ReplicaStatus': {
                                'fields': {
                                  'location': {
                                    'type': "string",
                                    'id': 0x1,
                                    'options': {
                                      '(google.api.field_behavior)': "OUTPUT_ONLY"
                                    }
                                  },
                                  'customerManagedEncryption': {
                                    'type': "CustomerManagedEncryptionStatus",
                                    'id': 0x2,
                                    'options': {
                                      '(google.api.field_behavior)': 'OUTPUT_ONLY'
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      },
                      'CustomerManagedEncryptionStatus': {
                        'fields': {
                          'kmsKeyVersionName': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'Topic': {
                        'options': {
                          '(google.api.resource).type': "pubsub.googleapis.com/Topic",
                          '(google.api.resource).pattern': "projects/{project}/topics/{topic}"
                        },
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'Rotation': {
                        'fields': {
                          'nextRotationTime': {
                            'type': 'google.protobuf.Timestamp',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'rotationPeriod': {
                            'type': "google.protobuf.Duration",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "INPUT_ONLY"
                            }
                          }
                        }
                      },
                      'SecretPayload': {
                        'oneofs': {
                          '_dataCrc32c': {
                            'oneof': ["dataCrc32c"]
                          }
                        },
                        'fields': {
                          'data': {
                            'type': "bytes",
                            'id': 0x1
                          },
                          'dataCrc32c': {
                            'type': "int64",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL",
                              'proto3_optional': true
                            }
                          }
                        }
                      },
                      'SecretManagerService': {
                        'options': {
                          '(google.api.default_host)': "secretmanager.googleapis.com",
                          '(google.api.oauth_scopes)': 'https://www.googleapis.com/auth/cloud-platform'
                        },
                        'methods': {
                          'ListSecrets': {
                            'requestType': "ListSecretsRequest",
                            'responseType': "ListSecretsResponse",
                            'options': {
                              '(google.api.http).get': "/v1beta2/{parent=projects/*}/secrets",
                              '(google.api.http).additional_bindings.get': "/v1beta2/{parent=projects/*/locations/*}/secrets",
                              '(google.api.method_signature)': "parent"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta2/{parent=projects/*}/secrets",
                                'additional_bindings': {
                                  'get': "/v1beta2/{parent=projects/*/locations/*}/secrets"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent"
                            }]
                          },
                          'CreateSecret': {
                            'requestType': "CreateSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).post': "/v1beta2/{parent=projects/*}/secrets",
                              '(google.api.http).body': 'secret',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{parent=projects/*/locations/*}/secrets",
                              '(google.api.http).additional_bindings.body': 'secret',
                              '(google.api.method_signature)': "parent,secret_id,secret"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{parent=projects/*}/secrets",
                                'body': "secret",
                                'additional_bindings': {
                                  'post': '/v1beta2/{parent=projects/*/locations/*}/secrets',
                                  'body': 'secret'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent,secret_id,secret"
                            }]
                          },
                          'AddSecretVersion': {
                            'requestType': "AddSecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1beta2/{parent=projects/*/secrets/*}:addVersion",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{parent=projects/*/locations/*/secrets/*}:addVersion",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': "parent,payload"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{parent=projects/*/secrets/*}:addVersion",
                                'body': '*',
                                'additional_bindings': {
                                  'post': '/v1beta2/{parent=projects/*/locations/*/secrets/*}:addVersion',
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "parent,payload"
                            }]
                          },
                          'GetSecret': {
                            'requestType': "GetSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).get': "/v1beta2/{name=projects/*/secrets/*}",
                              '(google.api.http).additional_bindings.get': "/v1beta2/{name=projects/*/locations/*/secrets/*}",
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta2/{name=projects/*/secrets/*}",
                                'additional_bindings': {
                                  'get': "/v1beta2/{name=projects/*/locations/*/secrets/*}"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'UpdateSecret': {
                            'requestType': "UpdateSecretRequest",
                            'responseType': 'Secret',
                            'options': {
                              '(google.api.http).patch': "/v1beta2/{secret.name=projects/*/secrets/*}",
                              '(google.api.http).body': "secret",
                              '(google.api.http).additional_bindings.patch': "/v1beta2/{secret.name=projects/*/locations/*/secrets/*}",
                              '(google.api.http).additional_bindings.body': "secret",
                              '(google.api.method_signature)': 'secret,update_mask'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'patch': "/v1beta2/{secret.name=projects/*/secrets/*}",
                                'body': "secret",
                                'additional_bindings': {
                                  'patch': "/v1beta2/{secret.name=projects/*/locations/*/secrets/*}",
                                  'body': "secret"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "secret,update_mask"
                            }]
                          },
                          'DeleteSecret': {
                            'requestType': 'DeleteSecretRequest',
                            'responseType': "google.protobuf.Empty",
                            'options': {
                              '(google.api.http).delete': "/v1beta2/{name=projects/*/secrets/*}",
                              '(google.api.http).additional_bindings.delete': "/v1beta2/{name=projects/*/locations/*/secrets/*}",
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'delete': "/v1beta2/{name=projects/*/secrets/*}",
                                'additional_bindings': {
                                  'delete': "/v1beta2/{name=projects/*/locations/*/secrets/*}"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'ListSecretVersions': {
                            'requestType': "ListSecretVersionsRequest",
                            'responseType': "ListSecretVersionsResponse",
                            'options': {
                              '(google.api.http).get': '/v1beta2/{parent=projects/*/secrets/*}/versions',
                              '(google.api.http).additional_bindings.get': '/v1beta2/{parent=projects/*/locations/*/secrets/*}/versions',
                              '(google.api.method_signature)': 'parent'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta2/{parent=projects/*/secrets/*}/versions",
                                'additional_bindings': {
                                  'get': "/v1beta2/{parent=projects/*/locations/*/secrets/*}/versions"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': 'parent'
                            }]
                          },
                          'GetSecretVersion': {
                            'requestType': 'GetSecretVersionRequest',
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).get': "/v1beta2/{name=projects/*/secrets/*/versions/*}",
                              '(google.api.http).additional_bindings.get': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}",
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta2/{name=projects/*/secrets/*/versions/*}",
                                'additional_bindings': {
                                  'get': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'AccessSecretVersion': {
                            'requestType': "AccessSecretVersionRequest",
                            'responseType': 'AccessSecretVersionResponse',
                            'options': {
                              '(google.api.http).get': "/v1beta2/{name=projects/*/secrets/*/versions/*}:access",
                              '(google.api.http).additional_bindings.get': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:access",
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': '/v1beta2/{name=projects/*/secrets/*/versions/*}:access',
                                'additional_bindings': {
                                  'get': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:access"
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'DisableSecretVersion': {
                            'requestType': 'DisableSecretVersionRequest',
                            'responseType': 'SecretVersion',
                            'options': {
                              '(google.api.http).post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:disable",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:disable",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:disable",
                                'body': '*',
                                'additional_bindings': {
                                  'post': '/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:disable',
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': 'name'
                            }]
                          },
                          'EnableSecretVersion': {
                            'requestType': "EnableSecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:enable",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:enable",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:enable",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:enable",
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'DestroySecretVersion': {
                            'requestType': "DestroySecretVersionRequest",
                            'responseType': 'SecretVersion',
                            'options': {
                              '(google.api.http).post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:destroy",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:destroy",
                              '(google.api.http).additional_bindings.body': '*',
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{name=projects/*/secrets/*/versions/*}:destroy",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1beta2/{name=projects/*/locations/*/secrets/*/versions/*}:destroy",
                                  'body': '*'
                                }
                              }
                            }, {
                              '(google.api.method_signature)': 'name'
                            }]
                          },
                          'SetIamPolicy': {
                            'requestType': 'google.iam.v1.SetIamPolicyRequest',
                            'responseType': "google.iam.v1.Policy",
                            'options': {
                              '(google.api.http).post': "/v1beta2/{resource=projects/*/secrets/*}:setIamPolicy",
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{resource=projects/*/locations/*/secrets/*}:setIamPolicy",
                              '(google.api.http).additional_bindings.body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{resource=projects/*/secrets/*}:setIamPolicy",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1beta2/{resource=projects/*/locations/*/secrets/*}:setIamPolicy",
                                  'body': '*'
                                }
                              }
                            }]
                          },
                          'GetIamPolicy': {
                            'requestType': "google.iam.v1.GetIamPolicyRequest",
                            'responseType': "google.iam.v1.Policy",
                            'options': {
                              '(google.api.http).get': '/v1beta2/{resource=projects/*/secrets/*}:getIamPolicy',
                              '(google.api.http).additional_bindings.get': "/v1beta2/{resource=projects/*/locations/*/secrets/*}:getIamPolicy"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta2/{resource=projects/*/secrets/*}:getIamPolicy",
                                'additional_bindings': {
                                  'get': '/v1beta2/{resource=projects/*/locations/*/secrets/*}:getIamPolicy'
                                }
                              }
                            }]
                          },
                          'TestIamPermissions': {
                            'requestType': "google.iam.v1.TestIamPermissionsRequest",
                            'responseType': "google.iam.v1.TestIamPermissionsResponse",
                            'options': {
                              '(google.api.http).post': '/v1beta2/{resource=projects/*/secrets/*}:testIamPermissions',
                              '(google.api.http).body': '*',
                              '(google.api.http).additional_bindings.post': "/v1beta2/{resource=projects/*/locations/*/secrets/*}:testIamPermissions",
                              '(google.api.http).additional_bindings.body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta2/{resource=projects/*/secrets/*}:testIamPermissions",
                                'body': '*',
                                'additional_bindings': {
                                  'post': "/v1beta2/{resource=projects/*/locations/*/secrets/*}:testIamPermissions",
                                  'body': '*'
                                }
                              }
                            }]
                          }
                        }
                      },
                      'ListSecretsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).child_type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'pageSize': {
                            'type': "int32",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'pageToken': {
                            'type': "string",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'filter': {
                            'type': "string",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          }
                        }
                      },
                      'ListSecretsResponse': {
                        'fields': {
                          'secrets': {
                            'rule': "repeated",
                            'type': 'Secret',
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': "string",
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': 'int32',
                            'id': 0x3
                          }
                        }
                      },
                      'CreateSecretRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).child_type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'secretId': {
                            'type': 'string',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'secret': {
                            'type': "Secret",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'AddSecretVersionRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED',
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'payload': {
                            'type': "SecretPayload",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'GetSecretRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          }
                        }
                      },
                      'ListSecretVersionsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED',
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'pageSize': {
                            'type': "int32",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'pageToken': {
                            'type': "string",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          },
                          'filter': {
                            'type': "string",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'ListSecretVersionsResponse': {
                        'fields': {
                          'versions': {
                            'rule': "repeated",
                            'type': "SecretVersion",
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': 'string',
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': "int32",
                            'id': 0x3
                          }
                        }
                      },
                      'GetSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          }
                        }
                      },
                      'UpdateSecretRequest': {
                        'fields': {
                          'secret': {
                            'type': 'Secret',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'updateMask': {
                            'type': 'google.protobuf.FieldMask',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED'
                            }
                          }
                        }
                      },
                      'AccessSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      },
                      'AccessSecretVersionResponse': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          },
                          'payload': {
                            'type': "SecretPayload",
                            'id': 0x2
                          }
                        }
                      },
                      'DeleteSecretRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'etag': {
                            'type': 'string',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'DisableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'EnableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED',
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          },
                          'etag': {
                            'type': 'string',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'DestroySecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          },
                          'etag': {
                            'type': "string",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      }
                    }
                  }
                }
              },
              'secrets': {
                'nested': {
                  'v1beta1': {
                    'options': {
                      'cc_enable_arenas': true,
                      'csharp_namespace': "Google.Cloud.SecretManager.V1Beta1",
                      'go_package': 'google.golang.org/genproto/googleapis/cloud/secretmanager/v1beta1;secretmanager',
                      'java_multiple_files': true,
                      'java_outer_classname': "ServiceProto",
                      'java_package': "com.google.cloud.secretmanager.v1beta1",
                      'objc_class_prefix': "GSM",
                      'php_namespace': "Google\\Cloud\\SecretManager\\V1beta1",
                      'ruby_package': "Google::Cloud::SecretManager::V1beta1"
                    },
                    'nested': {
                      'Secret': {
                        'options': {
                          '(google.api.resource).type': 'secretmanager.googleapis.com/Secret',
                          '(google.api.resource).pattern': "projects/{project}/secrets/{secret}"
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'replication': {
                            'type': "Replication",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'createTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'labels': {
                            'keyType': "string",
                            'type': "string",
                            'id': 0x4
                          }
                        }
                      },
                      'SecretVersion': {
                        'options': {
                          '(google.api.resource).type': "secretmanager.googleapis.com/SecretVersion",
                          '(google.api.resource).pattern': "projects/{project}/secrets/{secret}/versions/{secret_version}"
                        },
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'createTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'destroyTime': {
                            'type': "google.protobuf.Timestamp",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OUTPUT_ONLY"
                            }
                          },
                          'state': {
                            'type': "State",
                            'id': 0x4,
                            'options': {
                              '(google.api.field_behavior)': 'OUTPUT_ONLY'
                            }
                          }
                        },
                        'nested': {
                          'State': {
                            'values': {
                              'STATE_UNSPECIFIED': 0x0,
                              'ENABLED': 0x1,
                              'DISABLED': 0x2,
                              'DESTROYED': 0x3
                            }
                          }
                        }
                      },
                      'Replication': {
                        'oneofs': {
                          'replication': {
                            'oneof': ["automatic", "userManaged"]
                          }
                        },
                        'fields': {
                          'automatic': {
                            'type': "Automatic",
                            'id': 0x1
                          },
                          'userManaged': {
                            'type': "UserManaged",
                            'id': 0x2
                          }
                        },
                        'nested': {
                          'Automatic': {
                            'fields': {}
                          },
                          'UserManaged': {
                            'fields': {
                              'replicas': {
                                'rule': "repeated",
                                'type': 'Replica',
                                'id': 0x1,
                                'options': {
                                  '(google.api.field_behavior)': 'REQUIRED'
                                }
                              }
                            },
                            'nested': {
                              'Replica': {
                                'fields': {
                                  'location': {
                                    'type': "string",
                                    'id': 0x1
                                  }
                                }
                              }
                            }
                          }
                        }
                      },
                      'SecretPayload': {
                        'fields': {
                          'data': {
                            'type': "bytes",
                            'id': 0x1
                          }
                        }
                      },
                      'SecretManagerService': {
                        'options': {
                          '(google.api.default_host)': "secretmanager.googleapis.com",
                          '(google.api.oauth_scopes)': "https://www.googleapis.com/auth/cloud-platform"
                        },
                        'methods': {
                          'ListSecrets': {
                            'requestType': "ListSecretsRequest",
                            'responseType': "ListSecretsResponse",
                            'options': {
                              '(google.api.http).get': "/v1beta1/{parent=projects/*}/secrets",
                              '(google.api.method_signature)': 'parent'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta1/{parent=projects/*}/secrets"
                              }
                            }, {
                              '(google.api.method_signature)': "parent"
                            }]
                          },
                          'CreateSecret': {
                            'requestType': "CreateSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).post': "/v1beta1/{parent=projects/*}/secrets",
                              '(google.api.http).body': "secret",
                              '(google.api.method_signature)': "parent,secret_id,secret"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta1/{parent=projects/*}/secrets",
                                'body': "secret"
                              }
                            }, {
                              '(google.api.method_signature)': "parent,secret_id,secret"
                            }]
                          },
                          'AddSecretVersion': {
                            'requestType': 'AddSecretVersionRequest',
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1beta1/{parent=projects/*/secrets/*}:addVersion",
                              '(google.api.http).body': '*',
                              '(google.api.method_signature)': 'parent,payload'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1beta1/{parent=projects/*/secrets/*}:addVersion',
                                'body': '*'
                              }
                            }, {
                              '(google.api.method_signature)': "parent,payload"
                            }]
                          },
                          'GetSecret': {
                            'requestType': "GetSecretRequest",
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).get': "/v1beta1/{name=projects/*/secrets/*}",
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': '/v1beta1/{name=projects/*/secrets/*}'
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'UpdateSecret': {
                            'requestType': 'UpdateSecretRequest',
                            'responseType': "Secret",
                            'options': {
                              '(google.api.http).patch': "/v1beta1/{secret.name=projects/*/secrets/*}",
                              '(google.api.http).body': "secret",
                              '(google.api.method_signature)': 'secret,update_mask'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'patch': '/v1beta1/{secret.name=projects/*/secrets/*}',
                                'body': "secret"
                              }
                            }, {
                              '(google.api.method_signature)': "secret,update_mask"
                            }]
                          },
                          'DeleteSecret': {
                            'requestType': "DeleteSecretRequest",
                            'responseType': "google.protobuf.Empty",
                            'options': {
                              '(google.api.http).delete': "/v1beta1/{name=projects/*/secrets/*}",
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'delete': "/v1beta1/{name=projects/*/secrets/*}"
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'ListSecretVersions': {
                            'requestType': "ListSecretVersionsRequest",
                            'responseType': 'ListSecretVersionsResponse',
                            'options': {
                              '(google.api.http).get': "/v1beta1/{parent=projects/*/secrets/*}/versions",
                              '(google.api.method_signature)': "parent"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta1/{parent=projects/*/secrets/*}/versions"
                              }
                            }, {
                              '(google.api.method_signature)': "parent"
                            }]
                          },
                          'GetSecretVersion': {
                            'requestType': "GetSecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).get': "/v1beta1/{name=projects/*/secrets/*/versions/*}",
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta1/{name=projects/*/secrets/*/versions/*}"
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'AccessSecretVersion': {
                            'requestType': "AccessSecretVersionRequest",
                            'responseType': 'AccessSecretVersionResponse',
                            'options': {
                              '(google.api.http).get': '/v1beta1/{name=projects/*/secrets/*/versions/*}:access',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': "/v1beta1/{name=projects/*/secrets/*/versions/*}:access"
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'DisableSecretVersion': {
                            'requestType': 'DisableSecretVersionRequest',
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1beta1/{name=projects/*/secrets/*/versions/*}:disable",
                              '(google.api.http).body': '*',
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1beta1/{name=projects/*/secrets/*/versions/*}:disable',
                                'body': '*'
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'EnableSecretVersion': {
                            'requestType': "EnableSecretVersionRequest",
                            'responseType': 'SecretVersion',
                            'options': {
                              '(google.api.http).post': '/v1beta1/{name=projects/*/secrets/*/versions/*}:enable',
                              '(google.api.http).body': '*',
                              '(google.api.method_signature)': 'name'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta1/{name=projects/*/secrets/*/versions/*}:enable",
                                'body': '*'
                              }
                            }, {
                              '(google.api.method_signature)': 'name'
                            }]
                          },
                          'DestroySecretVersion': {
                            'requestType': "DestroySecretVersionRequest",
                            'responseType': "SecretVersion",
                            'options': {
                              '(google.api.http).post': "/v1beta1/{name=projects/*/secrets/*/versions/*}:destroy",
                              '(google.api.http).body': '*',
                              '(google.api.method_signature)': "name"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': "/v1beta1/{name=projects/*/secrets/*/versions/*}:destroy",
                                'body': '*'
                              }
                            }, {
                              '(google.api.method_signature)': "name"
                            }]
                          },
                          'SetIamPolicy': {
                            'requestType': "google.iam.v1.SetIamPolicyRequest",
                            'responseType': 'google.iam.v1.Policy',
                            'options': {
                              '(google.api.http).post': "/v1beta1/{resource=projects/*/secrets/*}:setIamPolicy",
                              '(google.api.http).body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1beta1/{resource=projects/*/secrets/*}:setIamPolicy',
                                'body': '*'
                              }
                            }]
                          },
                          'GetIamPolicy': {
                            'requestType': 'google.iam.v1.GetIamPolicyRequest',
                            'responseType': "google.iam.v1.Policy",
                            'options': {
                              '(google.api.http).get': "/v1beta1/{resource=projects/*/secrets/*}:getIamPolicy"
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'get': '/v1beta1/{resource=projects/*/secrets/*}:getIamPolicy'
                              }
                            }]
                          },
                          'TestIamPermissions': {
                            'requestType': "google.iam.v1.TestIamPermissionsRequest",
                            'responseType': "google.iam.v1.TestIamPermissionsResponse",
                            'options': {
                              '(google.api.http).post': '/v1beta1/{resource=projects/*/secrets/*}:testIamPermissions',
                              '(google.api.http).body': '*'
                            },
                            'parsedOptions': [{
                              '(google.api.http)': {
                                'post': '/v1beta1/{resource=projects/*/secrets/*}:testIamPermissions',
                                'body': '*'
                              }
                            }]
                          }
                        }
                      },
                      'ListSecretsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "cloudresourcemanager.googleapis.com/Project"
                            }
                          },
                          'pageSize': {
                            'type': "int32",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'pageToken': {
                            'type': 'string',
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': 'OPTIONAL'
                            }
                          }
                        }
                      },
                      'ListSecretsResponse': {
                        'fields': {
                          'secrets': {
                            'rule': 'repeated',
                            'type': 'Secret',
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': 'string',
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': "int32",
                            'id': 0x3
                          }
                        }
                      },
                      'CreateSecretRequest': {
                        'fields': {
                          'parent': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'cloudresourcemanager.googleapis.com/Project'
                            }
                          },
                          'secretId': {
                            'type': 'string',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          },
                          'secret': {
                            'type': "Secret",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'AddSecretVersionRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'payload': {
                            'type': 'SecretPayload',
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'GetSecretRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          }
                        }
                      },
                      'ListSecretVersionsRequest': {
                        'fields': {
                          'parent': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          },
                          'pageSize': {
                            'type': "int32",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          },
                          'pageToken': {
                            'type': "string",
                            'id': 0x3,
                            'options': {
                              '(google.api.field_behavior)': "OPTIONAL"
                            }
                          }
                        }
                      },
                      'ListSecretVersionsResponse': {
                        'fields': {
                          'versions': {
                            'rule': "repeated",
                            'type': "SecretVersion",
                            'id': 0x1
                          },
                          'nextPageToken': {
                            'type': "string",
                            'id': 0x2
                          },
                          'totalSize': {
                            'type': "int32",
                            'id': 0x3
                          }
                        }
                      },
                      'GetSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      },
                      'UpdateSecretRequest': {
                        'fields': {
                          'secret': {
                            'type': "Secret",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': 'REQUIRED'
                            }
                          },
                          'updateMask': {
                            'type': "google.protobuf.FieldMask",
                            'id': 0x2,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED"
                            }
                          }
                        }
                      },
                      'AccessSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      },
                      'AccessSecretVersionResponse': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          },
                          'payload': {
                            'type': 'SecretPayload',
                            'id': 0x2
                          }
                        }
                      },
                      'DeleteSecretRequest': {
                        'fields': {
                          'name': {
                            'type': 'string',
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/Secret"
                            }
                          }
                        }
                      },
                      'DisableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          }
                        }
                      },
                      'EnableSecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': 'secretmanager.googleapis.com/SecretVersion'
                            }
                          }
                        }
                      },
                      'DestroySecretVersionRequest': {
                        'fields': {
                          'name': {
                            'type': "string",
                            'id': 0x1,
                            'options': {
                              '(google.api.field_behavior)': "REQUIRED",
                              '(google.api.resource_reference).type': "secretmanager.googleapis.com/SecretVersion"
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          'api': {
            'options': {
              'go_package': "google.golang.org/genproto/googleapis/api;api",
              'java_multiple_files': true,
              'java_outer_classname': "LaunchStageProto",
              'java_package': "com.google.api",
              'objc_class_prefix': 'GAPI'
            },
            'nested': {
              'fieldBehavior': {
                'rule': 'repeated',
                'type': 'google.api.FieldBehavior',
                'id': 0x41c,
                'extend': "google.protobuf.FieldOptions",
                'options': {
                  'packed': false
                }
              },
              'FieldBehavior': {
                'values': {
                  'FIELD_BEHAVIOR_UNSPECIFIED': 0x0,
                  'OPTIONAL': 0x1,
                  'REQUIRED': 0x2,
                  'OUTPUT_ONLY': 0x3,
                  'INPUT_ONLY': 0x4,
                  'IMMUTABLE': 0x5,
                  'UNORDERED_LIST': 0x6,
                  'NON_EMPTY_DEFAULT': 0x7,
                  'IDENTIFIER': 0x8
                }
              },
              'resourceReference': {
                'type': 'google.api.ResourceReference',
                'id': 0x41f,
                'extend': 'google.protobuf.FieldOptions'
              },
              'resourceDefinition': {
                'rule': 'repeated',
                'type': 'google.api.ResourceDescriptor',
                'id': 0x41d,
                'extend': 'google.protobuf.FileOptions'
              },
              'resource': {
                'type': "google.api.ResourceDescriptor",
                'id': 0x41d,
                'extend': "google.protobuf.MessageOptions"
              },
              'ResourceDescriptor': {
                'fields': {
                  'type': {
                    'type': "string",
                    'id': 0x1
                  },
                  'pattern': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x2
                  },
                  'nameField': {
                    'type': "string",
                    'id': 0x3
                  },
                  'history': {
                    'type': 'History',
                    'id': 0x4
                  },
                  'plural': {
                    'type': "string",
                    'id': 0x5
                  },
                  'singular': {
                    'type': "string",
                    'id': 0x6
                  },
                  'style': {
                    'rule': 'repeated',
                    'type': "Style",
                    'id': 0xa
                  }
                },
                'nested': {
                  'History': {
                    'values': {
                      'HISTORY_UNSPECIFIED': 0x0,
                      'ORIGINALLY_SINGLE_PATTERN': 0x1,
                      'FUTURE_MULTI_PATTERN': 0x2
                    }
                  },
                  'Style': {
                    'values': {
                      'STYLE_UNSPECIFIED': 0x0,
                      'DECLARATIVE_FRIENDLY': 0x1
                    }
                  }
                }
              },
              'ResourceReference': {
                'fields': {
                  'type': {
                    'type': "string",
                    'id': 0x1
                  },
                  'childType': {
                    'type': "string",
                    'id': 0x2
                  }
                }
              },
              'http': {
                'type': "HttpRule",
                'id': 0x44f2530,
                'extend': "google.protobuf.MethodOptions"
              },
              'Http': {
                'fields': {
                  'rules': {
                    'rule': "repeated",
                    'type': "HttpRule",
                    'id': 0x1
                  },
                  'fullyDecodeReservedExpansion': {
                    'type': "bool",
                    'id': 0x2
                  }
                }
              },
              'HttpRule': {
                'oneofs': {
                  'pattern': {
                    'oneof': ["get", "put", "post", "delete", "patch", "custom"]
                  }
                },
                'fields': {
                  'selector': {
                    'type': "string",
                    'id': 0x1
                  },
                  'get': {
                    'type': 'string',
                    'id': 0x2
                  },
                  'put': {
                    'type': "string",
                    'id': 0x3
                  },
                  'post': {
                    'type': "string",
                    'id': 0x4
                  },
                  'delete': {
                    'type': 'string',
                    'id': 0x5
                  },
                  'patch': {
                    'type': "string",
                    'id': 0x6
                  },
                  'custom': {
                    'type': "CustomHttpPattern",
                    'id': 0x8
                  },
                  'body': {
                    'type': "string",
                    'id': 0x7
                  },
                  'responseBody': {
                    'type': "string",
                    'id': 0xc
                  },
                  'additionalBindings': {
                    'rule': "repeated",
                    'type': "HttpRule",
                    'id': 0xb
                  }
                }
              },
              'CustomHttpPattern': {
                'fields': {
                  'kind': {
                    'type': "string",
                    'id': 0x1
                  },
                  'path': {
                    'type': 'string',
                    'id': 0x2
                  }
                }
              },
              'methodSignature': {
                'rule': 'repeated',
                'type': "string",
                'id': 0x41b,
                'extend': "google.protobuf.MethodOptions"
              },
              'defaultHost': {
                'type': "string",
                'id': 0x419,
                'extend': 'google.protobuf.ServiceOptions'
              },
              'oauthScopes': {
                'type': "string",
                'id': 0x41a,
                'extend': 'google.protobuf.ServiceOptions'
              },
              'apiVersion': {
                'type': "string",
                'id': 0x1f4add41,
                'extend': "google.protobuf.ServiceOptions"
              },
              'CommonLanguageSettings': {
                'fields': {
                  'referenceDocsUri': {
                    'type': "string",
                    'id': 0x1,
                    'options': {
                      'deprecated': true
                    }
                  },
                  'destinations': {
                    'rule': "repeated",
                    'type': "ClientLibraryDestination",
                    'id': 0x2
                  },
                  'selectiveGapicGeneration': {
                    'type': "SelectiveGapicGeneration",
                    'id': 0x3
                  }
                }
              },
              'ClientLibrarySettings': {
                'fields': {
                  'version': {
                    'type': "string",
                    'id': 0x1
                  },
                  'launchStage': {
                    'type': 'LaunchStage',
                    'id': 0x2
                  },
                  'restNumericEnums': {
                    'type': "bool",
                    'id': 0x3
                  },
                  'javaSettings': {
                    'type': "JavaSettings",
                    'id': 0x15
                  },
                  'cppSettings': {
                    'type': "CppSettings",
                    'id': 0x16
                  },
                  'phpSettings': {
                    'type': 'PhpSettings',
                    'id': 0x17
                  },
                  'pythonSettings': {
                    'type': "PythonSettings",
                    'id': 0x18
                  },
                  'nodeSettings': {
                    'type': "NodeSettings",
                    'id': 0x19
                  },
                  'dotnetSettings': {
                    'type': "DotnetSettings",
                    'id': 0x1a
                  },
                  'rubySettings': {
                    'type': "RubySettings",
                    'id': 0x1b
                  },
                  'goSettings': {
                    'type': "GoSettings",
                    'id': 0x1c
                  }
                }
              },
              'Publishing': {
                'fields': {
                  'methodSettings': {
                    'rule': "repeated",
                    'type': "MethodSettings",
                    'id': 0x2
                  },
                  'newIssueUri': {
                    'type': 'string',
                    'id': 0x65
                  },
                  'documentationUri': {
                    'type': "string",
                    'id': 0x66
                  },
                  'apiShortName': {
                    'type': 'string',
                    'id': 0x67
                  },
                  'githubLabel': {
                    'type': 'string',
                    'id': 0x68
                  },
                  'codeownerGithubTeams': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x69
                  },
                  'docTagPrefix': {
                    'type': "string",
                    'id': 0x6a
                  },
                  'organization': {
                    'type': 'ClientLibraryOrganization',
                    'id': 0x6b
                  },
                  'librarySettings': {
                    'rule': "repeated",
                    'type': "ClientLibrarySettings",
                    'id': 0x6d
                  },
                  'protoReferenceDocumentationUri': {
                    'type': "string",
                    'id': 0x6e
                  },
                  'restReferenceDocumentationUri': {
                    'type': "string",
                    'id': 0x6f
                  }
                }
              },
              'JavaSettings': {
                'fields': {
                  'libraryPackage': {
                    'type': 'string',
                    'id': 0x1
                  },
                  'serviceClassNames': {
                    'keyType': "string",
                    'type': "string",
                    'id': 0x2
                  },
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x3
                  }
                }
              },
              'CppSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  }
                }
              },
              'PhpSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  }
                }
              },
              'PythonSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  },
                  'experimentalFeatures': {
                    'type': "ExperimentalFeatures",
                    'id': 0x2
                  }
                },
                'nested': {
                  'ExperimentalFeatures': {
                    'fields': {
                      'restAsyncIoEnabled': {
                        'type': "bool",
                        'id': 0x1
                      },
                      'protobufPythonicTypesEnabled': {
                        'type': "bool",
                        'id': 0x2
                      },
                      'unversionedPackageDisabled': {
                        'type': "bool",
                        'id': 0x3
                      }
                    }
                  }
                }
              },
              'NodeSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  }
                }
              },
              'DotnetSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  },
                  'renamedServices': {
                    'keyType': "string",
                    'type': "string",
                    'id': 0x2
                  },
                  'renamedResources': {
                    'keyType': "string",
                    'type': 'string',
                    'id': 0x3
                  },
                  'ignoredResources': {
                    'rule': "repeated",
                    'type': 'string',
                    'id': 0x4
                  },
                  'forcedNamespaceAliases': {
                    'rule': 'repeated',
                    'type': "string",
                    'id': 0x5
                  },
                  'handwrittenSignatures': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x6
                  }
                }
              },
              'RubySettings': {
                'fields': {
                  'common': {
                    'type': 'CommonLanguageSettings',
                    'id': 0x1
                  }
                }
              },
              'GoSettings': {
                'fields': {
                  'common': {
                    'type': "CommonLanguageSettings",
                    'id': 0x1
                  },
                  'renamedServices': {
                    'keyType': "string",
                    'type': "string",
                    'id': 0x2
                  }
                }
              },
              'MethodSettings': {
                'fields': {
                  'selector': {
                    'type': "string",
                    'id': 0x1
                  },
                  'longRunning': {
                    'type': 'LongRunning',
                    'id': 0x2
                  },
                  'autoPopulatedFields': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x3
                  }
                },
                'nested': {
                  'LongRunning': {
                    'fields': {
                      'initialPollDelay': {
                        'type': "google.protobuf.Duration",
                        'id': 0x1
                      },
                      'pollDelayMultiplier': {
                        'type': "float",
                        'id': 0x2
                      },
                      'maxPollDelay': {
                        'type': "google.protobuf.Duration",
                        'id': 0x3
                      },
                      'totalPollTimeout': {
                        'type': "google.protobuf.Duration",
                        'id': 0x4
                      }
                    }
                  }
                }
              },
              'ClientLibraryOrganization': {
                'values': {
                  'CLIENT_LIBRARY_ORGANIZATION_UNSPECIFIED': 0x0,
                  'CLOUD': 0x1,
                  'ADS': 0x2,
                  'PHOTOS': 0x3,
                  'STREET_VIEW': 0x4,
                  'SHOPPING': 0x5,
                  'GEO': 0x6,
                  'GENERATIVE_AI': 0x7
                }
              },
              'ClientLibraryDestination': {
                'values': {
                  'CLIENT_LIBRARY_DESTINATION_UNSPECIFIED': 0x0,
                  'GITHUB': 0xa,
                  'PACKAGE_MANAGER': 0x14
                }
              },
              'SelectiveGapicGeneration': {
                'fields': {
                  'methods': {
                    'rule': "repeated",
                    'type': 'string',
                    'id': 0x1
                  },
                  'generateOmittedAsInternal': {
                    'type': "bool",
                    'id': 0x2
                  }
                }
              },
              'LaunchStage': {
                'values': {
                  'LAUNCH_STAGE_UNSPECIFIED': 0x0,
                  'UNIMPLEMENTED': 0x6,
                  'PRELAUNCH': 0x7,
                  'EARLY_ACCESS': 0x1,
                  'ALPHA': 0x2,
                  'BETA': 0x3,
                  'GA': 0x4,
                  'DEPRECATED': 0x5
                }
              }
            }
          },
          'protobuf': {
            'options': {
              'go_package': "google.golang.org/protobuf/types/descriptorpb",
              'java_package': "com.google.protobuf",
              'java_outer_classname': "DescriptorProtos",
              'csharp_namespace': "Google.Protobuf.Reflection",
              'objc_class_prefix': 'GPB',
              'cc_enable_arenas': true,
              'optimize_for': "SPEED"
            },
            'nested': {
              'FileDescriptorSet': {
                'edition': "proto2",
                'fields': {
                  'file': {
                    'rule': "repeated",
                    'type': "FileDescriptorProto",
                    'id': 0x1
                  }
                },
                'extensions': [[0x1ff2b600, 0x1ff2b600]]
              },
              'Edition': {
                'edition': "proto2",
                'values': {
                  'EDITION_UNKNOWN': 0x0,
                  'EDITION_LEGACY': 0x384,
                  'EDITION_PROTO2': 0x3e6,
                  'EDITION_PROTO3': 0x3e7,
                  'EDITION_2023': 0x3e8,
                  'EDITION_2024': 0x3e9,
                  'EDITION_1_TEST_ONLY': 0x1,
                  'EDITION_2_TEST_ONLY': 0x2,
                  'EDITION_99997_TEST_ONLY': 0x1869d,
                  'EDITION_99998_TEST_ONLY': 0x1869e,
                  'EDITION_99999_TEST_ONLY': 0x1869f,
                  'EDITION_MAX': 0x7fffffff
                }
              },
              'FileDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'package': {
                    'type': "string",
                    'id': 0x2
                  },
                  'dependency': {
                    'rule': "repeated",
                    'type': 'string',
                    'id': 0x3
                  },
                  'publicDependency': {
                    'rule': "repeated",
                    'type': "int32",
                    'id': 0xa
                  },
                  'weakDependency': {
                    'rule': "repeated",
                    'type': "int32",
                    'id': 0xb
                  },
                  'optionDependency': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0xf
                  },
                  'messageType': {
                    'rule': "repeated",
                    'type': "DescriptorProto",
                    'id': 0x4
                  },
                  'enumType': {
                    'rule': 'repeated',
                    'type': "EnumDescriptorProto",
                    'id': 0x5
                  },
                  'service': {
                    'rule': "repeated",
                    'type': "ServiceDescriptorProto",
                    'id': 0x6
                  },
                  'extension': {
                    'rule': "repeated",
                    'type': "FieldDescriptorProto",
                    'id': 0x7
                  },
                  'options': {
                    'type': "FileOptions",
                    'id': 0x8
                  },
                  'sourceCodeInfo': {
                    'type': 'SourceCodeInfo',
                    'id': 0x9
                  },
                  'syntax': {
                    'type': "string",
                    'id': 0xc
                  },
                  'edition': {
                    'type': "Edition",
                    'id': 0xe
                  }
                }
              },
              'DescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'field': {
                    'rule': 'repeated',
                    'type': "FieldDescriptorProto",
                    'id': 0x2
                  },
                  'extension': {
                    'rule': "repeated",
                    'type': "FieldDescriptorProto",
                    'id': 0x6
                  },
                  'nestedType': {
                    'rule': "repeated",
                    'type': "DescriptorProto",
                    'id': 0x3
                  },
                  'enumType': {
                    'rule': 'repeated',
                    'type': "EnumDescriptorProto",
                    'id': 0x4
                  },
                  'extensionRange': {
                    'rule': "repeated",
                    'type': "ExtensionRange",
                    'id': 0x5
                  },
                  'oneofDecl': {
                    'rule': "repeated",
                    'type': 'OneofDescriptorProto',
                    'id': 0x8
                  },
                  'options': {
                    'type': 'MessageOptions',
                    'id': 0x7
                  },
                  'reservedRange': {
                    'rule': "repeated",
                    'type': "ReservedRange",
                    'id': 0x9
                  },
                  'reservedName': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0xa
                  },
                  'visibility': {
                    'type': "SymbolVisibility",
                    'id': 0xb
                  }
                },
                'nested': {
                  'ExtensionRange': {
                    'fields': {
                      'start': {
                        'type': "int32",
                        'id': 0x1
                      },
                      'end': {
                        'type': 'int32',
                        'id': 0x2
                      },
                      'options': {
                        'type': "ExtensionRangeOptions",
                        'id': 0x3
                      }
                    }
                  },
                  'ReservedRange': {
                    'fields': {
                      'start': {
                        'type': "int32",
                        'id': 0x1
                      },
                      'end': {
                        'type': "int32",
                        'id': 0x2
                      }
                    }
                  }
                }
              },
              'ExtensionRangeOptions': {
                'edition': 'proto2',
                'fields': {
                  'uninterpretedOption': {
                    'rule': 'repeated',
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  },
                  'declaration': {
                    'rule': "repeated",
                    'type': "Declaration",
                    'id': 0x2,
                    'options': {
                      'retention': "RETENTION_SOURCE"
                    }
                  },
                  'features': {
                    'type': "FeatureSet",
                    'id': 0x32
                  },
                  'verification': {
                    'type': "VerificationState",
                    'id': 0x3,
                    'options': {
                      'default': "UNVERIFIED",
                      'retention': "RETENTION_SOURCE"
                    }
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'nested': {
                  'Declaration': {
                    'fields': {
                      'number': {
                        'type': "int32",
                        'id': 0x1
                      },
                      'fullName': {
                        'type': "string",
                        'id': 0x2
                      },
                      'type': {
                        'type': "string",
                        'id': 0x3
                      },
                      'reserved': {
                        'type': "bool",
                        'id': 0x5
                      },
                      'repeated': {
                        'type': 'bool',
                        'id': 0x6
                      }
                    },
                    'reserved': [[0x4, 0x4]]
                  },
                  'VerificationState': {
                    'values': {
                      'DECLARATION': 0x0,
                      'UNVERIFIED': 0x1
                    }
                  }
                }
              },
              'FieldDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': 'string',
                    'id': 0x1
                  },
                  'number': {
                    'type': 'int32',
                    'id': 0x3
                  },
                  'label': {
                    'type': "Label",
                    'id': 0x4
                  },
                  'type': {
                    'type': "Type",
                    'id': 0x5
                  },
                  'typeName': {
                    'type': "string",
                    'id': 0x6
                  },
                  'extendee': {
                    'type': 'string',
                    'id': 0x2
                  },
                  'defaultValue': {
                    'type': "string",
                    'id': 0x7
                  },
                  'oneofIndex': {
                    'type': "int32",
                    'id': 0x9
                  },
                  'jsonName': {
                    'type': "string",
                    'id': 0xa
                  },
                  'options': {
                    'type': "FieldOptions",
                    'id': 0x8
                  },
                  'proto3Optional': {
                    'type': 'bool',
                    'id': 0x11
                  }
                },
                'nested': {
                  'Type': {
                    'values': {
                      'TYPE_DOUBLE': 0x1,
                      'TYPE_FLOAT': 0x2,
                      'TYPE_INT64': 0x3,
                      'TYPE_UINT64': 0x4,
                      'TYPE_INT32': 0x5,
                      'TYPE_FIXED64': 0x6,
                      'TYPE_FIXED32': 0x7,
                      'TYPE_BOOL': 0x8,
                      'TYPE_STRING': 0x9,
                      'TYPE_GROUP': 0xa,
                      'TYPE_MESSAGE': 0xb,
                      'TYPE_BYTES': 0xc,
                      'TYPE_UINT32': 0xd,
                      'TYPE_ENUM': 0xe,
                      'TYPE_SFIXED32': 0xf,
                      'TYPE_SFIXED64': 0x10,
                      'TYPE_SINT32': 0x11,
                      'TYPE_SINT64': 0x12
                    }
                  },
                  'Label': {
                    'values': {
                      'LABEL_OPTIONAL': 0x1,
                      'LABEL_REPEATED': 0x3,
                      'LABEL_REQUIRED': 0x2
                    }
                  }
                }
              },
              'OneofDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'options': {
                    'type': "OneofOptions",
                    'id': 0x2
                  }
                }
              },
              'EnumDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': 'string',
                    'id': 0x1
                  },
                  'value': {
                    'rule': "repeated",
                    'type': "EnumValueDescriptorProto",
                    'id': 0x2
                  },
                  'options': {
                    'type': "EnumOptions",
                    'id': 0x3
                  },
                  'reservedRange': {
                    'rule': "repeated",
                    'type': 'EnumReservedRange',
                    'id': 0x4
                  },
                  'reservedName': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x5
                  },
                  'visibility': {
                    'type': "SymbolVisibility",
                    'id': 0x6
                  }
                },
                'nested': {
                  'EnumReservedRange': {
                    'fields': {
                      'start': {
                        'type': "int32",
                        'id': 0x1
                      },
                      'end': {
                        'type': "int32",
                        'id': 0x2
                      }
                    }
                  }
                }
              },
              'EnumValueDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'number': {
                    'type': "int32",
                    'id': 0x2
                  },
                  'options': {
                    'type': "EnumValueOptions",
                    'id': 0x3
                  }
                }
              },
              'ServiceDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'method': {
                    'rule': "repeated",
                    'type': "MethodDescriptorProto",
                    'id': 0x2
                  },
                  'options': {
                    'type': "ServiceOptions",
                    'id': 0x3
                  }
                }
              },
              'MethodDescriptorProto': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'type': "string",
                    'id': 0x1
                  },
                  'inputType': {
                    'type': "string",
                    'id': 0x2
                  },
                  'outputType': {
                    'type': "string",
                    'id': 0x3
                  },
                  'options': {
                    'type': 'MethodOptions',
                    'id': 0x4
                  },
                  'clientStreaming': {
                    'type': "bool",
                    'id': 0x5,
                    'options': {
                      'default': false
                    }
                  },
                  'serverStreaming': {
                    'type': "bool",
                    'id': 0x6,
                    'options': {
                      'default': false
                    }
                  }
                }
              },
              'FileOptions': {
                'edition': "proto2",
                'fields': {
                  'javaPackage': {
                    'type': "string",
                    'id': 0x1
                  },
                  'javaOuterClassname': {
                    'type': "string",
                    'id': 0x8
                  },
                  'javaMultipleFiles': {
                    'type': "bool",
                    'id': 0xa,
                    'options': {
                      'default': false
                    }
                  },
                  'javaGenerateEqualsAndHash': {
                    'type': "bool",
                    'id': 0x14,
                    'options': {
                      'deprecated': true
                    }
                  },
                  'javaStringCheckUtf8': {
                    'type': "bool",
                    'id': 0x1b,
                    'options': {
                      'default': false
                    }
                  },
                  'optimizeFor': {
                    'type': "OptimizeMode",
                    'id': 0x9,
                    'options': {
                      'default': "SPEED"
                    }
                  },
                  'goPackage': {
                    'type': "string",
                    'id': 0xb
                  },
                  'ccGenericServices': {
                    'type': 'bool',
                    'id': 0x10,
                    'options': {
                      'default': false
                    }
                  },
                  'javaGenericServices': {
                    'type': 'bool',
                    'id': 0x11,
                    'options': {
                      'default': false
                    }
                  },
                  'pyGenericServices': {
                    'type': "bool",
                    'id': 0x12,
                    'options': {
                      'default': false
                    }
                  },
                  'deprecated': {
                    'type': "bool",
                    'id': 0x17,
                    'options': {
                      'default': false
                    }
                  },
                  'ccEnableArenas': {
                    'type': "bool",
                    'id': 0x1f,
                    'options': {
                      'default': true
                    }
                  },
                  'objcClassPrefix': {
                    'type': "string",
                    'id': 0x24
                  },
                  'csharpNamespace': {
                    'type': "string",
                    'id': 0x25
                  },
                  'swiftPrefix': {
                    'type': "string",
                    'id': 0x27
                  },
                  'phpClassPrefix': {
                    'type': "string",
                    'id': 0x28
                  },
                  'phpNamespace': {
                    'type': "string",
                    'id': 0x29
                  },
                  'phpMetadataNamespace': {
                    'type': 'string',
                    'id': 0x2c
                  },
                  'rubyPackage': {
                    'type': "string",
                    'id': 0x2d
                  },
                  'features': {
                    'type': 'FeatureSet',
                    'id': 0x32
                  },
                  'uninterpretedOption': {
                    'rule': "repeated",
                    'type': 'UninterpretedOption',
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'reserved': [[0x2a, 0x2a], "php_generic_services", [0x26, 0x26]],
                'nested': {
                  'OptimizeMode': {
                    'values': {
                      'SPEED': 0x1,
                      'CODE_SIZE': 0x2,
                      'LITE_RUNTIME': 0x3
                    }
                  }
                }
              },
              'MessageOptions': {
                'edition': "proto2",
                'fields': {
                  'messageSetWireFormat': {
                    'type': "bool",
                    'id': 0x1,
                    'options': {
                      'default': false
                    }
                  },
                  'noStandardDescriptorAccessor': {
                    'type': "bool",
                    'id': 0x2,
                    'options': {
                      'default': false
                    }
                  },
                  'deprecated': {
                    'type': "bool",
                    'id': 0x3,
                    'options': {
                      'default': false
                    }
                  },
                  'mapEntry': {
                    'type': "bool",
                    'id': 0x7
                  },
                  'deprecatedLegacyJsonFieldConflicts': {
                    'type': "bool",
                    'id': 0xb,
                    'options': {
                      'deprecated': true
                    }
                  },
                  'features': {
                    'type': "FeatureSet",
                    'id': 0xc
                  },
                  'uninterpretedOption': {
                    'rule': "repeated",
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'reserved': [[0x4, 0x4], [0x5, 0x5], [0x6, 0x6], [0x8, 0x8], [0x9, 0x9]]
              },
              'FieldOptions': {
                'edition': "proto2",
                'fields': {
                  'ctype': {
                    'type': "CType",
                    'id': 0x1,
                    'options': {
                      'default': "STRING"
                    }
                  },
                  'packed': {
                    'type': 'bool',
                    'id': 0x2
                  },
                  'jstype': {
                    'type': "JSType",
                    'id': 0x6,
                    'options': {
                      'default': 'JS_NORMAL'
                    }
                  },
                  'lazy': {
                    'type': "bool",
                    'id': 0x5,
                    'options': {
                      'default': false
                    }
                  },
                  'unverifiedLazy': {
                    'type': "bool",
                    'id': 0xf,
                    'options': {
                      'default': false
                    }
                  },
                  'deprecated': {
                    'type': "bool",
                    'id': 0x3,
                    'options': {
                      'default': false
                    }
                  },
                  'weak': {
                    'type': 'bool',
                    'id': 0xa,
                    'options': {
                      'default': false,
                      'deprecated': true
                    }
                  },
                  'debugRedact': {
                    'type': "bool",
                    'id': 0x10,
                    'options': {
                      'default': false
                    }
                  },
                  'retention': {
                    'type': "OptionRetention",
                    'id': 0x11
                  },
                  'targets': {
                    'rule': 'repeated',
                    'type': "OptionTargetType",
                    'id': 0x13
                  },
                  'editionDefaults': {
                    'rule': 'repeated',
                    'type': "EditionDefault",
                    'id': 0x14
                  },
                  'features': {
                    'type': 'FeatureSet',
                    'id': 0x15
                  },
                  'featureSupport': {
                    'type': "FeatureSupport",
                    'id': 0x16
                  },
                  'uninterpretedOption': {
                    'rule': 'repeated',
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'reserved': [[0x4, 0x4], [0x12, 0x12]],
                'nested': {
                  'CType': {
                    'values': {
                      'STRING': 0x0,
                      'CORD': 0x1,
                      'STRING_PIECE': 0x2
                    }
                  },
                  'JSType': {
                    'values': {
                      'JS_NORMAL': 0x0,
                      'JS_STRING': 0x1,
                      'JS_NUMBER': 0x2
                    }
                  },
                  'OptionRetention': {
                    'values': {
                      'RETENTION_UNKNOWN': 0x0,
                      'RETENTION_RUNTIME': 0x1,
                      'RETENTION_SOURCE': 0x2
                    }
                  },
                  'OptionTargetType': {
                    'values': {
                      'TARGET_TYPE_UNKNOWN': 0x0,
                      'TARGET_TYPE_FILE': 0x1,
                      'TARGET_TYPE_EXTENSION_RANGE': 0x2,
                      'TARGET_TYPE_MESSAGE': 0x3,
                      'TARGET_TYPE_FIELD': 0x4,
                      'TARGET_TYPE_ONEOF': 0x5,
                      'TARGET_TYPE_ENUM': 0x6,
                      'TARGET_TYPE_ENUM_ENTRY': 0x7,
                      'TARGET_TYPE_SERVICE': 0x8,
                      'TARGET_TYPE_METHOD': 0x9
                    }
                  },
                  'EditionDefault': {
                    'fields': {
                      'edition': {
                        'type': "Edition",
                        'id': 0x3
                      },
                      'value': {
                        'type': "string",
                        'id': 0x2
                      }
                    }
                  },
                  'FeatureSupport': {
                    'fields': {
                      'editionIntroduced': {
                        'type': 'Edition',
                        'id': 0x1
                      },
                      'editionDeprecated': {
                        'type': "Edition",
                        'id': 0x2
                      },
                      'deprecationWarning': {
                        'type': 'string',
                        'id': 0x3
                      },
                      'editionRemoved': {
                        'type': "Edition",
                        'id': 0x4
                      }
                    }
                  }
                }
              },
              'OneofOptions': {
                'edition': 'proto2',
                'fields': {
                  'features': {
                    'type': "FeatureSet",
                    'id': 0x1
                  },
                  'uninterpretedOption': {
                    'rule': "repeated",
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]]
              },
              'EnumOptions': {
                'edition': "proto2",
                'fields': {
                  'allowAlias': {
                    'type': "bool",
                    'id': 0x2
                  },
                  'deprecated': {
                    'type': "bool",
                    'id': 0x3,
                    'options': {
                      'default': false
                    }
                  },
                  'deprecatedLegacyJsonFieldConflicts': {
                    'type': "bool",
                    'id': 0x6,
                    'options': {
                      'deprecated': true
                    }
                  },
                  'features': {
                    'type': "FeatureSet",
                    'id': 0x7
                  },
                  'uninterpretedOption': {
                    'rule': "repeated",
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'reserved': [[0x5, 0x5]]
              },
              'EnumValueOptions': {
                'edition': 'proto2',
                'fields': {
                  'deprecated': {
                    'type': "bool",
                    'id': 0x1,
                    'options': {
                      'default': false
                    }
                  },
                  'features': {
                    'type': 'FeatureSet',
                    'id': 0x2
                  },
                  'debugRedact': {
                    'type': 'bool',
                    'id': 0x3,
                    'options': {
                      'default': false
                    }
                  },
                  'featureSupport': {
                    'type': 'FieldOptions.FeatureSupport',
                    'id': 0x4
                  },
                  'uninterpretedOption': {
                    'rule': 'repeated',
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]]
              },
              'ServiceOptions': {
                'edition': "proto2",
                'fields': {
                  'features': {
                    'type': 'FeatureSet',
                    'id': 0x22
                  },
                  'deprecated': {
                    'type': "bool",
                    'id': 0x21,
                    'options': {
                      'default': false
                    }
                  },
                  'uninterpretedOption': {
                    'rule': 'repeated',
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]]
              },
              'MethodOptions': {
                'edition': "proto2",
                'fields': {
                  'deprecated': {
                    'type': "bool",
                    'id': 0x21,
                    'options': {
                      'default': false
                    }
                  },
                  'idempotencyLevel': {
                    'type': "IdempotencyLevel",
                    'id': 0x22,
                    'options': {
                      'default': 'IDEMPOTENCY_UNKNOWN'
                    }
                  },
                  'features': {
                    'type': "FeatureSet",
                    'id': 0x23
                  },
                  'uninterpretedOption': {
                    'rule': "repeated",
                    'type': "UninterpretedOption",
                    'id': 0x3e7
                  }
                },
                'extensions': [[0x3e8, 0x1fffffff]],
                'nested': {
                  'IdempotencyLevel': {
                    'values': {
                      'IDEMPOTENCY_UNKNOWN': 0x0,
                      'NO_SIDE_EFFECTS': 0x1,
                      'IDEMPOTENT': 0x2
                    }
                  }
                }
              },
              'UninterpretedOption': {
                'edition': "proto2",
                'fields': {
                  'name': {
                    'rule': "repeated",
                    'type': "NamePart",
                    'id': 0x2
                  },
                  'identifierValue': {
                    'type': "string",
                    'id': 0x3
                  },
                  'positiveIntValue': {
                    'type': "uint64",
                    'id': 0x4
                  },
                  'negativeIntValue': {
                    'type': "int64",
                    'id': 0x5
                  },
                  'doubleValue': {
                    'type': "double",
                    'id': 0x6
                  },
                  'stringValue': {
                    'type': 'bytes',
                    'id': 0x7
                  },
                  'aggregateValue': {
                    'type': "string",
                    'id': 0x8
                  }
                },
                'nested': {
                  'NamePart': {
                    'fields': {
                      'namePart': {
                        'rule': "required",
                        'type': "string",
                        'id': 0x1
                      },
                      'isExtension': {
                        'rule': 'required',
                        'type': "bool",
                        'id': 0x2
                      }
                    }
                  }
                }
              },
              'FeatureSet': {
                'edition': "proto2",
                'fields': {
                  'fieldPresence': {
                    'type': "FieldPresence",
                    'id': 0x1,
                    'options': {
                      'retention': "RETENTION_RUNTIME",
                      'targets': 'TARGET_TYPE_FILE',
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': "EDITION_2023",
                      'edition_defaults.value': "EXPLICIT"
                    }
                  },
                  'enumType': {
                    'type': 'EnumType',
                    'id': 0x2,
                    'options': {
                      'retention': "RETENTION_RUNTIME",
                      'targets': "TARGET_TYPE_FILE",
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': 'EDITION_PROTO3',
                      'edition_defaults.value': 'OPEN'
                    }
                  },
                  'repeatedFieldEncoding': {
                    'type': 'RepeatedFieldEncoding',
                    'id': 0x3,
                    'options': {
                      'retention': "RETENTION_RUNTIME",
                      'targets': "TARGET_TYPE_FILE",
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': "EDITION_PROTO3",
                      'edition_defaults.value': "PACKED"
                    }
                  },
                  'utf8Validation': {
                    'type': "Utf8Validation",
                    'id': 0x4,
                    'options': {
                      'retention': "RETENTION_RUNTIME",
                      'targets': "TARGET_TYPE_FILE",
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': "EDITION_PROTO3",
                      'edition_defaults.value': "VERIFY"
                    }
                  },
                  'messageEncoding': {
                    'type': 'MessageEncoding',
                    'id': 0x5,
                    'options': {
                      'retention': 'RETENTION_RUNTIME',
                      'targets': 'TARGET_TYPE_FILE',
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': "EDITION_LEGACY",
                      'edition_defaults.value': "LENGTH_PREFIXED"
                    }
                  },
                  'jsonFormat': {
                    'type': "JsonFormat",
                    'id': 0x6,
                    'options': {
                      'retention': "RETENTION_RUNTIME",
                      'targets': 'TARGET_TYPE_FILE',
                      'feature_support.edition_introduced': "EDITION_2023",
                      'edition_defaults.edition': 'EDITION_PROTO3',
                      'edition_defaults.value': "ALLOW"
                    }
                  },
                  'enforceNamingStyle': {
                    'type': 'EnforceNamingStyle',
                    'id': 0x7,
                    'options': {
                      'retention': "RETENTION_SOURCE",
                      'targets': "TARGET_TYPE_METHOD",
                      'feature_support.edition_introduced': "EDITION_2024",
                      'edition_defaults.edition': 'EDITION_2024',
                      'edition_defaults.value': "STYLE2024"
                    }
                  },
                  'defaultSymbolVisibility': {
                    'type': "VisibilityFeature.DefaultSymbolVisibility",
                    'id': 0x8,
                    'options': {
                      'retention': "RETENTION_SOURCE",
                      'targets': "TARGET_TYPE_FILE",
                      'feature_support.edition_introduced': 'EDITION_2024',
                      'edition_defaults.edition': "EDITION_2024",
                      'edition_defaults.value': "EXPORT_TOP_LEVEL"
                    }
                  }
                },
                'extensions': [[0x3e8, 0x270a], [0x270b, 0x270f], [0x2710, 0x2710]],
                'reserved': [[0x3e7, 0x3e7]],
                'nested': {
                  'FieldPresence': {
                    'values': {
                      'FIELD_PRESENCE_UNKNOWN': 0x0,
                      'EXPLICIT': 0x1,
                      'IMPLICIT': 0x2,
                      'LEGACY_REQUIRED': 0x3
                    }
                  },
                  'EnumType': {
                    'values': {
                      'ENUM_TYPE_UNKNOWN': 0x0,
                      'OPEN': 0x1,
                      'CLOSED': 0x2
                    }
                  },
                  'RepeatedFieldEncoding': {
                    'values': {
                      'REPEATED_FIELD_ENCODING_UNKNOWN': 0x0,
                      'PACKED': 0x1,
                      'EXPANDED': 0x2
                    }
                  },
                  'Utf8Validation': {
                    'values': {
                      'UTF8_VALIDATION_UNKNOWN': 0x0,
                      'VERIFY': 0x2,
                      'NONE': 0x3
                    },
                    'reserved': [[0x1, 0x1]]
                  },
                  'MessageEncoding': {
                    'values': {
                      'MESSAGE_ENCODING_UNKNOWN': 0x0,
                      'LENGTH_PREFIXED': 0x1,
                      'DELIMITED': 0x2
                    }
                  },
                  'JsonFormat': {
                    'values': {
                      'JSON_FORMAT_UNKNOWN': 0x0,
                      'ALLOW': 0x1,
                      'LEGACY_BEST_EFFORT': 0x2
                    }
                  },
                  'EnforceNamingStyle': {
                    'values': {
                      'ENFORCE_NAMING_STYLE_UNKNOWN': 0x0,
                      'STYLE2024': 0x1,
                      'STYLE_LEGACY': 0x2
                    }
                  },
                  'VisibilityFeature': {
                    'fields': {},
                    'reserved': [[0x1, 0x1fffffff]],
                    'nested': {
                      'DefaultSymbolVisibility': {
                        'values': {
                          'DEFAULT_SYMBOL_VISIBILITY_UNKNOWN': 0x0,
                          'EXPORT_ALL': 0x1,
                          'EXPORT_TOP_LEVEL': 0x2,
                          'LOCAL_ALL': 0x3,
                          'STRICT': 0x4
                        }
                      }
                    }
                  }
                }
              },
              'FeatureSetDefaults': {
                'edition': "proto2",
                'fields': {
                  'defaults': {
                    'rule': "repeated",
                    'type': 'FeatureSetEditionDefault',
                    'id': 0x1
                  },
                  'minimumEdition': {
                    'type': "Edition",
                    'id': 0x4
                  },
                  'maximumEdition': {
                    'type': 'Edition',
                    'id': 0x5
                  }
                },
                'nested': {
                  'FeatureSetEditionDefault': {
                    'fields': {
                      'edition': {
                        'type': "Edition",
                        'id': 0x3
                      },
                      'overridableFeatures': {
                        'type': 'FeatureSet',
                        'id': 0x4
                      },
                      'fixedFeatures': {
                        'type': "FeatureSet",
                        'id': 0x5
                      }
                    },
                    'reserved': [[0x1, 0x1], [0x2, 0x2], 'features']
                  }
                }
              },
              'SourceCodeInfo': {
                'edition': "proto2",
                'fields': {
                  'location': {
                    'rule': "repeated",
                    'type': "Location",
                    'id': 0x1
                  }
                },
                'extensions': [[0x1ff2b600, 0x1ff2b600]],
                'nested': {
                  'Location': {
                    'fields': {
                      'path': {
                        'rule': "repeated",
                        'type': "int32",
                        'id': 0x1,
                        'options': {
                          'packed': true
                        }
                      },
                      'span': {
                        'rule': "repeated",
                        'type': "int32",
                        'id': 0x2,
                        'options': {
                          'packed': true
                        }
                      },
                      'leadingComments': {
                        'type': "string",
                        'id': 0x3
                      },
                      'trailingComments': {
                        'type': "string",
                        'id': 0x4
                      },
                      'leadingDetachedComments': {
                        'rule': "repeated",
                        'type': "string",
                        'id': 0x6
                      }
                    }
                  }
                }
              },
              'GeneratedCodeInfo': {
                'edition': "proto2",
                'fields': {
                  'annotation': {
                    'rule': 'repeated',
                    'type': "Annotation",
                    'id': 0x1
                  }
                },
                'nested': {
                  'Annotation': {
                    'fields': {
                      'path': {
                        'rule': "repeated",
                        'type': 'int32',
                        'id': 0x1,
                        'options': {
                          'packed': true
                        }
                      },
                      'sourceFile': {
                        'type': 'string',
                        'id': 0x2
                      },
                      'begin': {
                        'type': "int32",
                        'id': 0x3
                      },
                      'end': {
                        'type': "int32",
                        'id': 0x4
                      },
                      'semantic': {
                        'type': 'Semantic',
                        'id': 0x5
                      }
                    },
                    'nested': {
                      'Semantic': {
                        'values': {
                          'NONE': 0x0,
                          'SET': 0x1,
                          'ALIAS': 0x2
                        }
                      }
                    }
                  }
                }
              },
              'SymbolVisibility': {
                'edition': "proto2",
                'values': {
                  'VISIBILITY_UNSET': 0x0,
                  'VISIBILITY_LOCAL': 0x1,
                  'VISIBILITY_EXPORT': 0x2
                }
              },
              'Duration': {
                'fields': {
                  'seconds': {
                    'type': "int64",
                    'id': 0x1
                  },
                  'nanos': {
                    'type': 'int32',
                    'id': 0x2
                  }
                }
              },
              'Timestamp': {
                'fields': {
                  'seconds': {
                    'type': "int64",
                    'id': 0x1
                  },
                  'nanos': {
                    'type': "int32",
                    'id': 0x2
                  }
                }
              },
              'FieldMask': {
                'fields': {
                  'paths': {
                    'rule': "repeated",
                    'type': "string",
                    'id': 0x1
                  }
                }
              },
              'Empty': {
                'fields': {}
              }
            }
          },
          'iam': {
            'nested': {
              'v1': {
                'options': {
                  'csharp_namespace': 'Google.Cloud.Iam.V1',
                  'go_package': "cloud.google.com/go/iam/apiv1/iampb;iampb",
                  'java_multiple_files': true,
                  'java_outer_classname': "PolicyProto",
                  'java_package': "com.google.iam.v1",
                  'php_namespace': "Google\\Cloud\\Iam\\V1",
                  'cc_enable_arenas': true
                },
                'nested': {
                  'IAMPolicy': {
                    'options': {
                      '(google.api.default_host)': "iam-meta-api.googleapis.com"
                    },
                    'methods': {
                      'SetIamPolicy': {
                        'requestType': "SetIamPolicyRequest",
                        'responseType': "Policy",
                        'options': {
                          '(google.api.http).post': "/v1/{resource=**}:setIamPolicy",
                          '(google.api.http).body': '*'
                        },
                        'parsedOptions': [{
                          '(google.api.http)': {
                            'post': "/v1/{resource=**}:setIamPolicy",
                            'body': '*'
                          }
                        }]
                      },
                      'GetIamPolicy': {
                        'requestType': "GetIamPolicyRequest",
                        'responseType': 'Policy',
                        'options': {
                          '(google.api.http).post': "/v1/{resource=**}:getIamPolicy",
                          '(google.api.http).body': '*'
                        },
                        'parsedOptions': [{
                          '(google.api.http)': {
                            'post': '/v1/{resource=**}:getIamPolicy',
                            'body': '*'
                          }
                        }]
                      },
                      'TestIamPermissions': {
                        'requestType': "TestIamPermissionsRequest",
                        'responseType': "TestIamPermissionsResponse",
                        'options': {
                          '(google.api.http).post': "/v1/{resource=**}:testIamPermissions",
                          '(google.api.http).body': '*'
                        },
                        'parsedOptions': [{
                          '(google.api.http)': {
                            'post': "/v1/{resource=**}:testIamPermissions",
                            'body': '*'
                          }
                        }]
                      }
                    }
                  },
                  'SetIamPolicyRequest': {
                    'fields': {
                      'resource': {
                        'type': "string",
                        'id': 0x1,
                        'options': {
                          '(google.api.field_behavior)': 'REQUIRED',
                          '(google.api.resource_reference).type': '*'
                        }
                      },
                      'policy': {
                        'type': "Policy",
                        'id': 0x2,
                        'options': {
                          '(google.api.field_behavior)': "REQUIRED"
                        }
                      },
                      'updateMask': {
                        'type': "google.protobuf.FieldMask",
                        'id': 0x3
                      }
                    }
                  },
                  'GetIamPolicyRequest': {
                    'fields': {
                      'resource': {
                        'type': "string",
                        'id': 0x1,
                        'options': {
                          '(google.api.field_behavior)': "REQUIRED",
                          '(google.api.resource_reference).type': '*'
                        }
                      },
                      'options': {
                        'type': 'GetPolicyOptions',
                        'id': 0x2
                      }
                    }
                  },
                  'TestIamPermissionsRequest': {
                    'fields': {
                      'resource': {
                        'type': "string",
                        'id': 0x1,
                        'options': {
                          '(google.api.field_behavior)': 'REQUIRED',
                          '(google.api.resource_reference).type': '*'
                        }
                      },
                      'permissions': {
                        'rule': "repeated",
                        'type': "string",
                        'id': 0x2,
                        'options': {
                          '(google.api.field_behavior)': "REQUIRED"
                        }
                      }
                    }
                  },
                  'TestIamPermissionsResponse': {
                    'fields': {
                      'permissions': {
                        'rule': 'repeated',
                        'type': "string",
                        'id': 0x1
                      }
                    }
                  },
                  'GetPolicyOptions': {
                    'fields': {
                      'requestedPolicyVersion': {
                        'type': "int32",
                        'id': 0x1
                      }
                    }
                  },
                  'Policy': {
                    'fields': {
                      'version': {
                        'type': 'int32',
                        'id': 0x1
                      },
                      'bindings': {
                        'rule': "repeated",
                        'type': 'Binding',
                        'id': 0x4
                      },
                      'auditConfigs': {
                        'rule': "repeated",
                        'type': "AuditConfig",
                        'id': 0x6
                      },
                      'etag': {
                        'type': "bytes",
                        'id': 0x3
                      }
                    }
                  },
                  'Binding': {
                    'fields': {
                      'role': {
                        'type': 'string',
                        'id': 0x1
                      },
                      'members': {
                        'rule': "repeated",
                        'type': "string",
                        'id': 0x2
                      },
                      'condition': {
                        'type': "google.type.Expr",
                        'id': 0x3
                      }
                    }
                  },
                  'AuditConfig': {
                    'fields': {
                      'service': {
                        'type': "string",
                        'id': 0x1
                      },
                      'auditLogConfigs': {
                        'rule': "repeated",
                        'type': "AuditLogConfig",
                        'id': 0x3
                      }
                    }
                  },
                  'AuditLogConfig': {
                    'fields': {
                      'logType': {
                        'type': "LogType",
                        'id': 0x1
                      },
                      'exemptedMembers': {
                        'rule': "repeated",
                        'type': "string",
                        'id': 0x2
                      }
                    },
                    'nested': {
                      'LogType': {
                        'values': {
                          'LOG_TYPE_UNSPECIFIED': 0x0,
                          'ADMIN_READ': 0x1,
                          'DATA_WRITE': 0x2,
                          'DATA_READ': 0x3
                        }
                      }
                    }
                  },
                  'PolicyDelta': {
                    'fields': {
                      'bindingDeltas': {
                        'rule': 'repeated',
                        'type': "BindingDelta",
                        'id': 0x1
                      },
                      'auditConfigDeltas': {
                        'rule': "repeated",
                        'type': "AuditConfigDelta",
                        'id': 0x2
                      }
                    }
                  },
                  'BindingDelta': {
                    'fields': {
                      'action': {
                        'type': "Action",
                        'id': 0x1
                      },
                      'role': {
                        'type': 'string',
                        'id': 0x2
                      },
                      'member': {
                        'type': "string",
                        'id': 0x3
                      },
                      'condition': {
                        'type': "google.type.Expr",
                        'id': 0x4
                      }
                    },
                    'nested': {
                      'Action': {
                        'values': {
                          'ACTION_UNSPECIFIED': 0x0,
                          'ADD': 0x1,
                          'REMOVE': 0x2
                        }
                      }
                    }
                  },
                  'AuditConfigDelta': {
                    'fields': {
                      'action': {
                        'type': "Action",
                        'id': 0x1
                      },
                      'service': {
                        'type': "string",
                        'id': 0x2
                      },
                      'exemptedMember': {
                        'type': 'string',
                        'id': 0x3
                      },
                      'logType': {
                        'type': "string",
                        'id': 0x4
                      }
                    },
                    'nested': {
                      'Action': {
                        'values': {
                          'ACTION_UNSPECIFIED': 0x0,
                          'ADD': 0x1,
                          'REMOVE': 0x2
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          'type': {
            'options': {
              'go_package': "google.golang.org/genproto/googleapis/type/expr;expr",
              'java_multiple_files': true,
              'java_outer_classname': "ExprProto",
              'java_package': 'com.google.type',
              'objc_class_prefix': "GTP"
            },
            'nested': {
              'Expr': {
                'fields': {
                  'expression': {
                    'type': 'string',
                    'id': 0x1
                  },
                  'title': {
                    'type': 'string',
                    'id': 0x2
                  },
                  'description': {
                    'type': "string",
                    'id': 0x3
                  },
                  'location': {
                    'type': "string",
                    'id': 0x4
                  }
                }
              }
            }
          }
        }
      }
    }
  };
});