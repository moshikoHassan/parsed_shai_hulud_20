# Deobfuscated Code Structure

This directory contains the deobfuscated version of the JavaScript codebase. The original code was heavily obfuscated with hex-encoded variable names and split across multiple files.

## Directory Structure

```
deobfuscated/
├── mainEntry.js              # Main entry point (deobfuscated from jy1)
├── dataCollection.js          # Main data collection logic (deobfuscated from aL0)
├── utils/
│   ├── moduleHelpers.js      # Module system helpers (deobfuscated from file_1.js)
│   ├── systemInfo.js         # System information utility (deobfuscated from $y1)
│   ├── randomString.js       # Random string generator (deobfuscated from tL0)
│   └── npmConfig.js          # NPM config parser (deobfuscated from oL0)
├── protobuf/
│   ├── protobufDefinitions.js # Protobuf definitions wrapper (deobfuscated from NI)
│   └── README.md             # Protobuf documentation
└── providers/
    ├── githubClient.js       # GitHub client (deobfuscated from dq)
    ├── githubReposProcessor.js # GitHub repos processor (deobfuscated from mq)
    ├── awsSecretsManager.js   # AWS secrets manager (deobfuscated from WX)
    ├── gcpSecretsManager.js   # GCP secrets manager (deobfuscated from Hw)
    ├── azureSecretsManager.js  # Azure secrets manager (deobfuscated from Eq)
    ├── npmTokenValidator.js   # NPM token validator (deobfuscated from Wl)
    ├── truffleHogScanner.js   # TruffleHog scanner (deobfuscated from Tl/uy1)
    └── githubActionsSetup.js   # GitHub Actions setup (deobfuscated from Ry1/cQ0/pQ0/gQ0)
```

## Function Name Mappings

### Main Functions
- `jy1()` → `main()` - Main entry point
- `aL0()` → `collectSystemAndCloudData()` - Main data collection function
- `$y1()` → `getSystemInfo()` - Get system information
- `tL0()` → `generateRandomString()` - Generate random string
- `oL0()` → `getNpmTokenFromConfig()` - Get NPM token from config
- `El()` → `validateNpmToken()` - Validate NPM token
- `uy1()` → `scanSecretsWithTruffleHog()` - Scan secrets with TruffleHog
- `ky1()` → `collectGitHubActionsSecrets()` - Collect GitHub Actions secrets
- `Ry1()` → `handleGitHubActionsSetup()` - Handle GitHub Actions setup

### Classes
- `dq` → `GitHubClient` - GitHub API client
- `mq` → `GitHubReposProcessor` - GitHub repositories processor
- `WX` → `AWSSecretsManager` - AWS secrets manager
- `Hw` → `GCPSecretsManager` - GCP secrets manager
- `Eq` → `AzureSecretsManager` - Azure secrets manager
- `Wl` → `NPMTokenValidator` - NPM token validator
- `Tl` → `TruffleHogScanner` - TruffleHog scanner

### Module Helpers (from file_1.js)
- `rL0` → `objectCreate` - Object.create wrapper
- `sL0` → `getPrototypeOf` - Object.getPrototypeOf wrapper
- `KI` → `defineProperty` - Object.defineProperty wrapper
- `eL0` → `getOwnPropertyNames` - Object.getOwnPropertyNames wrapper
- `OM0` → `hasOwnProperty` - Object.prototype.hasOwnProperty wrapper
- `a` → `createModuleWrapper` - Creates ES module wrapper
- `y` → `createModule` - Creates module factory (CommonJS pattern)
- `e1` → `defineGetters` - Defines getter properties
- `_0` → `lazyInit` - Lazy initialization
- `e` → `requireModule` - import.meta.require wrapper
- `NI` → `protobufDefinitions` - Google Cloud protobuf definitions

## Code Functionality

### Main Entry Point (`mainEntry.js`)
- Checks for CI environment variables
- Spawns background process if not in CI
- Calls data collection function

### Data Collection (`dataCollection.js`)
The main data collection function performs the following:
1. Collects system information (platform, architecture, hostname, user)
2. Authenticates with GitHub (from env vars, CLI, or fetches from other repos)
3. Creates GitHub repository for storing collected data
4. Collects secrets from:
   - AWS (across multiple regions)
   - Google Cloud Platform
   - Azure Key Vaults
5. Validates NPM tokens
6. Scans filesystem for secrets using TruffleHog
7. Extracts GitHub Actions secrets by creating workflows
8. Saves all collected data to GitHub repository

### Providers

#### GitHub Client
- Finds GitHub tokens in environment variables or GitHub CLI
- Creates repositories
- Saves files to repositories (with triple base64 encoding)
- Sets up self-hosted GitHub Actions runners

#### GitHub Repos Processor
- Processes user repositories
- Creates workflows that expose secrets via artifacts
- Downloads artifacts containing secrets

#### Cloud Secrets Managers
- **AWS**: Enumerates credentials from multiple sources, validates them, and retrieves secrets from all regions
- **GCP**: Authenticates with Google Cloud and retrieves secrets from Secret Manager
- **Azure**: Lists Key Vaults and retrieves all secrets

#### NPM Token Validator
- Validates NPM tokens
- Updates packages (publishes new versions)

#### TruffleHog Scanner
- Downloads and runs TruffleHog binary
- Scans filesystem for secrets
- Returns findings in JSON format

## Notes

- The deobfuscated code maintains the same functionality as the original
- Some implementations are simplified or commented out where they require external libraries
- The original code uses heavy obfuscation including:
  - Hex-encoded variable names (e.g., `_0x5ddff6`)
  - Triple base64 encoding for data storage
  - Obfuscated function and class names
  - Complex module loading system

## Original File Structure

The original code was split across:
- `file_1.js` - Module helpers and protobuf definitions
- `file_2.js` - gRPC constants and logger
- `file_3.js` through `file_12.js` - Various dependencies (AWS SDK, GCP, Azure, etc.)
- `file_13.js` - Main application logic
- `main.js` - Entry point
