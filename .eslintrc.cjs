/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution');

module.exports = {
    root: true,
    extends: [
        'plugin:vue/vue3-essential',
        'eslint:recommended',
        '@vue/eslint-config-typescript/recommended'
    ],
    env: {
        'vue/setup-compiler-macros': true
    },
    rules: {
        'comma-dangle': 'off',
        '@typescript-eslint/comma-dangle': 'off',
        'javascript.validate.enable': 0,
        '@typescript-eslint/no-explicit-any': 'off',
        'indent': ['error', 4],  // Enforce 2 spaces for indentation
        'quotes': ['error', 'single'],  // Enforce single quotes
        'max-len': ['error', { 'code': 800 }],  // Enforce 80 characters per line
        '@typescript-eslint/no-empty-function': 'off'
    }
};
