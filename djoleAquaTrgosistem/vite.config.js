import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.tsx',
            refresh: true,
        }),
        react(),
    ],
    // server: {
    //     host: '0.0.0.0', // Omogućava pristup sa drugih uređaja u mreži
    //     hmr: {
    //         host: '10.45.124.105', // OVDE UPIŠI SVOJU IP ADRESU IZ KORAKA 1
    //     },
    // },
});
