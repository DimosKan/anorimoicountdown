import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === 'add-to-calendar-button' } } }), tailwindcss()],

    server: {
        allowedHosts: ['anorimoicountdown.gr']
    }
})
