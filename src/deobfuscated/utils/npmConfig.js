// NPM config utility - deobfuscated from oL0
import { join } from 'path';
import os from 'os';
import { readFile } from 'fs/promises';

/**
 * Extract NPM token from .npmrc file(s)
 * @param {string} npmrcPath - Optional path to .npmrc file
 * @returns {Promise<string|null>} NPM token or null if not found
 */
export async function getNpmTokenFromConfig(npmrcPath) {
  const tokenPattern = /(?:_authToken|:_authToken)=([a-zA-Z0-9\-._~+/]+=*)/;
  const paths = npmrcPath 
    ? [npmrcPath] 
    : [
        join(process.cwd(), ".npmrc"),
        join(os.homedir(), ".npmrc")
      ];
  
  for (const npmrcFile of paths) {
    try {
      const content = await readNpmrcFile(npmrcFile);
      if (!content) {
        continue;
      }
      
      for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (trimmed.startsWith('#') || !trimmed) {
          continue;
        }
        const match = trimmed.match(tokenPattern);
        if (match && match[1]) {
          return match[1];
        }
      }
    } catch {
      // Continue to next file
    }
  }
  return null;
}

/**
 * Read .npmrc file content
 */
async function readNpmrcFile(filePath) {
  try {
    return await readFile(filePath, 'utf8');
  } catch {
    return null;
  }
}

