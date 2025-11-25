// System information utility - deobfuscated from $y1
import os from 'os';

/**
 * Get normalized system information
 * @returns {Object} System information with normalized platform and architecture
 */
export function getSystemInfo() {
  const platformRaw = os.platform();
  const archRaw = os.arch();
  
  let platform;
  if (platformRaw === 'win32') {
    platform = "windows";
  } else if (platformRaw === "linux") {
    platform = "linux";
  } else if (platformRaw === "darwin") {
    platform = 'darwin';
  } else {
    platform = "linux";
  }
  
  let architecture;
  if (archRaw === "ia32") {
    architecture = "x86";
  } else if (archRaw === "x64") {
    architecture = 'x64';
  } else if (archRaw === "arm") {
    architecture = "arm";
  } else if (archRaw === "arm64") {
    architecture = "arm64";
  } else {
    architecture = "x64";
  }
  
  return {
    platform: platform,
    architecture: architecture,
    platformRaw: platformRaw,
    archRaw: archRaw
  };
}

