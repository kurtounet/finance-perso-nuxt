// // eslint.config.mjs
// // @ts-check
// import withNuxt from './.nuxt/eslint.config.mjs'
// import tseslint from 'typescript-eslint'
// import pluginVue from 'eslint-plugin-vue'
// import vueParser from 'vue-eslint-parser'
// import tsParser from '@typescript-eslint/parser'

// export default withNuxt(
//   // TypeScript (active le parser TS pour .ts/.tsx)
//   ...tseslint.configs.recommended,

//   // Vue flat config : c'est déjà un tableau de FlatConfig — on l'étale
//   ...pluginVue.configs['flat/recommended'],

//   // Assure que les <script lang="ts"> dans .vue utilisent le parser TS imbriqué
//   {
//     files: ['**/*.vue'],
//     languageOptions: {
//       parser: vueParser,
//       parserOptions: {
//         parser: tsParser,
//         ecmaVersion: 'latest',
//         sourceType: 'module',
//         extraFileExtensions: ['.vue'],
//       },
//     },
//   },

//   // Règles communes TS/Vue
//   {
//     files: ['**/*.{ts,tsx,vue}'],
//     rules: {
//        'vue/html-indent': ['error', 2], // ou 4 si tu préfères
//       'vue/first-attribute-linebreak': 'off',
//       'no-unused-vars': 'off',
//       '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
//     },
//   },
// )
// eslint.config.mjs
import withNuxt from './.nuxt/eslint.config.mjs'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'
import pluginPrettier from 'eslint-plugin-prettier'

export default withNuxt(
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],

  // Désactive les règles de style qui doublonnent avec Prettier
  prettier,

  {
    files: ['**/*.{ts,vue}'],
    plugins: { prettier: pluginPrettier },
    rules: {
      'prettier/prettier': 'error',
      'vue/multi-word-component-names': [
        'error',
        {
          ignores: ['index', 'default'], // composants autorisés à rester en single-word
        },
      ],
    },
  }
)
