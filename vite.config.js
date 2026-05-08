import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // Otomatis update kalau ada versi baru
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'], // Opsional: icon aplikasimu
      manifest: {
        name: 'Liturgi GTM Buntumalangka I', // Nama panjang aplikasi
        short_name: 'Liturgi GTM', // Nama pendek di bawah ikon HP
        description: 'Aplikasi Liturgi Berbahasa Bambam',
        theme_color: '#1e40af', // Warna tema (biru gelap Tailwind)
        background_color: '#f3f4f6', // Warna background
        display: 'standalone', // Supaya tampilannya full layar (tanpa bar URL browser)
        icons: [
          // Ini contoh ikon bawaan, nanti bisa diganti dengan logomu sendiri
          {
            src: 'https://vitejs.dev/logo.svg', // Nanti ganti dengan path logomu (misal: /logo-192x192.png)
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'https://vitejs.dev/logo.svg', // Nanti ganti dengan path logomu
            sizes: '512x512',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ]
})