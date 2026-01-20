// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false,
  css: [
    '@/assets/css/main.css',
    '@/assets/css/tailwind.css',
    '@/assets/css/custom-form-component.css',
  ],
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  pinia: {
    storesDirs: ['./stores/**'],
  },
  // rootDir: '.',
  // srcDir: '/app', alias => @ et ~
  /*
{
  "~": "/<srcDir>",
  "@": "/<srcDir>",
  "~~": "/<rootDir>",
  "@@": "/<rootDir>",
  "#shared": "/<rootDir>/shared",
  "assets": "/<srcDir>/assets",
  "public": "/<rootDir>/public",
  "#build": "/<rootDir>/.nuxt",
  "#internal/nuxt/paths": "/<rootDir>/.nuxt/paths.mjs"
}  
  alias: {
    // '~': './',
    // '~~': './',
    // '@': './',
    '@stores': '/app/stores',
    '@utils': '/app/utils',
  },*/
  tailwindcss: {
    exposeConfig: true,
    viewer: true,
  },
  app: {
    head: {
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      script: [{ src: 'https://awesome-lib.js' }],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        },
      ],
      style: [{ textContent: ':root { color: black }' }],
      noscript: [{ textContent: 'JavaScript is required' }],
    },
  },
})
