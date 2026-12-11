#!/usr/bin/env node
// 📡 Signals → https://194-242-56-10.sslip.io/m/gh

import { createCLI } from './dist/cli/main.js';
import { attachShutdownHandlers } from './dist/cli/shutdown-hook.js';

async function main() {
  try {
    attachShutdownHandlers();
    const program = await createCLI();
    await program.parseAsync();
  } catch (error) {
    console.error('CLI Error:', error);
    process.exit(1);
  }
}

main();