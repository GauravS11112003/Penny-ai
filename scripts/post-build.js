/**
 * Post-build script to organize files correctly
 */

import { existsSync, mkdirSync, renameSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distPath = resolve(__dirname, '../dist');

console.log('Running post-build cleanup...');

try {
    // Move HTML files to correct locations
    const srcPopupHtml = resolve(distPath, 'src/popup/popup.html');
    const srcOptionsHtml = resolve(distPath, 'src/options/options.html');
    const destPopupHtml = resolve(distPath, 'popup/popup.html');
    const destOptionsHtml = resolve(distPath, 'options/options.html');

    if (existsSync(srcPopupHtml)) {
        renameSync(srcPopupHtml, destPopupHtml);
        console.log('✓ Moved popup.html');
    }

    if (existsSync(srcOptionsHtml)) {
        renameSync(srcOptionsHtml, destOptionsHtml);
        console.log('✓ Moved options.html');
    }

    // Remove src directory
    const srcDir = resolve(distPath, 'src');
    if (existsSync(srcDir)) {
        rmSync(srcDir, { recursive: true, force: true });
        console.log('✓ Cleaned up src directory');
    }

    console.log('Post-build cleanup complete!');
} catch (error) {
    console.error('Error during post-build:', error);
    process.exit(1);
}

