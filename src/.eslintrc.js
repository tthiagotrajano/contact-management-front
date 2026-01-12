module.exports = {
  root: true,

  env: {
    node: true,
    browser: true,
    es2021: true
  },

  parser: 'vue-eslint-parser',

  parserOptions: {
    parser: '@babel/eslint-parser',
    ecmaVersion: 2021,
    sourceType: 'module',
    requireConfigFile: false
  },

  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-essential'
  ],

  plugins: [
    'vue'
  ],

  globals: {
    defineProps: 'readonly',
    defineEmits: 'readonly',
    defineExpose: 'readonly',
    withDefaults: 'readonly'
  },

  rules: {
    'vue/multi-word-component-names': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-console': 'off'
  }
}
