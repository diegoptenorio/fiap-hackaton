import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/node_modules/**', '**/.next/**', '**/.expo/**', '**/dist/**', '**/.turbo/**', '**/*.config.*', 'docs/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    // Clean Architecture (RT-10, RT-11): domínio e casos de uso não importam UI nem infraestrutura
    files: ['packages/domain/**', 'packages/application/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['react', 'react-native', 'next', 'next/*', 'expo', 'expo-*'], message: 'Domínio e casos de uso não dependem de UI.' },
            { group: ['@supabase/*', '@rumo/infra', '@rumo/infra/*'], message: 'Use as portas de @rumo/application, não a infraestrutura.' },
          ],
        },
      ],
    },
  },
);
