import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync } from 'fs';

// Plugin to copy static assets
function copyStaticAssets() {
    return {
        name: 'copy-static-assets',
        closeBundle() {
            // Copy manifest
            copyFileSync('manifest.json', 'dist/manifest.json');

            // Copy icons
            if (!existsSync('dist/icons')) {
                mkdirSync('dist/icons', { recursive: true });
            }
            copyFileSync('icons/icon16.png', 'dist/icons/icon16.png');
            copyFileSync('icons/icon48.png', 'dist/icons/icon48.png');
            copyFileSync('icons/icon128.png', 'dist/icons/icon128.png');
        },
    };
}

export default defineConfig({
    plugins: [react(), copyStaticAssets()],
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                popup: resolve(__dirname, 'src/popup/popup.html'),
                options: resolve(__dirname, 'src/options/options.html'),
                'service-worker': resolve(__dirname, 'src/background/service-worker.ts'),
                'content': resolve(__dirname, 'src/content/content.ts'),
                'content-amazon': resolve(__dirname, 'src/content/content-amazon.ts'),
            },
            output: {
                entryFileNames: (chunkInfo) => {
                    if (chunkInfo.name === 'service-worker') {
                        return 'background/service-worker.js';
                    }
                    if (chunkInfo.name === 'content') {
                        return 'content/content.js';
                    }
                    if (chunkInfo.name === 'content-amazon') {
                        return 'content/content-amazon.js';
                    }
                    return '[name]/[name].js';
                },
                chunkFileNames: 'chunks/[name]-[hash].js',
                assetFileNames: (assetInfo) => {
                    const name = assetInfo.name || '';

                    // CSS files
                    if (name.endsWith('.css')) {
                        if (name.includes('popup')) return 'popup/popup.css';
                        if (name.includes('options')) return 'options/options.css';
                        return 'assets/[name]-[hash][extname]';
                    }

                    // HTML files
                    if (name.endsWith('.html')) {
                        if (name.includes('popup')) return 'popup/popup.html';
                        if (name.includes('options')) return 'options/options.html';
                        return '[name][extname]';
                    }

                    return 'assets/[name]-[hash][extname]';
                },
            },
        },
        // Ensure chunks are minimal for extension
        chunkSizeWarningLimit: 1000,
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, 'src'),
        },
    },
});

