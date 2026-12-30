import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendDir = path.resolve(__dirname, '..');
const frontendDir = path.resolve(__dirname, '../../frontend');

const PHP_HOST = '127.0.0.1';
const PHP_PORT = 8000;

function isPortOpen(host, port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(500);
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
    socket.connect(port, host);
  });
}

function findPhpBinary() {
  const candidates = [
    process.env.PHP_PATH,
    'C:\\wamp64\\bin\\php\\php8.2.29\\php.exe',
    'C:\\wamp64\\bin\\php\\php8.3.28\\php.exe',
    'C:\\wamp64\\bin\\php\\php8.1.33\\php.exe',
    'C:\\xampp\\php\\php.exe',
    'C:\\laragon\\bin\\php\\php.exe',
    'php',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (candidate !== 'php' && !fs.existsSync(candidate)) continue;
    const probe = spawnSync(candidate, ['-v'], { stdio: 'ignore', windowsHide: true });
    if (probe.status === 0) return candidate;
  }
  return 'php';
}

async function main() {
  const phpAlreadyRunning = await isPortOpen(PHP_HOST, PHP_PORT);
  let phpProc = null;

  if (!phpAlreadyRunning) {
    const phpBin = findPhpBinary();
    phpProc = spawn(phpBin, ['-S', `${PHP_HOST}:${PHP_PORT}`, '-t', backendDir], {
      stdio: 'inherit',
      windowsHide: true,
    });
    phpProc.on('error', (err) => {
      console.error(`[dev-with-php] Unable to start PHP server (${phpBin}):`, err.message);
    });
  } else {
    console.log(`[dev-with-php] PHP server already listening on http://${PHP_HOST}:${PHP_PORT}`);
  }

  const viteArgs = process.argv.slice(2);
  const viteBin = path.join(frontendDir, 'node_modules', '.bin', process.platform === 'win32' ? 'vite.cmd' : 'vite');
  const viteProc = spawn(viteBin, viteArgs, {
    cwd: frontendDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: {
      ...process.env,
      API_PROXY_TARGET: `http://${PHP_HOST}:${PHP_PORT}`,
    },
  });

  const cleanup = () => {
    if (phpProc && !phpProc.killed) {
      phpProc.kill();
    }
  };

  process.on('SIGINT', () => {
    cleanup();
    process.exit(0);
  });
  process.on('SIGTERM', () => {
    cleanup();
    process.exit(0);
  });

  viteProc.on('exit', (code) => {
    cleanup();
    process.exit(code ?? 0);
  });
}

main();
