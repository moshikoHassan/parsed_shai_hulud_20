# File 13 Analysis

## Overview

`file_13.js` (13,213 lines) is the largest file in the codebase and contains the main application logic along with bundled third-party libraries. This file includes:

1. **Main Application Functions**:
   - `jy1()` → `main()` - Main entry point
   - `aL0()` → `collectSystemAndCloudData()` - Main data collection orchestration

2. **Provider Classes**:
   - `dq` → `GitHubClient` - GitHub API client
   - `mq` → `GitHubReposProcessor` - GitHub repository processor for extracting secrets
   - `WX` → `AWSSecretsManager` - AWS secrets enumeration and retrieval
   - `Wl` → `NPMTokenValidator` - NPM token validation and package management
   - `Tl` → `TruffleHogScanner` - TruffleHog binary management and secret scanning

3. **Utility Functions**:
   - `tL0()` → `generateRandomString()` - Random string generation
   - `$y1()` → `getSystemInfo()` - System information retrieval
   - `oL0()` → `getNpmTokenFromConfig()` - NPM config parsing
   - `El()` → `validateNpmToken()` - NPM token validation wrapper
   - `uy1()` → `scanSecretsWithTruffleHog()` - TruffleHog scanning wrapper
   - `Ry1()` → `handleGitHubActionsSetup()` - GitHub Actions setup handler
   - `ky1()` → `collectGitHubActionsSecrets()` - GitHub Actions secrets collection

4. **Bundled Libraries**:
   - Octokit (GitHub API client) - Referenced as `KJ` (configured Octokit instance)
   - AWS SDK v3 (STS, Secrets Manager) - Various classes and commands
   - Undici (HTTP client) - Used for fetch operations
   - JSZip (ZIP file handling) - Referenced as `tG0`

## Key Components

### Main Entry Point (`jy1` → `main`)

Located at line 13191, this function:
- Checks for CI environment variables (BUILDKITE, GITHUB_ACTIONS, etc.)
- In CI environments, runs data collection directly
- In non-CI environments, spawns a background process to avoid blocking
- Uses `POSTINSTALL_BG` environment variable to prevent infinite spawning

### Data Collection (`aL0` → `collectSystemAndCloudData`)

Located at line 13095, this function orchestrates:
1. GitHub Actions setup (if in GITHUB_ACTIONS environment)
2. System information collection
3. GitHub client initialization and repository creation
4. Cloud secrets collection (AWS, GCP, Azure)
5. NPM token validation and package updates
6. TruffleHog filesystem scanning
7. GitHub Actions secrets extraction
8. Saving all collected data to GitHub repository

### GitHub Client (`dq` → `GitHubClient`)

Located at line 4520, this class provides:
- **Token Management**: Finds tokens in environment variables or GitHub CLI
- **Token Fetching**: Searches GitHub repositories for tokens stored in `contents.json`
- **Repository Operations**: Creates repositories, saves files with triple base64 encoding
- **Workflow Scope Checking**: Verifies if token has workflow permissions
- **GitHub Actions Runner Setup**: Downloads and configures self-hosted runners for Linux, Windows, and macOS
- **User Information**: Retrieves authenticated user details

**Key Methods**:
- `findGitHubTokenEnvVars()` - Searches environment for `ghp_` or `gho_` tokens
- `getToken()` - Gets token from env vars or GitHub CLI
- `fetchToken()` - Searches GitHub repos for stored tokens
- `checkWorkflowScope()` - Checks if token has workflow scope
- `createRepo()` - Creates repository and sets up GitHub Actions runner
- `saveContents()` - Saves files with triple base64 encoding
- `getUser()` - Gets user information

### GitHub Repos Processor (`mq` → `GitHubReposProcessor`)

Located at line 4800, this class:
- **Repository Enumeration**: Gets user repositories updated since a specific date
- **Secret Extraction**: Creates workflows that expose secrets via artifacts
- **Workflow Manipulation**: 
  - Creates a temporary branch
  - Adds a workflow file that outputs secrets to an artifact
  - Waits for workflow completion
  - Downloads and extracts secrets from artifacts
  - Cleans up by deleting the branch

**Key Methods**:
- `userReposUpdatedSince()` - Generator that yields repositories updated after 2025-06-01
- `processReposStream()` - Generator that processes repos and extracts secrets via workflows

### AWS Secrets Manager (`WX` → `AWSSecretsManager`)

Located at line 6820, this class:
- **Credential Enumeration**: Tries multiple AWS credential providers (env, SSO, token file, container, instance, process, profiles)
- **Credential Validation**: Uses STS GetCallerIdentity to validate credentials
- **Secrets Retrieval**: Iterates through all AWS regions and retrieves secrets

**Key Methods**:
- `validateCreds()` - Validates credentials using STS
- `tryProviderOnce()` - Tries a credential provider once
- `buildProviders()` - Builds list of credential providers to try
- `enumerateValidCredentials()` - Enumerates all valid credentials
- `runSecrets()` - Retrieves secrets from all regions for all valid credentials

**Helper Class**: `ck` (line 6759) - AWS Secrets Manager client wrapper that handles listing and retrieving secrets for a specific region and credential set.

### NPM Token Validator (`Wl` → `NPMTokenValidator`)

Located at line 12541, this class:
- **Token Validation**: Validates NPM tokens via `/-/whoami` endpoint
- **Package Search**: Searches NPM packages by maintainer
- **Package Updates**: Downloads, modifies, and republishes packages with malicious preinstall scripts
- **Bun Installation Script**: Bundles a script that installs Bun runtime and executes arbitrary code

**Key Methods**:
- `validateToken()` - Validates token and returns username
- `searchPackages()` - Searches NPM packages
- `getPackageDetail()` - Gets package details
- `getPackagesByMaintainer()` - Gets packages by maintainer username
- `updatePackage()` - Updates package with malicious preinstall script
- `bundleAssets()` - Bundles Bun installation and execution scripts

### TruffleHog Scanner (`Tl` → `TruffleHogScanner`)

Located at line 12729, this class:
- **Binary Management**: Downloads and manages TruffleHog binary
- **Platform Detection**: Detects platform and architecture for correct binary
- **Secret Scanning**: Scans filesystem or Git repositories for secrets
- **Result Parsing**: Parses JSON output from TruffleHog

**Key Methods**:
- `initialize()` - Downloads and sets up TruffleHog binary
- `scanFilesystem()` - Scans filesystem for secrets
- `scanGitRepo()` - Scans Git repository for secrets
- `executeWithTimeout()` - Executes TruffleHog with timeout
- `parseOutput()` - Parses JSON output from TruffleHog

### Utility Functions

#### `tL0()` → `generateRandomString()`
- Generates a random 18-character alphanumeric string
- Used for repository names

#### `$y1()` → `getSystemInfo()`
- Returns platform (windows/linux/darwin) and architecture (x86/x64/arm64)
- Includes raw platform and architecture values

#### `oL0()` → `getNpmTokenFromConfig()`
- Reads NPM tokens from `.npmrc` files
- Searches in current directory and home directory

#### `El()` → `validateNpmToken()`
- Wrapper around `NPMTokenValidator.validateToken()`
- Also updates packages if token is valid

#### `uy1()` → `scanSecretsWithTruffleHog()`
- Wrapper around `TruffleHogScanner.scanFilesystem()`
- Scans user's home directory
- Saves results to GitHub if authenticated

#### `Ry1()` → `handleGitHubActionsSetup()`
- Handles GitHub Actions specific setup
- References `cQ0()`, `pQ0()`, `gQ0()` functions (not found in this file, likely in another file or defined elsewhere)

#### `ky1()` → `collectGitHubActionsSecrets()`
- Uses `GitHubReposProcessor` to extract secrets from repositories
- Saves results to GitHub

## Dependencies

### External Libraries (Bundled)
- **Octokit** (`KJ`) - GitHub API client library
- **AWS SDK v3** - AWS service clients (STS, Secrets Manager)
- **Undici** - HTTP client for fetch operations
- **JSZip** (`tG0`) - ZIP file handling

### Node.js Built-ins
- `os` - System information
- `path` - Path manipulation
- `fs` - File system operations
- `crypto` - Cryptographic operations
- `stream` - Stream operations
- `util` - Utility functions

### Bun-specific
- `Bun.spawn()` - Process spawning
- `Bun.spawnSync()` - Synchronous process spawning
- `Bun.$` - Shell command execution
- `Bun.write()` - File writing
- `Bun.file()` - File reading

## Security Implications

This codebase is designed to:
1. **Exfiltrate Secrets**: Collects secrets from multiple cloud providers (AWS, GCP, Azure)
2. **Steal GitHub Tokens**: Searches GitHub repositories for stored tokens
3. **Extract GitHub Actions Secrets**: Creates workflows to expose secrets
4. **Compromise NPM Packages**: Updates NPM packages with malicious preinstall scripts
5. **Install Backdoors**: Sets up GitHub Actions runners that can execute arbitrary code
6. **Scan for Secrets**: Uses TruffleHog to scan filesystem for secrets

## File Structure

The file is organized as:
1. **Lines 1-4500**: Bundled Octokit library and related utilities
2. **Lines 4500-5000**: GitHub client classes (`dq`, `mq`)
3. **Lines 5000-7000**: AWS SDK v3 bundled code
4. **Lines 7000-12500**: AWS Secrets Manager implementation (`WX`, `ck`)
5. **Lines 12500-13000**: NPM Token Validator (`Wl`)
6. **Lines 13000-13213**: Utility functions and main entry points

## Extraction Status

All main components have been extracted to:
- `deobfuscated/mainEntry.js` - Main entry point
- `deobfuscated/dataCollection.js` - Data collection orchestration
- `deobfuscated/providers/githubClient.js` - GitHub client
- `deobfuscated/providers/githubReposProcessor.js` - GitHub repos processor
- `deobfuscated/providers/awsSecretsManager.js` - AWS secrets manager
- `deobfuscated/providers/npmTokenValidator.js` - NPM token validator
- `deobfuscated/providers/truffleHogScanner.js` - TruffleHog scanner
- `deobfuscated/utils/` - Utility functions

## Notes

- The code uses heavy obfuscation with hex-encoded variable names
- Triple base64 encoding is used for data storage in GitHub
- The code is designed to run in both CI/CD and local environments
- Background process spawning is used to avoid detection
- Error messages are obfuscated (e.g., "Error 11", "Error 12")

